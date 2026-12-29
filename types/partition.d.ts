// A single generic signature keeps the element type when composing with pipe.
// Default to an array for callers that explicitly supply just the element type.
export function partition<T, U extends T>(fn: (a: T) => a is U): <L extends T = T, C extends readonly unknown[] | Record<string, unknown> = readonly L[]>(
  collection: C & (readonly L[] | Record<string, L>)
) => C extends readonly unknown[]
  ? [U[], Exclude<L, U>[]]
  : [Record<string, U>, Record<string, Exclude<L, U>>];
export function partition<T>(fn: (a: T) => boolean): <L extends T = T, C extends readonly unknown[] | Record<string, unknown> = readonly L[]>(
  collection: C & (readonly L[] | Record<string, L>)
) => C extends readonly unknown[]
  ? [L[], L[]]
  : [Record<string, L>, Record<string, L>];

export function partition<T, U extends T>(fn: (a: T) => a is U, list: readonly T[]): [U[], Exclude<T, U>[]];
// Record<string, any> alone would also accept arrays and functions.
export function partition<T, U extends T>(
  fn: (a: T) => a is U,
  dict: Record<string, T> & Record<string, unknown>
): [Record<string, U>, Record<string, Exclude<T, U>>];
export function partition<T>(
  fn: (a: T) => boolean,
  dict: Record<string, T> & Record<string, unknown>
): [Record<string, T>, Record<string, T>];
export function partition<T>(fn: (a: T) => boolean, list: readonly T[]): [T[], T[]];
