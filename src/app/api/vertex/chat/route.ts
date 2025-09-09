import { NextRequest } from "next/server";
import { VertexAI } from "@google-cloud/vertexai";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    messages,
    jurisdiction,
    sector,
    freeform,
    agentInstruction,
    corpora,
  } = body as {
    messages: Array<{ role: string; content: string }>;
    jurisdiction?: string;
    sector?: string;
    freeform?: string;
    agentInstruction?: string;
    corpora?: string[];
  };

  const project = process.env.GCP_PROJECT_ID;
  const location = process.env.VERTEX_LOCATION || "us-central1";
  const model = process.env.VERTEX_MODEL || "gemini-1.5-pro";

  if (!project) {
    return new Response(JSON.stringify({ error: "Missing GCP_PROJECT_ID" }), {
      status: 500,
    });
  }

  const vertexAI = new VertexAI({ project, location });
  const generativeModel = vertexAI.getGenerativeModel({ model });

  const sys = [
    "You are a compliance assistant for regulated firms.",
    jurisdiction && `Jurisdiction: ${jurisdiction}`,
    sector && `Sector: ${sector}`,
    agentInstruction && `Instruction profile: ${agentInstruction}`,
    corpora?.length ? `Enabled corpora: ${corpora.join(", ")}` : undefined,
  ]
    .filter(Boolean)
    .join("\n");

  type ContentPart = { text: string };
  type Content = { role: string; parts: ContentPart[] };
  const contents: Content[] = [
    { role: "user", parts: [{ text: sys }] },
    ...messages.map((m) => ({ role: m.role, parts: [{ text: m.content }] })),
    ...(freeform ? [{ role: "user", parts: [{ text: freeform }] }] : []),
  ];

  const result = await generativeModel.generateContent({ contents });
  const response = result.response as unknown as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const text = (response.candidates || [])
    .map((c) =>
      (c.content?.parts || [])
        .map((p) => (typeof p.text === "string" ? p.text : ""))
        .join("")
    )
    .join("\n")
    .trim();

  return new Response(JSON.stringify({ text }), {
    headers: { "content-type": "application/json" },
  });
}


