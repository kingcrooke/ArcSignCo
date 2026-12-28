// One-page concept PDF. No library: a JPEG plus the vehicle, coverage, and Arc contact line.

function encode(text) {
  return new TextEncoder().encode(text);
}

function concat(parts) {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

/** Helvetica Type1 in minimal PDFs lacks middot and em dash glyphs; normalize punctuation. */
export function pdfAscii(value) {
  return String(value ?? "")
    .replace(/\u00b7/g, " | ")
    .replace(/[\u2014\u2013]/g, " - ")
    .replace(/\u2026/g, "...")
    .replace(/ {2,}/g, " ")
    .trim();
}

function pdfEscape(value) {
  return pdfAscii(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

/** Rough wrap for Helvetica 11pt within the page text column (~532pt). */
export function wrapProofLines(lines, maxChars = 88) {
  const out = [];
  for (const line of lines) {
    const text = String(line ?? "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    const words = text.split(" ");
    let cur = "";
    for (const word of words) {
      const next = cur ? `${cur} ${word}` : word;
      if (next.length > maxChars && cur) {
        out.push(cur);
        cur = word;
      } else cur = next;
    }
    if (cur) out.push(cur);
  }
  return out;
}

const NAVY = "0.043 0.114 0.2";
const NAVY_MUTED = "0.19 0.25 0.34";
const GOLD = "0.831 0.659 0.235";

export function jpegSize(jpeg) {
  const bytes = jpeg instanceof Uint8Array ? jpeg : new Uint8Array(jpeg);
  let i = 2;
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = bytes[i + 1];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return { width: (bytes[i + 7] << 8) | bytes[i + 8], height: (bytes[i + 5] << 8) | bytes[i + 6] };
    }
    const length = (bytes[i + 2] << 8) | bytes[i + 3];
    if (!length) break;
    i += 2 + length;
  }
  return { width: 1200, height: 800 };
}

export function buildProofPdf({ jpeg, lines = [] }) {
  const bytes = jpeg instanceof Uint8Array ? jpeg : new Uint8Array(jpeg);
  const { width: iw, height: ih } = jpegSize(bytes);
  const pageW = 612;
  const pageH = 792;
  const margin = 40;
  const textW = pageW - margin * 2;
  const maxW = textW;
  const maxH = 460;
  const scale = Math.min(maxW / Math.max(iw, 1), maxH / Math.max(ih, 1));
  const dw = Math.round(iw * scale * 100) / 100;
  const dh = Math.round(ih * scale * 100) / 100;
  const imgX = Math.round((pageW - dw) / 2 * 100) / 100;
  const imgTop = 96;
  const imgY = Math.round((pageH - imgTop - dh) * 100) / 100;
  const commands = [
    `${GOLD} rg`,
    `${margin} 760 96 4 re f`,
    `BT /F1 18 Tf ${NAVY} rg ${margin} 740 Td (Arc Signage Co.) Tj ET`,
    `BT /F1 11 Tf ${NAVY_MUTED} rg ${margin} 722 Td (Vehicle wrap concept) Tj ET`,
    `BT /F1 9 Tf ${NAVY_MUTED} rg ${margin + 2} ${(imgY + dh * 0.06).toFixed(1)} Td (ARC SIGN CO  CONCEPT ONLY) Tj ET`,
    `q ${dw} 0 0 ${dh} ${imgX} ${imgY} cm /Im1 Do Q`,
  ];
  let y = imgY - 22;
  const body = wrapProofLines(lines);
  for (const line of body) {
    if (y < 56) break;
    commands.push(`BT /F1 10 Tf ${NAVY} rg ${margin} ${y.toFixed(1)} Td (${pdfEscape(line)}) Tj ET`);
    y -= 13.5;
  }
  const stream = commands.join("\n");
  const streamBytes = encode(stream);
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 6 0 R >> /XObject << /Im1 5 0 R >> >> /Contents 4 0 R >>`,
    null,
    null,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  const chunks = [encode("%PDF-1.4\n")];
  let length = chunks[0].length;
  const offsets = [0];
  const push = (part) => {
    const block = typeof part === "string" ? encode(part) : part;
    chunks.push(block);
    length += block.length;
  };
  for (let n = 1; n <= 6; n++) {
    offsets[n] = length;
    push(`${n} 0 obj\n`);
    if (n === 4) {
      push(`<< /Length ${streamBytes.length} >>\nstream\n`);
      push(streamBytes);
      push("\nendstream");
    } else if (n === 5) {
      push(`<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>\nstream\n`);
      push(bytes);
      push("\nendstream");
    } else push(objects[n - 1]);
    push("\nendobj\n");
  }
  const xrefAt = length;
  let xref = `xref\n0 7\n0000000000 65535 f \n`;
  for (let n = 1; n <= 6; n++) xref += `${String(offsets[n]).padStart(10, "0")} 00000 n \n`;
  push(xref);
  push(`trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF`);
  return concat(chunks);
}