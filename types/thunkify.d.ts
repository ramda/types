import { Curry } from './util/_internal';

export function thunkify<F extends (...args: readonly any[]) => any>(
  fn: F,
): Curry<(...args: Parameters<F>) => () => ReturnType<F>>;
