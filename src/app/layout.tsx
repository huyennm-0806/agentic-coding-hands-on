import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Montserrat_Alternates, Noto_Sans_JP } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "sonner";
import Providers from "./Providers";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const montserrat = Montserrat({
	variable: "--font-montserrat",
	subsets: ["latin", "vietnamese"],
	weight: ["400", "700"],
});

const montserratAlternates = Montserrat_Alternates({
	variable: "--font-montserrat-alt",
	subsets: ["latin", "vietnamese"],
	weight: ["400", "700"],
});

const notoSansJP = Noto_Sans_JP({
	variable: "--font-noto-sans-jp",
	subsets: ["latin"],
	weight: ["700"],
});

const digitalNumbers = localFont({
	src: "../../public/fonts/digital-numbers.woff2",
	variable: "--font-digital-numbers",
	display: "swap",
});

// TODO(fonts): Register SVN-Gotham font once file provided by design team
// const svnGotham = localFont({
//   src: "../../public/fonts/svn-gotham.woff2",
//   variable: "--font-gotham",
//   display: "swap",
// });

export const metadata: Metadata = {
	title: "Sun Annual Awards 2025",
	description: "SAA 2025 — ROOT FURTHER",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>): React.ReactElement {
	return (
		<html lang="vi">
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${montserratAlternates.variable} ${notoSansJP.variable} ${digitalNumbers.variable} antialiased`}
			>
				<Providers>
					{children}
				</Providers>
				<Toaster richColors position="top-center" />
			</body>
		</html>
	);
}
