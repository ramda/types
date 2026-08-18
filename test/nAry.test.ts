import { expectType } from 'tsd';

import { nAry } from '../es';

const f = (a: number, b: string, c: boolean) => 1;

expectType<number>(nAry(2, f)(1, 'x'));
expectType<number>(nAry(0, f)());

const rest = (a: number, ...others: string[]) => true;

expectType<boolean>(nAry(3, rest)(1, 'x', 'y'));

declare const n: number;

// a non-literal arity yields no parameters at all rather than diverging
expectType<number>(nAry(n, f)());
