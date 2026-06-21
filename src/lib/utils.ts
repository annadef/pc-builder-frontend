/**
 * Utility cn per combinare classi Tailwind in StackPC con clsx e tailwind-merge.
 * Evita conflitti di classi duplicate nei componenti UI condivisi.
 */
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
