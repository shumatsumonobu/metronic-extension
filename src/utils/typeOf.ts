/**
 * Get type name.
 * @param {any} payload The value to test.
 * @return {string} Type Name.
 * @example
 * ```js
 * import {utils} from 'metronic-extension';
 * 
 * utils.typeOf(3);// -> Number
 * utils.typeOf(3.4);// -> Number
 * utils.typeOf(NaN);// -> Number
 * utils.typeOf('ram');// -> String
 * utils.typeOf(new String('ram'));// -> String
 * utils.typeOf(new Date());// -> Date
 * utils.typeOf(true);// -> Boolean
 * utils.typeOf(false);// -> Boolean
 * utils.typeOf(new Boolean(true));// -> Boolean
 * utils.typeOf({});// -> Object
 * utils.typeOf(Object.create(null));// -> Object
 * utils.typeOf({name: 'Narendra'});// -> Object
 * utils.typeOf(new class Person{});// -> Object
 * utils.typeOf([]);// -> Array
 * utils.typeOf(new Array(3, 4));// -> Array
 * utils.typeOf([3, 4]);// -> Array
 * utils.typeOf(parseFloat);// -> Function
 * utils.typeOf(function(){});// -> Function
 * utils.typeOf(Symbol('foo'));// -> Symbol
 * utils.typeOf(null);// -> Null
 * utils.typeOf(undefined);// -> Undefined
 * ```
 */
export default (payload: any): string => {
  return Object.prototype.toString.call(payload).slice(8, -1);
}