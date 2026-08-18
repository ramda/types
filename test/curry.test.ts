import { expectType } from 'tsd';

import { curry, __ } from '../es';

const f3 = (a: number, b: string, c: boolean) => 'r';

// every way of splitting the arguments lands on the same result
expectType<string>(curry(f3)(1, 'a', true));
expectType<string>(curry(f3)(1)('a')(true));
expectType<string>(curry(f3)(1, 'a')(true));
expectType<string>(curry(f3)(1)('a', true));

// `__` is accepted in any position, and holds the parameter under it open for a later call
expectType<string>(curry(f3)(__, 'a')(1, true));
expectType<string>(curry(f3)(__, __, true)(1, 'a'));
expectType<string>(curry(f3)(1, __, true)('a'));
expectType<string>(curry(f3)(__, 'a', true)(1));
