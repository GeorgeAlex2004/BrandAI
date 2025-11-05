"use client";

import React from "react";

export default function Header() {
	return (
		<header className="sticky top-0 z-30 h-16 border-b border-neutral-200/50 bg-white/80 backdrop-blur-md dark:bg-neutral-900/80 shadow-sm">
			<div className="flex h-full items-center px-6">
				<h1 className="text-base font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
					BrandVoice AI Studio
				</h1>
			</div>
		</header>
	);
}

