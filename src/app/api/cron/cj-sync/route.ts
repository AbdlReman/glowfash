import { revalidatePath } from "next/cache";
import { syncAll } from "@/lib/cj-sync";

export const maxDuration = 60;

function isAuthorized(request: Request) {
  const secrets = [process.env.CRONJOB_API_KEY, process.env.CRON_SECRET].filter(
    (value): value is string => Boolean(value)
  );
  const auth = request.headers.get("authorization");
  const headerKey = request.headers.get("x-cronjob-api-key");

  return secrets.some(
    (secret) => auth === `Bearer ${secret}` || headerKey === secret
  );
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const summary = await syncAll();
  revalidatePath("/", "layout");
  revalidatePath("/shop");
  revalidatePath("/product/[slug]", "page");
  revalidatePath("/shop/[id]", "page");

  return Response.json(summary);
}
