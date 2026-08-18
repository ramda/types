import { Assign } from './util/_internal';

// Note: ramda `mergeLeft` uses `Object.assign` in code, so we need to use `O.Assign` here, and not `O.Merge`
export function mergeRight<L extends object>(l: L): <R extends object>(r: R) => Assign<L, [R], 'flat'>;
export function mergeRight<L extends object, R extends object>(l: L, r: R): Assign<L, [R], 'flat'>;
