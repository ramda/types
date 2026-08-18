import { expectType } from 'tsd';

import { flatten } from '../es';

// flattens all the way down, not one level
expectType<[1, 2, 3, 4]>(flatten([1, [2, [3, [4]]]] as [1, [2, [3, [4]]]]));
expectType<number[]>(flatten([[[1]]] as number[][][]));

// a tuple holding a plain array still flattens through it
expectType<(string | number)[]>(flatten([[[1]], 'x'] as [number[][], string]));
