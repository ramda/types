import { Flatten } from './util/_internal';

export function flatten<T extends readonly any[]>(list: T): Flatten<T>;
