import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function formatDate(date: string, locale = 'en-US') {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00` : date)
  if (Number.isNaN(d.getTime())) return date
  return d.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
