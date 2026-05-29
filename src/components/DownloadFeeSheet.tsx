import { useState } from "react";
import { z } from "zod";
import { Download, FileText, Loader2 } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

// ── Brand colors from G-Academy logo ──────────────────────────────────────
const NAVY  = [26,  58,  92]  as [number, number, number]; // #1a3a5c (cap / text)
const GREEN = [46, 139,  91]  as [number, number, number]; // #2e8b5b (letter "g")
const LIGHT_GREEN = [236, 247, 241] as [number, number, number]; // soft tint for alt rows

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(80, { message: "Name must be less than 80 characters" })
    .regex(/^[A-Za-z][A-Za-z .'-]*$/, { message: "Name contains invalid characters" }),
  phone: z
    .string()
    .trim()
    .min(7, { message: "Phone number is too short" })
    .max(20, { message: "Phone number is too long" })
    .regex(/^[+0-9 ()-]+$/, { message: "Phone number format is invalid" }),
});

// const fees: Array<[string, string, string]> = [
//   ["High School / Matric", "Rs. 1,500", "per month / subject"],
//   ["O Level",              "Rs. 2,500", "per month / subject"],
//   ["A Level / Inter",      "Rs. 3,500", "per month / subject"],
//   ["University",           "Custom",    "based on subjects"],
// ];

const timetable: Array<[string, string, string]> = [
  ["Morning In Summer Holidays",  "10:00 AM – 1:00 PM", "High School · Matric · O Level · Inter · A Level · University"],
  ["Afternoon In Winter Holidays", "1:00 PM – 4:00 PM", "High School · Matric · O Level · Inter · A Level · University"],
  ["Evening In Regular",           "3:00 PM – 6:00 PM", "High School · Matric · O Level · Inter · A Level · University"],
];

export function DownloadFeeSheet() {
  const [name,    setName]    = useState("");
  const [phone,   setPhone]   = useState("");
  const [errors,  setErrors]  = useState<{ name?: string; phone?: string }>({});
  const [loading, setLoading] = useState(false);

  const generatePdf = (parsed: { name: string; phone: string }) => {
    const doc       = new jsPDF({ unit: "pt", format: "a4" });
    const pageW     = doc.internal.pageSize.getWidth();
    const pageH     = doc.internal.pageSize.getHeight();

    // ── Header bar (navy) ──────────────────────────────────────────────────
    doc.setFillColor(...NAVY);
    doc.rect(0, 0, pageW, 90, "F");

    // Green accent strip at bottom of header
    doc.setFillColor(...GREEN);
    doc.rect(0, 85, pageW, 5, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("G-Academy", 40, 46);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("Excellence in Education · Offline Coaching", 40, 66);

    doc.setFontSize(10);
    doc.text("Fee Sheet & Class Timetable", pageW - 40, 44, { align: "right" });
    doc.text(new Date().toLocaleDateString(), pageW - 40, 62, { align: "right" });

    // ── Recipient block ────────────────────────────────────────────────────
    doc.setTextColor(...NAVY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Prepared for", 40, 128);

    // Small green underline beneath "Prepared for"
    doc.setDrawColor(...GREEN);
    doc.setLineWidth(1.5);
    doc.line(40, 132, 128, 132);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(40, 40, 50);
    doc.text(`Name:  ${parsed.name}`,  40, 150);
    doc.text(`Phone: ${parsed.phone}`, 40, 167);

    // ── Section title: Fee Structure ───────────────────────────────────────
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...NAVY);
    doc.text("Fee Structure", 40, 200);
    doc.setDrawColor(...GREEN);
    doc.setLineWidth(1.5);
    doc.line(40, 204, 130, 204);

    // ── Fee table ──────────────────────────────────────────────────────────
    autoTable(doc, {
      startY: 215,
      head:  [["Program", "Fee", "Notes"]],
      // body:  fees,
      theme: "grid",
      headStyles: {
        fillColor:  NAVY,
        textColor:  255,
        fontStyle:  "bold",
        lineColor:  GREEN,
        lineWidth:  0.5,
      },
      bodyStyles: { textColor: [30, 30, 40] },
      alternateRowStyles: { fillColor: LIGHT_GREEN },
      styles: { fontSize: 10, cellPadding: 8 },
      margin: { left: 40, right: 40 },
    });

    // ── Section title: Timetable ───────────────────────────────────────────
    const afterFeesY =
      (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 32;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...NAVY);
    doc.text("Class Timetable", 40, afterFeesY);
    doc.setDrawColor(...GREEN);
    doc.setLineWidth(1.5);
    doc.line(40, afterFeesY + 4, 148, afterFeesY + 4);

    // ── Timetable table ────────────────────────────────────────────────────
    autoTable(doc, {
      startY: afterFeesY + 14,
      head:  [["Batch", "Time", "Levels"]],
      body:  timetable,
      theme: "grid",
      headStyles: {
        fillColor: NAVY,
        textColor: 255,
        fontStyle: "bold",
        lineColor: GREEN,
        lineWidth: 0.5,
      },
      bodyStyles: { textColor: [30, 30, 40] },
      alternateRowStyles: { fillColor: LIGHT_GREEN },
      styles: { fontSize: 10, cellPadding: 8 },
      margin: { left: 40, right: 40 },
    });

    // ── Notes ──────────────────────────────────────────────────────────────
    const notesY =
      (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 30;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...NAVY);
    doc.text("Notes", 40, notesY);
    doc.setDrawColor(...GREEN);
    doc.setLineWidth(1.5);
    doc.line(40, notesY + 4, 78, notesY + 4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(70, 80, 90);
    const notes = [
      "• Discounts available for siblings and multi-subject enrollments.",
      "• Classes run 6 days a week. Fee covers regular tests and assessments.",
      "• Limited seats — admissions are confirmed on first-come, first-served basis.",
      "• For latest fee revisions, please contact the administration office.",
    ];
    notes.forEach((line, i) => doc.text(line, 40, notesY + 20 + i * 15));

    // ── Footer ─────────────────────────────────────────────────────────────
    // Green top border
    doc.setFillColor(...GREEN);
    doc.rect(0, pageH - 55, pageW, 3, "F");

    // Navy footer bar
    doc.setFillColor(...NAVY);
    doc.rect(0, pageH - 52, pageW, 52, "F");

    doc.setFontSize(9);
    doc.setTextColor(200, 220, 210);
    doc.text(
      "G-Academy · Near Mukabbir University, Bhimber road, Gujrat · (+92) 313-9111182 · gacademy@gmail.com",
      pageW / 2,
      pageH - 26,
      { align: "center" },
    );

    const safeName = parsed.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    doc.save(`g-academy-fee-sheet-${safeName}.pdf`);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = schema.safeParse({ name, phone });
    if (!result.success) {
      const fieldErrors: { name?: string; phone?: string } = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as "name" | "phone";
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      generatePdf(result.data);
      toast.success("Your fee sheet is downloading!");
    } catch {
      toast.error("Could not generate PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 md:p-8 shadow-card border-border/60 max-w-2xl mx-auto">
      <div className="flex items-start gap-4">
        {/* Icon badge using brand green */}
        <span className="h-12 w-12 grid place-items-center rounded-xl shrink-0"
              style={{ backgroundColor: "#2e8b5b" }}>
          <FileText className="h-6 w-6 text-white" />
        </span>
        <div>
          <h3 className="text-xl font-bold">Download Fee Sheet &amp; Timetable</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Enter your name and phone number to download the latest PDF.
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-6 grid sm:grid-cols-2 gap-4" noValidate>
        <div>
          <Label htmlFor="dl-name">Full Name</Label>
          <Input
            id="dl-name"
            value={name}
            maxLength={80}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor="dl-phone">Phone Number</Label>
          <Input
            id="dl-phone"
            value={phone}
            maxLength={20}
            inputMode="tel"
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 300 1234567"
            className="mt-1.5"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p>}
        </div>

        {/* Download button — brand navy */}
        <Button
          type="submit"
          disabled={loading}
          className="sm:col-span-2 text-white"
          style={{ backgroundColor: "#1a3a5c" }}
        >
          {loading
            ? <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            : <Download className="h-4 w-4 mr-2" />}
          {loading ? "Generating PDF..." : "Download PDF"}
        </Button>
      </form>
    </Card>
  );
} 