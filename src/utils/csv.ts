export function escapeCsvCell(value: string | number | null | undefined): string {
  const text = String(value ?? '');
  const safeText =
    typeof value === 'string' && /^[\u0000-\u0020]*[=+\-@]/.test(text) ? `'${text}` : text;

  return /[",\r\n]/.test(safeText) ? `"${safeText.replace(/"/g, '""')}"` : safeText;
}
