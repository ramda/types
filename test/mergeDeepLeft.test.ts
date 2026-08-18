import { expectType } from 'tsd';

import { mergeDeepLeft } from '../es';

expectType<{ a: { b: number; c: number } }>(mergeDeepLeft({ a: { b: 1 } }, { a: { c: 2 } }));

// the left side wins on conflict, at any depth
expectType<{ a: { b: number } }>(mergeDeepLeft({ a: { b: 1 } }, { a: { b: 'x' } }));
