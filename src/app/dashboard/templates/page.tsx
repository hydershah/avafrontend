import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

type Template = {
  id: string;
  jurisdiction: string;
  category: string;
  docKind: string;
  size: string;
  location: string;
};

function getBaseUrl(): string {
  // Prefer explicit env, then infer from request headers
  const envBase = process.env.NEXT_PUBLIC_BASE_URL || process.env.NEXTAUTH_URL;
  if (envBase) return envBase.replace(/\/$/, "");

  const h = headers();
  const host = h.get("x-forwarded-host") || h.get("host");
  const proto = h.get("x-forwarded-proto") || "http";
  if (host) return `${proto}://${host}`;

  // Fallback for local dev
  return "http://localhost:3000";
}

async function getTemplates(): Promise<Template[]> {
  const res = await fetch(`${getBaseUrl()}/api/templates`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { templates: Template[] };
  return data.templates;
}

export default async function TemplatesPage() {
  const session = await auth();
  if (!session?.user) redirect("/signin");
  const templates = await getTemplates();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Templates</h1>
      <ul className="grid md:grid-cols-2 gap-3">
        {templates.map((t) => (
          <li key={t.id} className="glass rounded-md p-3">
            <div className="font-medium">{t.category} · {t.docKind}</div>
            <div className="text-sm opacity-70">{t.jurisdiction} · {t.size}</div>
            <div className="text-xs break-all opacity-60 mt-1">{t.location}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}


