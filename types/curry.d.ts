import { Curry } from './util/_internal';

export function curry<F extends (...args: any) => any>(f: F): Curry<F>;
