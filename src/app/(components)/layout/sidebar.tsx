"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";
import { LayoutDashboard, FileText } from "lucide-react";

const navItems = [
	{ href: "/dashboard", label: "Brand Hub", icon: LayoutDashboard },
	{ href: "/text-generator", label: "Text Generator", icon: FileText },
];

export default function Sidebar() {
	const pathname = usePathname();

	return (
		<aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-neutral-200/50 bg-gradient-to-b from-purple-50 via-indigo-50 to-white dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950">
			<div className="flex h-20 items-center border-b border-neutral-200/50 px-6 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm">
				<div className="flex items-center gap-3">
					<Image
						src="/Logo.png"
						alt="BrandVoice AI Logo"
						width={64}
						height={64}
						className="rounded-xl"
					/>
					<span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
						BrandVoice AI
					</span>
				</div>
			</div>
			<nav className="p-3 mt-2">
				<ul className="space-y-2">
					{navItems.map((item) => {
						const active = pathname === item.href;
						const Icon = item.icon;
						return (
							<li key={item.href}>
								<Link
									className={
										"flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 " +
										(active
											? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30"
											: "text-neutral-700 hover:bg-purple-50 hover:text-purple-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-purple-400")
									}
									href={item.href}
								>
									<Icon className="h-5 w-5" />
									{item.label}
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>
		</aside>
	);
}

