import type { Metadata } from "next";
import React from "react";
import Sidebar from "@/app/(components)/layout/sidebar";
import Header from "@/app/(components)/layout/header";

export const metadata: Metadata = {
	title: "BrandVoice AI Studio",
	description: "Define your brand and generate on-brand content.",
};

export default function MainLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-purple-50/30 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 text-neutral-900 dark:text-neutral-50">
			<Sidebar />
			<div className="ml-64">
				<Header />
				<main className="mx-auto max-w-6xl p-6 pb-12">{children}</main>
			</div>
		</div>
	);
}


