import { Curry, TakeFirst } from './util/_internal';

export function curryN<N extends number>(
  length: N,
): <F extends (...args: any) => any>(
  fn: F,
) => Curry<(...a: TakeFirst<Parameters<F>, N>) => ReturnType<F>>;
export function curryN<N extends number, F extends (...args: any) => any>(
  length: N,
  fn: F,
): Curry<(...a: TakeFirst<Parameters<F>, N>) => ReturnType<F>>;
