import { Curry } from './util/_internal';


export function construct<A extends any[], T>(
  constructor: { new (...a: A): T } | ((...a: A) => T),
): Curry<(...a: A) => T>;
