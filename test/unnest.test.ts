import { expectType } from 'tsd';

import { unnest } from '../es';

// removes exactly one level, unlike flatten
expectType<number[][]>(unnest([[[1]]] as number[][][]));
expectType<[1, 2, [3]]>(unnest([[1], [2, [3]]] as [[1], [2, [3]]]));
