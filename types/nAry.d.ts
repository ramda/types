import { TakeFirst } from './util/_internal';

export function nAry<N extends number>(
  n: N,
): <T extends (...arg: any) => unknown>(fn: T) => (...arg: TakeFirst<Parameters<T>, N>) => ReturnType<T>;
export function nAry<N extends number, T extends (...arg: any) => unknown>(
  n: N,
  fn: T,
): (...arg: TakeFirst<Parameters<T>, N>) => ReturnType<T>;
