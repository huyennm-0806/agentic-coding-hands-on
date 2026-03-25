'use client';

import { useEffect, useRef, useState } from 'react';

import { SEARCH_DEBOUNCE_MS } from '../constants';
import { searchUsers } from '../services/kudo-service';
import type { Recipient } from '../types';

type UseUserSearchReturn = {
	results: Recipient[];
	isSearching: boolean;
	error: string | null;
};

/** Debounced user search hook — calls /api/users/search with 300ms debounce. */
export default function useUserSearch(query: string): UseUserSearchReturn {
	const [results, setResults] = useState<Recipient[]>([]);
	const [isSearching, setIsSearching] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		if (timerRef.current) clearTimeout(timerRef.current);

		if (!query.trim()) {
			setResults([]);
			setIsSearching(false);
			return;
		}

		setIsSearching(true);

		timerRef.current = setTimeout(async () => {
			try {
				const users = await searchUsers(query);
				setResults(users);
				setError(null);
			} catch {
				setError('Search failed');
				setResults([]);
			} finally {
				setIsSearching(false);
			}
		}, SEARCH_DEBOUNCE_MS);

		return () => {
			if (timerRef.current) clearTimeout(timerRef.current);
		};
	}, [query]);

	return { results, isSearching, error };
}
