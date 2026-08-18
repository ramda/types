import { Curry } from './util/_internal';
import { Path } from './util/tools';

export function pathOr<T>(defaultValue: T): Curry<(a: Path, b: any) => T>;
export function pathOr<T>(defaultValue: T, path: Path): (obj: any) => T;
export function pathOr<T>(defaultValue: T, path: Path, obj: any): T;
