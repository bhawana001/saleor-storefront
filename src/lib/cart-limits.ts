/**
 * Per-line quantity limit for the cart.
 *
 * Keeps a single cart line from going over MAX_QUANTITY_PER_LINE units, so a
 * shopper can't accidentally order 50 hoodies with a stuck click.
 */
export const MAX_QUANTITY_PER_LINE = 10;

/**
 * Returns the quantity to send to Saleor for a requested change.
 * Never below 1 and never above the per-line limit.
 */
export function clampLineQuantity(requested: number, current: number): number {
	return Math.max(1, Math.min(requested, current, MAX_QUANTITY_PER_LINE));
}
