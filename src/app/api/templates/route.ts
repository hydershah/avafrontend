import { NextRequest } from "next/server";

// Placeholder; in production, fetch from BigQuery or GCS index
const templates = [
  {
    id: "vara-policy-risk",
    jurisdiction: "VARA",
    category: "Risk Management",
    docKind: "Policy",
    size: "Standard",
    location: "gs://compliance-templates/vara/risk-policy.docx",
  },
  {
    id: "adgm-framework-aml",
    jurisdiction: "ADGM",
    category: "AML",
    docKind: "Framework",
    size: "Standard",
    location: "gs://compliance-templates/adgm/aml-framework.docx",
  },
];

export async function GET() {
  return new Response(JSON.stringify({ templates }), {
    headers: { "content-type": "application/json" },
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  return new Response(JSON.stringify({ received: body }), {
    headers: { "content-type": "application/json" },
  });
}


