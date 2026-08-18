import { expectType } from 'tsd';

import { flip, lt } from '../es';

expectType<boolean>(flip(lt)(2, 1));
expectType<boolean>(flip(lt)(2)(1));

// only the first two parameters swap; the rest keep their order
expectType<string>(flip((a: number, b: string, c: boolean) => 'r')('x', 1, true));
