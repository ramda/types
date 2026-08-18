// Type-level utilities that used to come from `ts-toolbelt`.
//
// ramda needed twelve types out of that package, but its entry point is a namespace barrel that
// drags all 241 of its files into the program of every project consuming these types. The
// implementations below replace them. They are deliberately NOT re-exported from the package's
// public surface - `_`-prefixed files under `types/util` are internal to the build.
//
// ts-toolbelt predates TypeScript 4.5, so it counted with a 202-entry lookup table of number
// literals (`Iteration`), which is what made it expensive to check and capped it at +/-100
// elements. Everything here recurses over variadic tuples instead, so there is no arithmetic and
// no upper bound.

type AnyList = readonly unknown[];

/** `A1 extends A2 ? A1 : A2` - reassures the checker that a computed type fits a constraint. */
type Cast<A1, A2> = A1 extends A2 ? A1 : A2;

/**
 * The placeholder's brand. `R.__` is the only value of this type, and `Curry` treats an argument
 * of this type as "skip this parameter, I'll supply it later".
 */
declare const placeholder: unique symbol;
export type PlaceholderBrand = typeof placeholder & {};

/**
 * All the primitive types.
 */
export type Primitive = boolean | string | number | bigint | symbol | undefined | null;

/**
 * Take the first `N` elements of list `L`, positionally: the result is always exactly `N` long,
 * padding with `undefined` past the end of `L` and repeating `L`'s rest element where it has one.
 * A non-literal `N` yields `[]`, since `Acc` starts out empty and `0 extends number`.
 */
export type TakeFirst<L extends AnyList, N extends number, Acc extends AnyList = []> =
  Acc['length'] extends N
    ? Acc
    : L extends readonly [infer H, ...infer T]
      ? TakeFirst<T, N, [...Acc, H]>
      : number extends L['length']
        ? TakeFirst<L, N, [...Acc, L[number]]>
        : L extends readonly []
          ? TakeFirst<L, N, [...Acc, undefined]>
          : L extends readonly [(infer H)?, ...infer T]
            ? TakeFirst<T, N, [...Acc, H | undefined]>
            : TakeFirst<L, N, [...Acc, undefined]>;

/**
 * Swap the first two elements of a list, leaving the rest in place. Used by `flip`.
 */
export type Swap2<L extends AnyList> = L extends readonly [infer A, infer B, ...infer R]
  ? [B, A, ...R]
  : L;

/**
 * Flatten list `L` by one level.
 */
export type UnNest<L extends AnyList> = number extends L['length']
  ? (L[number] extends infer E ? (E extends AnyList ? E[number] : E) : never)[]
  : _UnNest<L>;

type _UnNest<L extends AnyList> = L extends readonly [infer H, ...infer T]
  ? [...(H extends AnyList ? H : [H]), ..._UnNest<T>]
  : [];

/** Invariant type equality - `A` and `B` are the same type, not merely mutually assignable. */
type Equals<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;

/**
 * Flatten list `L` all the way down.
 *
 * This has to un-nest one level at a time until the result stops changing, rather than recursing
 * structurally into each element. A tuple can hold a non-tuple array (`[number[][], string]`),
 * and un-nesting that degrades the whole thing to a plain array - which then still has levels
 * left to remove. Recursing per element instead both stops early on the array and drops it.
 */
export type Flatten<L extends AnyList> = _Flatten<L, []>;

type _Flatten<L extends AnyList, Prev extends AnyList> = Equals<L, Prev> extends true
  ? L
  : _Flatten<UnNest<L>, L>;

/**
 * Build an object from a list of keys and a list of values, pairing them by position. Keys past
 * the end of the values get `undefined`, surplus values are dropped, and where a key repeats the
 * first occurrence wins.
 */
export type ZipObj<K extends readonly PropertyKey[], V extends AnyList> = _ZipObjAcc<K, V> extends infer O
  ? { [P in keyof O]: O[P] }
  : never;

type _ZipObjAcc<K extends AnyList, V extends AnyList, Acc = {}> = K extends readonly [infer KH, ...infer KT]
  ? _ZipObjAcc<
  KT,
  V extends readonly [unknown, ...infer VT] ? VT : [],
  KH extends PropertyKey
    ? KH extends keyof Acc
      ? Acc
      : Acc & Record<KH, V extends readonly [infer VH, ...unknown[]] ? VH : undefined>
    : Acc
  >
  : Acc;

// ---------------------------------------------------------------------------------------------
// Curry
// ---------------------------------------------------------------------------------------------

type RemoveNullish<A> = A extends null | undefined ? never : A;

/**
 * Every parameter becomes optional and may be filled with the placeholder instead.
 */
type Gaps<L extends AnyList> = Cast<
{ [K in keyof L]?: L[K] | PlaceholderBrand } extends infer G ? { [K in keyof G]: RemoveNullish<G[K]> } & {} : never,
AnyList
>;

/**
 * The parameters still outstanding after `P` has been applied to a function taking `L`: a
 * placeholder in `P` keeps the parameter under it, anything else consumes it, and parameters
 * past the end of `P` are all still outstanding.
 */
type GapsOf<P extends AnyList, L extends AnyList> = P extends readonly [infer PH, ...infer PT]
  ? L extends readonly [infer LH, ...infer LT]
    ? PH extends PlaceholderBrand
      ? [LH, ...GapsOf<PT, LT>]
      : GapsOf<PT, LT>
    : []
  : L;

/** Whether every remaining parameter is optional, ie. the call can be made now. */
type NoneRequired<L extends AnyList> = L extends readonly [unknown, ...unknown[]] ? false : true;

/**
 * A curried function: it accepts any prefix of its parameters, with `R.__` standing in for any
 * parameter to be supplied later, and returns either the result or a curried function taking
 * whatever is left.
 */
export type Curry<F extends (...args: any) => any> = <
  P extends Gaps<Parameters<F>>,
  G extends AnyList = GapsOf<P, Parameters<F>>,
  R = ReturnType<F>
>(
  ...p: Gaps<Parameters<F>> | P
) => NoneRequired<G> extends true ? R : Curry<(...p: G) => R>;

// ---------------------------------------------------------------------------------------------
// Narrow
// ---------------------------------------------------------------------------------------------

type Narrowable = string | number | bigint | boolean;

type NarrowRaw<A> =
  | (A extends [] ? [] : never)
  | (A extends Narrowable ? A : never)
  | { [K in keyof A]: A[K] extends Function ? A[K] : NarrowRaw<A[K]> };

/**
 * `A1 extends A2 ? A1 : Catch` - like `Cast` but with a chosen fallback.
 *
 * `Narrow` must route through this rather than writing the conditional inline. Spelling it as
 * `A extends [] ? A : NarrowRaw<A>` produces an identical type but defers the conditional, and a
 * deferred conditional is not an inference site - the mapped type inside `NarrowRaw` stops being
 * visible to inference and arguments widen (`['a', 'b']` infers as `string[]`, not `['a', 'b']`).
 * Passing `NarrowRaw<A>` as an argument here keeps it visible.
 */
type Try<A1, A2, Catch = never> = A1 extends A2 ? A1 : Catch;

/**
 * Infer a literal type for `A` rather than widening it, the way a `const` assertion would.
 */
export type Narrow<A> = Try<A, [], NarrowRaw<A>>;

// ---------------------------------------------------------------------------------------------
// Assign
// ---------------------------------------------------------------------------------------------

/** Types that merging treats as opaque values rather than recursing into. */
type BuiltIn = Function | Error | Date | { readonly [Symbol.toStringTag]: string } | RegExp | Generator;

type Anyfy<O> = { [K in keyof O]: any };

/** `O[K]`, or `undefined` where `O` has no such key. */
type At<A, K extends PropertyKey> = A extends AnyList
  ? number extends A['length']
    ? K extends number | `${number}`
      ? A[never] | undefined
      : undefined
    : K extends keyof A
      ? A[K]
      : undefined
  : unknown extends A
    ? unknown
    : K extends keyof A
      ? A[K]
      : undefined;

type OptionalKeysOf<O> = { [K in keyof O]-?: {} extends Pick<O, K> ? K : never }[keyof O];
type RequiredKeysOf<O> = { [K in keyof O]-?: {} extends Pick<O, K> ? never : K }[keyof O];

type ListObjectOf<L extends AnyList> = number extends L['length']
  ? Pick<L, number>
  : Omit<L, keyof any[]>;

/** 1 when `L` has at least as many required elements as `L1`. */
type Longer<L extends AnyList, L1 extends AnyList> = L extends unknown
  ? L1 extends unknown
    ? [RequiredKeysOf<ListObjectOf<L1>>] extends [RequiredKeysOf<ListObjectOf<L>>]
      ? 1
      : 0
    : never
  : never;

/**
 * One property of a merge: the left side wins, except that an optional key on the left unions
 * with the right, and a key missing from the left falls through to it.
 */
type MergeProp<OK, O1K, OOKeys extends PropertyKey, K extends PropertyKey> = K extends OOKeys
  ? Exclude<OK, undefined> | O1K
  : [OK] extends [never]
    ? O1K
    : OK extends undefined
      ? O1K
      : OK;

type MergeFlatObject<O, O1, OOKeys extends PropertyKey = OptionalKeysOf<O>> = {
  [K in keyof (Anyfy<O> & O1)]: MergeProp<At<O, K>, At<O1, K>, OOKeys, K>;
} & {};

type MergeFlatList<L extends AnyList, L1 extends AnyList, OOKeys extends PropertyKey = OptionalKeysOf<L>> =
  number extends (L | L1)['length']
    ? MergeFlatChoice<L[number], L1[number]>[]
    : Longer<L, L1> extends 1
      ? { [K in keyof L]: MergeProp<L[K], At<L1, K>, OOKeys, K> }
      : { [K in keyof L1]: MergeProp<At<L, K>, L1[K], OOKeys, K> };

type MergeFlatChoice<O, O1> = O extends BuiltIn
  ? O
  : O1 extends BuiltIn
    ? O
    : O extends AnyList
      ? O1 extends AnyList
        ? MergeFlatList<O, O1>
        : MergeFlatObject<O, O1>
      : MergeFlatObject<O, O1>;

type MergeFlat<O extends object, O1 extends object> = O extends unknown
  ? O1 extends unknown
    ? MergeFlatChoice<O, O1>
    : never
  : never;

type MergeDeepList<L extends AnyList, L1 extends AnyList> = number extends (L | L1)['length']
  ? MergeDeepChoice<L[number], L1[number], never, any>[]
  : Longer<L, L1> extends 1
    ? { [K in keyof L]: MergeDeepChoice<L[K], At<L1, K>, OptionalKeysOf<L>, K> }
    : { [K in keyof L1]: MergeDeepChoice<At<L, K>, L1[K], OptionalKeysOf<L>, K> };

type MergeDeepObject<O, O1, OOKeys extends PropertyKey = OptionalKeysOf<O>> = {
  [K in keyof (Anyfy<O> & O1)]: MergeDeepChoice<At<O, K>, At<O1, K>, OOKeys, K>;
};

type MergeDeepChoice<OK, O1K, OOKeys extends PropertyKey, K extends PropertyKey> = [OK] extends [never]
  ? MergeProp<OK, O1K, OOKeys, K>
  : [O1K] extends [never]
    ? MergeProp<OK, O1K, OOKeys, K>
    : OK extends BuiltIn
      ? MergeProp<OK, O1K, OOKeys, K>
      : O1K extends BuiltIn
        ? MergeProp<OK, O1K, OOKeys, K>
        : OK extends AnyList
          ? O1K extends AnyList
            ? MergeDeepList<OK, O1K>
            : MergeProp<OK, O1K, OOKeys, K>
          : OK extends object
            ? O1K extends object
              ? MergeDeepObject<OK, O1K>
              : MergeProp<OK, O1K, OOKeys, K>
            : MergeProp<OK, O1K, OOKeys, K>;

type MergeDeep<O extends object, O1 extends object> = O extends unknown
  ? O1 extends unknown
    ? MergeDeepChoice<O, O1, 'x', 'y'>
    : never
  : never;

type Merge<O extends object, O1 extends object, depth extends 'flat' | 'deep'> = {
  flat: MergeFlat<O, O1>;
  deep: MergeDeep<O, O1>;
}[depth];

/**
 * Fold the objects of `Os` onto `O` from left to right, so later objects win. `depth` chooses
 * whether nested objects are replaced wholesale or merged recursively.
 */
export type Assign<O extends object, Os extends readonly object[], depth extends 'flat' | 'deep' = 'flat'> =
  O extends unknown ? (Os extends unknown ? _Assign<O, Os, depth> : never) : never;

type _Assign<O extends object, Os extends AnyList, depth extends 'flat' | 'deep'> = Os extends readonly [
  infer Head,
  ...infer Tail
]
  ? _Assign<Cast<Merge<Cast<Head, object>, O, depth>, object>, Tail, depth>
  : O;
