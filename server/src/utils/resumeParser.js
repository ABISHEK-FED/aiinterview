import { PDFParse } from "pdf-parse";

const MAX_RESUME_LENGTH = 8000;

export const extractResumeText = async (file) => {
  if (!file) return "";

  const { mimetype, buffer } = file;

  if (mimetype === "text/plain") {
    return buffer.toString("utf-8").trim();
  }

  if (mimetype === "application/pdf") {
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    return result.text.trim();
  }

  if (
    mimetype === "application/msword" ||
    mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    throw new Error("DOC/DOCX not supported yet. Please upload PDF or TXT.");
  }

  throw new Error("Unsupported file type");
};

export const truncateResume = (text) => {
  if (!text) return "";
  return text.length > MAX_RESUME_LENGTH
    ? `${text.slice(0, MAX_RESUME_LENGTH)}... [truncated]`
    : text;
};
