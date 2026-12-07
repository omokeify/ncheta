// A PDF file made of one picture per page, each page at its true size on paper. No library needed.

export type PdfPage = { jpeg: Uint8Array; width: number; height: number; /** Paper size. */ mmWidth: number; mmHeight: number };

const POINTS = 72 / 25.4;
const text = (s: string) => new TextEncoder().encode(s);

export function pdfOfPictures(pages: PdfPage[]): Blob {
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (...chunks: Uint8Array[]) => chunks.forEach((c) => (parts.push(c), (length += c.length)));
  const object = (n: number, ...body: Uint8Array[]) => {
    offsets[n] = length;
    push(text(`${n} 0 obj\n`), ...body, text("\nendobj\n"));
  };

  push(text("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"));
  object(1, text("<< /Type /Catalog /Pages 2 0 R >>"));
  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ");
  object(2, text(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`));
  pages.forEach((p, i) => {
    const page = 3 + i * 3;
    const w = (p.mmWidth * POINTS).toFixed(2);
    const h = (p.mmHeight * POINTS).toFixed(2);
    const draw = `q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
    object(page, text(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${page + 2} 0 R >> >> /Contents ${page + 1} 0 R >>`));
    object(page + 1, text(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
    object(page + 2, text(`<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`), p.jpeg, text("\nendstream"));
  });

  const count = 3 + pages.length * 3;
  const xref = length;
  push(text(`xref\n0 ${count}\n0000000000 65535 f \n`));
  for (let n = 1; n < count; n++) push(text(`${String(offsets[n]).padStart(10, "0")} 00000 n \n`));
  push(text(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`));
  return new Blob(parts as BlobPart[], { type: "application/pdf" });
}
