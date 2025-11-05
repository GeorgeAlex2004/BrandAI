import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const DEFAULT_BRAND_ID = "00000000-0000-0000-0000-000000000000";

export async function GET() {
	try {
		const { data, error } = await supabase
			.from("chat_history")
			.select("id, created_at, brand_name, query, response")
			.eq("brand_profile_id", DEFAULT_BRAND_ID)
			.order("created_at", { ascending: false })
			.limit(50);

		if (error) {
			return new Response(JSON.stringify({ error: error.message }), {
				status: 500,
				headers: { "Content-Type": "application/json" },
			});
		}

		return new Response(JSON.stringify({ history: data || [] }), {
			status: 200,
			headers: { "Content-Type": "application/json" },
		});
	} catch (err: any) {
		return new Response(JSON.stringify({ error: err?.message ?? "Internal error" }), {
			status: 500,
			headers: { "Content-Type": "application/json" },
		});
	}
}

export async function DELETE(req: Request) {
	try {
		const { searchParams } = new URL(req.url);
		const id = searchParams.get("id");

		if (!id) {
			return new Response(JSON.stringify({ error: "Missing id parameter" }), {
				status: 400,
				headers: { "Content-Type": "application/json" },
			});
		}

		const { error } = await supabase
			.from("chat_history")
			.delete()
			.eq("id", id);

		if (error) {
			return new Response(JSON.stringify({ error: error.message }), {
				status: 500,
				headers: { "Content-Type": "application/json" },
			});
		}

		return new Response(JSON.stringify({ success: true }), {
			status: 200,
			headers: { "Content-Type": "application/json" },
		});
	} catch (err: any) {
		return new Response(JSON.stringify({ error: err?.message ?? "Internal error" }), {
			status: 500,
			headers: { "Content-Type": "application/json" },
		});
	}
}

