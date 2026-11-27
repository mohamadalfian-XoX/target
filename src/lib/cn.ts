export type ClassValue = string | false | null | undefined;

/** Menggabungkan class name, mengabaikan nilai kosong. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
