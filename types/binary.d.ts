import { TakeFirst } from './util/_internal';

export function binary<T extends (...arg: any) => any>(fn: T): (...arg: TakeFirst<Parameters<T>, 2>) => ReturnType<T>;
