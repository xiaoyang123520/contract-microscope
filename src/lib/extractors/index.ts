import pdf from "pdf-parse"
import mammoth from "mammoth"
import { createWorker } from "tesseract.js"

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdf(buffer)
    return data.text
  } catch (error) {
    console.error("PDF extraction failed:", error)
    throw new Error("无法解析PDF文件")
  }
}

export async function extractTextFromWord(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  } catch (error) {
    console.error("Word extraction failed:", error)
    throw new Error("无法解析Word文件")
  }
}

export async function extractTextFromImage(file: File): Promise<string> {
  try {
    const worker = await createWorker("chi_sim+eng") // 中英文
    const { data: { text } } = await worker.recognize(file)
    await worker.terminate()
    return text
  } catch (error) {
    console.error("Image extraction failed:", error)
    throw new Error("无法识别图片文字")
  }
}

export async function extractText(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer())
  const mimeType = file.type.toLowerCase()

  if (mimeType === "application/pdf") {
    return await extractTextFromPDF(buffer)
  } else if (
    mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    mimeType === "application/msword"
  ) {
    return await extractTextFromWord(buffer)
  } else if (mimeType.startsWith("image/")) {
    return await extractTextFromImage(file)
  } else if (mimeType === "text/plain") {
    return await file.text()
  } else {
    throw new Error(`不支持的文件类型: ${mimeType}`)
  }
}
