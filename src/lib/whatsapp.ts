/**
 * Mengubah nomor WhatsApp (mis. "082123125788", "+62 821-2312-5788")
 * menjadi URL wa.me yang valid beserta pesan pembuka opsional.
 */
export function buildWhatsAppUrl(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (!digits) return "https://wa.me/";

  const normalized = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits.startsWith("62")
    ? digits
    : `62${digits}`;

  const base = `https://wa.me/${normalized}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
