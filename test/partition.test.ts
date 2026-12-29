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

// partition(fn, dict) and partition(fn)(dict)
interface Foo { bar: string }
const items: Record<string, Foo> = { one: { bar: 'foo' }, two: { bar: 'baz' } };
const check = where({ bar: test(/fo/) });
expectType<[Record<string, Foo>, Record<string, Foo>]>(partition(check, items));
expectType<[Record<string, Foo>, Record<string, Foo>]>(partition(check)(items));

const mixed: Record<string, boolean | number> = { one: 1, two: true };
expectType<[Record<string, boolean>, Record<string, number>]>(partition(isBool, mixed));
expectType<[Record<string, boolean>, Record<string, number>]>(extractBool(mixed));

// Keep array inference through composition.
expectType<[boolean[], number[]]>(pipe(extractBool)([1, true]));
// @ts-expect-error Functions are not dictionaries, even when the predicate accepts any.
partition(isBool, () => true);
