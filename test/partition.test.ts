import { expectType } from 'tsd';
import { partition } from '../types/partition';
import { pipe } from '../types/pipe';
import { test } from '../types/test';
import { where } from '../types/where';

// partition(fn, list)
// fn: (v) => v is T
expectType<[true[], false[]]>(partition((v): v is true => v, [true, false]));
// fn: (v) => bool
expectType<[boolean[], boolean[]]>(partition((v) => v, [true, false]));

// partition(fn)(list)
// fn: (v) => v is T
expectType<[true[], false[]]>(partition((v): v is true => !!v)([true, false]));
// fn: (v) => bool
expectType<[boolean[], boolean[]]>(partition((v) => !!v)([true, false]));
const isBool = (v: any): v is boolean => typeof v === 'boolean';
const extractBool = partition(isBool);
expectType<[boolean[], number[]]>(extractBool([1, true]));

// partition(fn, dict)
interface Foo { bar: string }
const items: Record<string, Foo> = { one: { bar: 'foo' }, two: { bar: 'baz' } };
const check = where({ bar: test(/fo/) });
expectType<[Record<string, Foo>, Record<string, Foo>]>(partition(check, items));

type Dict<T> = Record<string, T>;
const mixed: Dict<boolean | number> = { one: 1, two: true };
expectType<[Dict<boolean>, Dict<number>]>(partition(isBool, mixed));
expectType<[Dict<number>, Dict<number>]>(partition(x => x > 0, { a: 1, b: 2 }));
// @ts-expect-error Functions are not dictionaries, even when the predicate accepts any.
partition(isBool, () => true);

// Preserve array inference when the next step of a pipe expects an array.
const isText = (v: number | string): v is string => typeof v === 'string';
const words = pipe(partition(isText), ([yes]) => yes.join(','));
expectType<string>(words([1, 'a']));
