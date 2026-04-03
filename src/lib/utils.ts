import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRiskScore(score: number): string {
  if (score >= 80) return "极高"
  if (score >= 60) return "高"
  if (score >= 40) return "中"
  if (score >= 20) return "低"
  return "极低"
}

export function getRiskColor(score: number): string {
  if (score >= 80) return "text-red-600 bg-red-50"
  if (score >= 60) return "text-orange-600 bg-orange-50"
  if (score >= 40) return "text-yellow-600 bg-yellow-50"
  return "text-green-600 bg-green-50"
}

export function getRiskLevelColor(level: "HIGH" | "MEDIUM" | "LOW") {
  switch (level) {
    case "HIGH":
      return "text-red-600 bg-red-100 border-red-200"
    case "MEDIUM":
      return "text-yellow-600 bg-yellow-100 border-yellow-200"
    case "LOW":
      return "text-green-600 bg-green-100 border-green-200"
  }
}
