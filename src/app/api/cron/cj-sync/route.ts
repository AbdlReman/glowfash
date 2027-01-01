import { revalidatePath } from "next/cache";
import { syncAll } from "@/lib/cj-sync";

export const maxDuration = 60;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization");

  if (!secret || auth !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const summary = await syncAll();
  revalidatePath("/", "layout");
  revalidatePath("/shop");
  revalidatePath("/product/[slug]", "page");
  revalidatePath("/shop/[id]", "page");

  return Response.json(summary);
}
