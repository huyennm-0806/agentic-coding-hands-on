'use client';

import { useState, useEffect, useCallback } from 'react';

import type { KudoDisplay, PaginatedResponse } from '@/features/kudos/types/live-board';
import { HIGHLIGHT_PAGE_SIZE } from '@/features/kudos/constants';

type UseHighlightKudosResult = {
	kudos: KudoDisplay[];
	currentPage: number;
	totalPages: number;
	isLoading: boolean;
	error: string | null;
	selectedHashtagId: number | null;
	selectedDepartmentId: number | null;
	setSelectedHashtagId: (id: number | null) => void;
	setSelectedDepartmentId: (id: number | null) => void;
	goToPage: (page: number) => void;
	prevPage: () => void;
	nextPage: () => void;
	refetch: () => void;
};

export function useHighlightKudos(): UseHighlightKudosResult {
	const [kudos, setKudos] = useState<KudoDisplay[]>([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [selectedHashtagId, setSelectedHashtagIdState] = useState<number | null>(null);
	const [selectedDepartmentId, setSelectedDepartmentIdState] = useState<number | null>(null);
	const [retryCounter, setRetryCounter] = useState(0);

	const fetchHighlight = useCallback(async (page: number, hashtagId: number | null, departmentId: number | null) => {
		setIsLoading(true);
		setError(null);

		const params = new URLSearchParams();
		params.set('page', String(page));
		params.set('limit', String(HIGHLIGHT_PAGE_SIZE));
		if (hashtagId) params.set('hashtag_id', String(hashtagId));
		if (departmentId) params.set('department_id', String(departmentId));

		try {
			const res = await fetch(`/api/kudos/highlight?${params.toString()}`);
			if (!res.ok) throw new Error('Failed to fetch highlight kudos');
			const data: PaginatedResponse<KudoDisplay> = await res.json();
			setKudos(data.data);
			setTotalPages(data.total_pages);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Unknown error');
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchHighlight(currentPage, selectedHashtagId, selectedDepartmentId);
	}, [currentPage, selectedHashtagId, selectedDepartmentId, fetchHighlight, retryCounter]);

	const refetch = useCallback(() => {
		setRetryCounter((c) => c + 1);
	}, []);

	const setSelectedHashtagId = useCallback((id: number | null) => {
		setSelectedHashtagIdState(id);
		setCurrentPage(1);
	}, []);

	const setSelectedDepartmentId = useCallback((id: number | null) => {
		setSelectedDepartmentIdState(id);
		setCurrentPage(1);
	}, []);

	const goToPage = useCallback((page: number) => {
		setCurrentPage(Math.max(1, Math.min(page, totalPages)));
	}, [totalPages]);

	const prevPage = useCallback(() => {
		setCurrentPage((p) => Math.max(1, p - 1));
	}, []);

	const nextPage = useCallback(() => {
		setCurrentPage((p) => Math.min(totalPages, p + 1));
	}, [totalPages]);

	return {
		kudos,
		currentPage,
		totalPages,
		isLoading,
		error,
		selectedHashtagId,
		selectedDepartmentId,
		setSelectedHashtagId,
		setSelectedDepartmentId,
		goToPage,
		prevPage,
		nextPage,
		refetch,
	};
}
