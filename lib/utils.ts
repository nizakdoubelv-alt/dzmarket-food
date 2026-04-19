import { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateWhatsAppLink(phone: string, foodName: string) {
  const message = encodeURIComponent(`I want to order: ${foodName}`);
  return `https://wa.me/${phone}?text=${message}`;
}
