import { Curry } from './util/_internal';

export function symmetricDifferenceWith<T>(
  pred: (a: T, b: T) => boolean,
): Curry<(a: readonly T[], b: readonly T[]) => T[]>;

export function symmetricDifferenceWith<T>(
  pred: (a: T, b: T) => boolean,
  list1: readonly T[],
  list2: readonly T[],
): T[];
