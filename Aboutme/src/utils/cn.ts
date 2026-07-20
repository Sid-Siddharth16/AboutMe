/**
 * Tiny className combiner. Joins truthy class fragments with a single space.
 * Keeps component markup readable without pulling in an extra dependency.
 */
export type ClassValue = string | false | null | undefined

export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}
