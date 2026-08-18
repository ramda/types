import { expectType } from 'tsd';
import { mergeLeft } from '../es';

const foo = { foo: 'foo' };
const bar = { bar: 'bar' };
const foo2 = { foo: 2 };

expectType<{ foo: string; bar: string; }>(mergeLeft(foo, bar));
expectType<{ foo: string; }>(mergeLeft(foo, foo2));

declare const optional: { a?: number, z: 1 }, required: { a: string, y: 2 };

// an optional key on the left may or may not be there, so it unions with the right rather than
// shadowing it outright
expectType<{ a: string | number, z: 1, y: 2 }>(mergeLeft(optional, required));
