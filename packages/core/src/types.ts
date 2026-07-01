/**
 * Shared, design-neutral types for book2persona.
 *
 * Domain models (Book, Character, Persona, Conversation, …) are intentionally
 * NOT defined here yet — they are decided per feature via OpenSpec and added as
 * those packages are built. This module holds only cross-cutting primitives.
 */

/**
 * Nominal ("branded") type helper. Lets a plain `string` be typed as a distinct
 * id — e.g. `type BookId = Brand<string, "BookId">` — so ids of different kinds
 * cannot be accidentally interchanged.
 */
export type Brand<T, B extends string> = T & { readonly __brand: B };
