import { Assign } from './util/_internal';

// Note: ramda `mergeLeft` uses `Object.assign` in code, so we need to use `O.Assign` here, and not `O.Merge`
export function mergeLeft<L extends object>(l: L): <R extends object>(r: R) => Assign<R, [L], 'flat'>;
export function mergeLeft<L extends object, R extends object>(l: L, r: R): Assign<R, [L], 'flat'>;
