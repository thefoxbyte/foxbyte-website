import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Install FoxByte: PostgreSQL 18 in minutes";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Download", title: "Install FoxByte: PostgreSQL 18 in minutes" });
}
