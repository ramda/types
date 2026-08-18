import { Curry } from './util/_internal';
import { Path } from './util/tools';

export function pathSatisfies<T, U>(pred: (val: T) => boolean): Curry<(a: Path, b: U) => boolean>;
export function pathSatisfies<T, U>(pred: (val: T) => boolean, path: Path): (obj: U) => boolean;
export function pathSatisfies<T, U>(pred: (val: T) => boolean, path: Path, obj: U): boolean;
