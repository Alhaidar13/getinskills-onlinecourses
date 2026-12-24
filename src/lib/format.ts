// Prices are shown in Indonesian rupiah, e.g. "Rp499.000". Built by hand so the
// server and the browser always render the same string.
export function formatRupiah(amount: number): string {
  const digits = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp${digits}`;
}
