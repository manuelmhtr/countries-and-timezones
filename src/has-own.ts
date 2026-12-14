const {hasOwnProperty} = Object.prototype;

/**
 * Checks that `key` is an own property of `object`, so inherited names such
 * as "constructor" or "toString" are not mistaken for data.
 */
export default function hasOwn(object: object, key: string): boolean {
  return hasOwnProperty.call(object, key);
}
