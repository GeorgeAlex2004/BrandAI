"use client";

import React from "react";
import { MessageSquare, Trash2, Clock } from "lucide-react";

interface ChatHistoryItem {
	id: string;
	created_at: string;
	brand_name: string | null;
	query: string;
	response: string;
}

export default function TextGeneratorPage() {
	const [input, setInput] = React.useState("");
	const [loading, setLoading] = React.useState(false);
	const [output, setOutput] = React.useState<string | null>(null);
	const [error, setError] = React.useState<string | null>(null);
	const [history, setHistory] = React.useState<ChatHistoryItem[]>([]);
	const [selectedChat, setSelectedChat] = React.useState<ChatHistoryItem | null>(null);
	const [loadingHistory, setLoadingHistory] = React.useState(true);

	// Load chat history
	React.useEffect(() => {
		async function loadHistory() {
			try {
				const res = await fetch("/api/chat-history");
				if (res.ok) {
					const data = await res.json();
					setHistory(data.history || []);
				}
			} catch (err) {
				console.error("Failed to load history:", err);
			} finally {
				setLoadingHistory(false);
			}
		}
		loadHistory();
	}, []);

	// Reload history after generating
	async function reloadHistory() {
		try {
			const res = await fetch("/api/chat-history");
			if (res.ok) {
				const data = await res.json();
				setHistory(data.history || []);
			}
		} catch (err) {
			console.error("Failed to reload history:", err);
		}
	}

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setOutput(null);
		setSelectedChat(null);
		setLoading(true);
		try {
			const res = await fetch("/api/generate-text", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ prompt: input }),
			});
			if (!res.ok) {
				const errorText = await res.text();
				let errorData;
				try {
					errorData = JSON.parse(errorText);
				} catch {
					throw new Error(errorText);
				}
				throw new Error(errorData.error || errorText);
			}
			const data = await res.json();
			setOutput(data.text ?? "");
			setInput("");
			await reloadHistory();
		} catch (err: any) {
			setError(err?.message ?? "Something went wrong");
		} finally {
			setLoading(false);
		}
	}

	async function deleteChat(id: string) {
		try {
			const res = await fetch(`/api/chat-history?id=${id}`, {
				method: "DELETE",
			});
			if (res.ok) {
				setHistory(history.filter((item) => item.id !== id));
				if (selectedChat?.id === id) {
					setSelectedChat(null);
					setOutput(null);
				}
			}
		} catch (err) {
			console.error("Failed to delete chat:", err);
		}
	}

	function selectChat(chat: ChatHistoryItem) {
		setSelectedChat(chat);
		setOutput(chat.response);
		setInput("");
		setError(null);
	}

	function formatDate(dateString: string) {
		const date = new Date(dateString);
		const now = new Date();
		const diffMs = now.getTime() - date.getTime();
		const diffMins = Math.floor(diffMs / 60000);
		const diffHours = Math.floor(diffMs / 3600000);
		const diffDays = Math.floor(diffMs / 86400000);

		if (diffMins < 1) return "Just now";
		if (diffMins < 60) return `${diffMins}m ago`;
		if (diffHours < 24) return `${diffHours}h ago`;
		if (diffDays < 7) return `${diffDays}d ago`;
		return date.toLocaleDateString();
	}

	return (
		<div className="flex h-[calc(100vh-8rem)] gap-6">
			{/* History Sidebar */}
			<div className="w-80 flex-shrink-0 rounded-xl border border-neutral-200/50 bg-white/80 backdrop-blur-sm shadow-lg dark:border-neutral-800 dark:bg-neutral-900/50 flex flex-col">
				<div className="p-4 border-b border-neutral-200/50 dark:border-neutral-800">
					<h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
						<MessageSquare className="h-4 w-4" />
						History
					</h3>
				</div>
				<div className="flex-1 overflow-y-auto p-2">
					{loadingHistory ? (
						<p className="text-xs text-neutral-500 dark:text-neutral-400 p-4 text-center">Loading...</p>
					) : history.length === 0 ? (
						<p className="text-xs text-neutral-500 dark:text-neutral-400 p-4 text-center">No chat history yet</p>
					) : (
						<div className="space-y-2">
							{history.map((chat) => (
								<div
									key={chat.id}
									className={`group w-full text-left p-3 rounded-lg transition-all cursor-pointer ${
										selectedChat?.id === chat.id
											? "bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-300 dark:border-purple-700"
											: "hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-transparent"
									}`}
									onClick={() => selectChat(chat)}
								>
									<div className="flex items-start justify-between gap-2 mb-1">
										<div className="flex-1 min-w-0">
											<p className="text-xs font-medium text-neutral-900 dark:text-neutral-100 truncate">
												{chat.brand_name || "Unknown Brand"}
											</p>
											<p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1 mt-0.5">
												<Clock className="h-3 w-3" />
												{formatDate(chat.created_at)}
											</p>
										</div>
										<button
											onClick={(e) => {
												e.stopPropagation();
												deleteChat(chat.id);
											}}
											className="opacity-0 group-hover:opacity-100 hover:text-red-600 dark:hover:text-red-400 transition-opacity p-1"
										>
											<Trash2 className="h-3 w-3" />
										</button>
									</div>
									<p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 mt-1">
										{chat.query}
									</p>
								</div>
							))}
						</div>
					)}
				</div>
			</div>

			{/* Main Chat Area */}
			<div className="flex-1 space-y-8 overflow-y-auto">
				<div className="space-y-2">
					<h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
						AI Text Generator
					</h2>
					<p className="text-neutral-600 dark:text-neutral-400">
						Enter a prompt. The API will generate text using your saved brand voice.
					</p>
				</div>

				{selectedChat && (
					<div className="rounded-xl border border-purple-200/50 bg-purple-50/50 dark:border-purple-800 dark:bg-purple-900/20 p-4">
						<div className="flex items-center justify-between mb-2">
							<p className="text-sm font-semibold text-purple-900 dark:text-purple-100">
								{selectedChat.brand_name || "Unknown Brand"}
							</p>
							<button
								onClick={() => {
									setSelectedChat(null);
									setOutput(null);
								}}
								className="text-xs text-purple-600 dark:text-purple-400 hover:underline"
							>
								Clear
							</button>
						</div>
						<p className="text-xs text-purple-700 dark:text-purple-300 mb-2">
							Query: {selectedChat.query}
						</p>
					</div>
				)}

				<form onSubmit={onSubmit} className="flex gap-3">
					<input
						type="text"
						value={input}
						onChange={(e) => setInput(e.target.value)}
						placeholder="e.g., Write a product blurb for our new mug"
						className="flex-1 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
					/>
					<button
						type="submit"
						disabled={loading || !input.trim()}
						className="inline-flex items-center rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition-all hover:from-purple-600 hover:to-indigo-700 hover:shadow-xl hover:shadow-purple-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{loading ? "Generating..." : "Generate"}
					</button>
				</form>

				<div className="rounded-xl border border-neutral-200/50 bg-white/80 backdrop-blur-sm p-6 shadow-lg dark:border-neutral-800 dark:bg-neutral-900/50 min-h-[200px]">
					{error ? (
						<p className="text-sm text-red-600 dark:text-red-400">{error}</p>
					) : output ? (
						<pre className="whitespace-pre-wrap text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
							{output}
						</pre>
					) : (
						<p className="text-sm text-neutral-500 dark:text-neutral-400">
							No output yet. Enter a prompt above to generate branded text.
						</p>
					)}
				</div>
			</div>
		</div>
	);
}
