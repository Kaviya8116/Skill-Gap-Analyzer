/**
 * Text extraction utilities for PDF and DOCX files.
 * Uses pdf-parse for PDFs and mammoth for DOCX files.
 */

import { createRequire } from "node:module";
import mammoth from "mammoth";

const require = createRequire(import.meta.url);

/**
 * Extract text content from a file buffer based on MIME type or file extension.
 * @param buffer - File buffer
 * @param mimeType - MIME type of the file
 * @param originalName - Original filename (used as fallback for type detection)
 * @returns Extracted plain text
 */
export async function extractTextFromFile(
  buffer: Buffer,
  mimeType: string,
  originalName: string
): Promise<string> {
  const lowerName = originalName.toLowerCase();

  if (
    mimeType === "application/pdf" ||
    lowerName.endsWith(".pdf")
  ) {
    return extractFromPdf(buffer);
  }

  if (
    mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    mimeType === "application/msword" ||
    lowerName.endsWith(".docx") ||
    lowerName.endsWith(".doc")
  ) {
    return extractFromDocx(buffer);
  }

  throw new Error(`Unsupported file type: ${mimeType || originalName}`);
}

/**
 * Extract text from a PDF buffer using pdf-parse (loaded via CJS require to avoid ESM bundling issues).
 */
async function extractFromPdf(buffer: Buffer): Promise<string> {
  const pdfParse = require("pdf-parse");
  const data = await pdfParse(buffer);
  return data.text;
}

/**
 * Extract text from a DOCX buffer using mammoth.
 */
async function extractFromDocx(buffer: Buffer): Promise<string> {
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}
