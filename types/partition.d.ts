export function partition<T, U extends T>(fn: (a: T) => a is U): <L extends T = T>(list: readonly L[]) => [U[], Exclude<L, U>[]];
export function partition<T>(fn: (a: T) => boolean): <L extends T = T>(list: readonly L[]) => [L[], L[]];

export function partition<T, U extends T>(fn: (a: T) => a is U, list: readonly T[]): [U[], Exclude<T, U>[]];
// The deferred index is a TS 4-compatible NoInfer. Infer T from the dictionary
// even when the predicate accepts any. The second Record keeps functions out.
export function partition<T, U extends T>(
  fn: (a: [T][T extends unknown ? 0 : never]) => a is U,
  dict: Record<string, T> & Record<string, unknown>
): [Record<string, U>, Record<string, Exclude<T, U>>];
export function partition<T>(
  fn: (a: [T][T extends unknown ? 0 : never]) => boolean,
  dict: Record<string, T> & Record<string, unknown>
): [Record<string, T>, Record<string, T>];
export function partition<T>(fn: (a: T) => boolean, list: readonly T[]): [T[], T[]];
