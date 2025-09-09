"use client";

import { saveAs } from "file-saver";
import { Document, Packer, Paragraph } from "docx";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

type Props = {
  targetSelector: string; // CSS selector for editor container
};

export default function ExportBar({ targetSelector }: Props) {
  async function exportDocx() {
    const el = document.querySelector(targetSelector) as HTMLElement | null;
    const text = (el?.innerText || "").trim();
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: text
            .split(/\n+/)
            .map((line) => new Paragraph({ text: line })),
        },
      ],
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, "draft.docx");
  }

  async function exportPdf() {
    const el = document.querySelector(targetSelector) as HTMLElement | null;
    if (!el) return;
    const canvas = await html2canvas(el, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgWidth = pageWidth - 80;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const y = 40;
    pdf.addImage(imgData, "PNG", 40, y, imgWidth, imgHeight);
    pdf.save("draft.pdf");
  }

  return (
    <div className="flex gap-2">
      <button onClick={exportDocx} className="rounded-md bg-foreground text-background px-4 py-2">
        Export DOCX
      </button>
      <button onClick={exportPdf} className="rounded-md bg-foreground text-background px-4 py-2">
        Export PDF
      </button>
    </div>
  );
}
