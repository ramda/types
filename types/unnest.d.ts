import { UnNest } from './util/_internal';

export function unnest<T extends readonly any[]>(list: T): UnNest<T>;
