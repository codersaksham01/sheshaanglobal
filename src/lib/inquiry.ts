import { z } from "zod";
import { company } from "./company";

const required = z.string().trim().min(1).max(180);
const optional = z.string().trim().max(500).optional();
export const quantityUnits = [
  "Metric tonnes (MT)",
  "Kilograms (kg)",
  "Containers (FCL)",
  "Other",
] as const;
export const incoterms = [
  "EXW",
  "FCA",
  "FOB",
  "CFR",
  "CIF",
  "CPT",
  "CIP",
  "DAP",
  "DPU",
  "DDP",
  "To be discussed",
] as const;
const schema = z.object({
  name: required,
  company: required,
  email: z.string().trim().email().max(254),
  phone: required.regex(/^[+0-9().\s-]{6,40}$/),
  country: required,
  category: required,
  quantity: z
    .string()
    .trim()
    .regex(/^\d+(\.\d+)?$/)
    .max(14)
    .refine((value) => Number(value) > 0),
  unit: z.enum(quantityUnits),
  grade: optional,
  packaging: optional,
  destination: required,
  incoterm: z.enum(incoterms).or(z.literal("")).optional(),
  payment: optional,
  items: z.string().trim().max(4000).optional(),
  source: z.string().trim().max(120).optional(),
  message: z.string().trim().max(1500).optional(),
});

export interface InquiryResult {
  ok: boolean;
  message: string;
  inquiryId?: string;
  whatsappUrl?: string;
}

export function buildInquiryWhatsApp(data: FormData): InquiryResult {
  if (data.get("_gotcha")) {
    return { ok: false, message: "The inquiry could not be submitted." };
  }

  const parsed = schema.safeParse(Object.fromEntries(data));
  if (!parsed.success) {
    return {
      ok: false,
      message: "Check the required fields, including email, phone and quantity.",
    };
  }

  const d = parsed.data;
  const attachment = data.get("attachment");
  const hasFile = attachment instanceof File && attachment.size > 0;
  const inquiryId = `SG-RFQ-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const lines: string[] = [
    "Hello Sheshaan Global Export Desk,",
    "",
    `*NEW EXPORT QUOTATION REQUEST (${inquiryId})*`,
    "",
  ];

  if (d.items) {
    lines.push("*Requested Commodities:*", d.items);
  } else {
    lines.push(`• *Commodity / Category:* ${d.category}`);
    lines.push(`• *Required Quantity:* ${d.quantity} ${d.unit}`);
  }

  if (d.grade) lines.push(`• *Grade / Specifications:* ${d.grade}`);
  if (d.packaging) lines.push(`• *Packaging:* ${d.packaging}`);
  lines.push(`• *Destination:* ${d.destination}, ${d.country}`);
  if (d.incoterm) lines.push(`• *Preferred Incoterm:* ${d.incoterm}`);
  if (d.payment) lines.push(`• *Preferred Payment:* ${d.payment}`);

  lines.push(
    "",
    "*Buyer Details:*",
    `• *Contact Person:* ${d.name}`,
    `• *Company:* ${d.company}`,
    `• *Email:* ${d.email}`,
    `• *Phone / WhatsApp:* ${d.phone}`,
  );

  if (d.message && !d.items) {
    lines.push("", "*Additional Notes:*", d.message);
  } else if (d.message && d.items) {
    const extra = d.message.split("Additional Notes:")[1]?.trim();
    if (extra) lines.push("", "*Additional Notes:*", extra);
  }

  if (hasFile) {
    lines.push("", `_(Note: I have an attachment "${attachment.name}" to share in this chat.)_`);
  }

  lines.push("", "Please share your formal quotation, specifications and dispatch timeline.");

  const whatsappUrl = `https://wa.me/${company.whatsappRaw}?text=${encodeURIComponent(
    lines.join("\n"),
  )}`;

  return {
    ok: true,
    inquiryId,
    whatsappUrl,
    message: `WhatsApp inquiry (${inquiryId}) is ready. If WhatsApp did not open automatically, click the link below.`,
  };
}

export async function submitInquiry({ data }: { data: FormData }): Promise<InquiryResult> {
  return buildInquiryWhatsApp(data);
}
