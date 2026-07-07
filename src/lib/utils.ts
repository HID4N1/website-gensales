import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizePhone(phone: string) {
  const primaryPhone = phone.split("/")[0]?.trim() ?? phone;
  const normalized = primaryPhone.replace(/[^\d+]/g, "");

  if (normalized.startsWith("+")) {
    return normalized;
  }

  if (normalized.startsWith("0")) {
    return `+212${normalized.slice(1)}`;
  }

  return normalized;
}

export function whatsappUrl(phone: string, message: string) {
  const normalized = normalizePhone(phone).replace("+", "");
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
