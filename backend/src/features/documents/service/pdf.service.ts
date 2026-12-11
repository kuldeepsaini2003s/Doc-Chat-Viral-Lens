import { DB_CHUNK_OVERLAP, DB_CHUNK_SIZE } from "../../../platform/config/constants.js";

interface ParsedPage {
  page: number;
  text: string;
}

interface TextChunk {
  content: string;
  page: number;
}

const renderPageText = (content: { items: any[] }): string => {
  const rows = new Map<number, { x: number; str: string }[]>();

  for (const item of content.items) {
    const y = Math.round(item.transform[5]);
    const x = item.transform[4];
    const row = rows.get(y) || [];
    row.push({ x, str: item.str });
    rows.set(y, row);
  }

  return [...rows.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([, cells]) =>
      cells
        .sort((a, b) => a.x - b.x)
        .map((cell) => cell.str)
        .join(" ")
    )
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

const parsePdf = async (buffer: Buffer): Promise<ParsedPage[]> => {
  const { default: pdfParse } = await import("pdf-parse");
  const pages: ParsedPage[] = [];

  await pdfParse(buffer, {
    pagerender: async (pageData: any) => {
      const content = await pageData.getTextContent({ normalizeWhitespace: true });
      const text = renderPageText(content);
      pages.push({ page: pages.length + 1, text });
      return text;
    },
  });

  return pages;
};

const chunkPages = (pages: ParsedPage[]): TextChunk[] => {
  const chunks: TextChunk[] = [];

  for (const { page, text } of pages) {
    if (!text) continue;

    for (let start = 0; start < text.length; start += DB_CHUNK_SIZE - DB_CHUNK_OVERLAP) {
      const slice = text.slice(start, start + DB_CHUNK_SIZE).trim();
      if (slice) {
        chunks.push({ content: slice, page });
      }
    }
  }

  return chunks;
};

export { parsePdf, chunkPages };
