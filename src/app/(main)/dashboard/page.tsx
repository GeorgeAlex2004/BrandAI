import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

const DEFAULT_BRAND_ID = "00000000-0000-0000-0000-000000000000";

async function getBrandProfile() {
	const { data, error } = await supabase
		.from("brand_profiles")
		.select("id, brand_name, voice_and_tone")
		.eq("id", DEFAULT_BRAND_ID)
		.maybeSingle();

	if (error) return null;
	return data;
}

export default async function DashboardPage() {
	const profile = await getBrandProfile();

	async function saveBrandAction(formData: FormData) {
		"use server";

		const brand_name = String(formData.get("brand_name") ?? "").trim();
		const voice_and_tone = String(formData.get("voice_and_tone") ?? "").trim();

		await supabase
			.from("brand_profiles")
			.upsert(
				[
					{
						id: DEFAULT_BRAND_ID,
						brand_name,
						voice_and_tone,
					},
				],
				{ onConflict: "id" }
			);

		revalidatePath("/dashboard");
	}

	return (
		<div className="space-y-8">
			<div className="space-y-2">
				<h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
					Brand Hub
				</h2>
				<p className="text-neutral-600 dark:text-neutral-400">
					Set your brand name and voice. We will use these settings to generate on-brand text content.
				</p>
			</div>

			<form action={saveBrandAction} className="space-y-6 rounded-xl border border-neutral-200/50 bg-white/80 backdrop-blur-sm p-6 shadow-lg dark:border-neutral-800 dark:bg-neutral-900/50">
				<div className="space-y-2">
					<label htmlFor="brand_name" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300">
						Brand name
					</label>
					<input
						id="brand_name"
						name="brand_name"
						type="text"
						defaultValue={profile?.brand_name ?? ""}
						placeholder="Acme Co."
						className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
					/>
				</div>

				<div className="space-y-2">
					<label htmlFor="voice_and_tone" className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300">
						Voice & tone
					</label>
					<textarea
						id="voice_and_tone"
						name="voice_and_tone"
						rows={5}
						defaultValue={profile?.voice_and_tone ?? ""}
						placeholder="Witty, concise, friendly; avoids jargon; uses short sentences."
						className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
					/>
				</div>

				<div className="pt-4">
					<button
						type="submit"
						className="inline-flex items-center rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition-all hover:from-purple-600 hover:to-indigo-700 hover:shadow-xl hover:shadow-purple-500/40"
					>
						Save Changes
					</button>
				</div>
			</form>
		</div>
	);
}


