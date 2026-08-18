import { expectType } from 'tsd';

import { binary } from '../es';

const f = (a: number, b: string, c: boolean) => 1;

expectType<number>(binary(f)(1, 'x'));

const rest = (...args: string[]) => 1;

// the rest element supplies both parameters, and supplies them exactly - not as `string |
// undefined`, the way running off the end of a fixed-length list would
expectType<(arg_0: string, arg_1: string) => number>(binary(rest));

const one = (a: number) => 1;

// a function shorter than the arity is padded out, not truncated
expectType<number>(binary(one)(1, undefined));
