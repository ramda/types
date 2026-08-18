import { Assign } from './util/_internal';

export function mergeDeepRight<L extends object>(l: L): <R extends object>(r: R) => Assign<L, [R], 'deep'>;
export function mergeDeepRight<L extends object, R extends object>(l: L, r: R): Assign<L, [R], 'deep'>;
