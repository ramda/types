import { Narrow } from './util/_internal';
import { _ZipObj } from './util/zipObj';

export function zipObj<K extends readonly PropertyKey[]>(keys: Narrow<K>):
<V extends {[key in keyof K]: unknown} | readonly unknown[]>(values: Narrow<V>) =>
_ZipObj<K, V>;

export function zipObj<K extends readonly PropertyKey[], V extends {[key in keyof K]: unknown} | readonly unknown[]>(keys: Narrow<K>, values: Narrow<V>):
_ZipObj<K, V>;
