import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Editor from "@/components/Editor";
import ExportBar from "@/components/ExportBar";

export default async function ChatPage() {
  const session = await auth();
  if (!session?.user) redirect("/signin");

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-semibold">Drafting Canvas</h1>
      <div id="editor-container">
        <Editor />
      </div>
      <ExportBar targetSelector="#editor-container" />
    </div>
  );
}


