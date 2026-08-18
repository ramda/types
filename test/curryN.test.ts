import { expectType } from 'tsd';

import { curryN } from '../es';

const optional = (a: number, b?: string) => true;

// an optional parameter is still one of the N parameters being curried
expectType<boolean>(curryN(2, optional)(1)('x'));
expectType<boolean>(curryN(2, optional)(1, 'x'));

const rest = (a: number, ...others: string[]) => true;

// N reaches into the rest element rather than stopping at the last fixed parameter
expectType<boolean>(curryN(3, rest)(1)('x')('y'));
expectType<boolean>(curryN(3, rest)(1, 'x', 'y'));
