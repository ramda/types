import { expectType } from 'tsd';

import { mergeDeepRight } from '../es';

// nested objects are merged, not replaced wholesale as mergeRight would
expectType<{ a: { b: number; c: number } }>(mergeDeepRight({ a: { b: 1 } }, { a: { c: 2 } }));

// the right side wins on conflict, at any depth
expectType<{ a: { b: string } }>(mergeDeepRight({ a: { b: 1 } }, { a: { b: 'x' } }));

// built-ins are values to be replaced, not objects to recurse into
expectType<{ a: { x: number } }>(mergeDeepRight({ a: new Date() }, { a: { x: 1 } }));
