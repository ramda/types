import { Curry, Swap2 } from './util/_internal';

export function flip<T, U, TResult>(fn: (arg0: T, arg1: U) => TResult): {
  (arg1: U): (arg0: T) => TResult;
  (arg1: U, arg0: T): TResult;
};
export function flip<F extends (...args: any) => any, P extends Parameters<F>>(
  fn: F,
): Curry<(...args: Swap2<P>) => ReturnType<F>>;
