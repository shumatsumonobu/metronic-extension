import typeOf from '~/utils/typeOf';

/**
 * Check if it is a function.
 * @param {any} payload The value to test.
 * @return {boolean} True for function, false otherwise.
 * @example
 * ```js
 * import {utils} from 'metronic-extension';
 * 
 * utils.isFn(function func() {});// -> true
 * utils.isFn(async function func() {});// -> false
 * utils.isFn(true);// -> false
 * utils.isFn(false);// -> false
 * utils.isFn(null);// -> false
 * utils.isFn(undefined);// -> false
 * utils.isFn({});// -> false
 * utils.isFn([]);// -> false
 * utils.isFn(/a/g);// -> false
 * utils.isFn('string');// -> false
 * utils.isFn(42);// -> false
 * utils.isFn(new Date());// -> false
 * ```
 */
export default (payload: any): boolean => {
  return typeOf(payload) === 'Function';
}