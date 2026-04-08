/**
 * Format a number as Indian Rupee string
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Render star rating as a descriptive string (e.g. "4.8 out of 5")
 */
export function formatRating(rating: number): string {
  return `${rating.toFixed(1)} out of 5`;
}

/**
 * Filter products by search query against name, description, and category
 */
export function filterByQuery<T extends { name: string; description: string; category: string }>(
  items: T[],
  query: string
): T[] {
  const q = query.toLowerCase().trim();
  if (!q) return items;
  return items.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  );
}
