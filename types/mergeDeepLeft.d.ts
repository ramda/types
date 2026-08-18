import { Assign } from './util/_internal';

export function mergeDeepLeft<L extends object>(l: L): <R extends object>(r: R) => Assign<R, [L], 'deep'>;
export function mergeDeepLeft<L extends object, R extends object>(l: L, r: R): Assign<R, [L], 'deep'>;
