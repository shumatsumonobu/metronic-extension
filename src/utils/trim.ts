import isString from '~/utils/isString';

/**
 * Trim whitespace (including full-width spaces) from both ends of a string.
 * @param {string|null|undefined} str String to trim.
 * @param {boolean} toLower If true, the trimmed string is converted to lowercase. Default is false.
 * @return {string|null|undefined} Trimmed string, or null/undefined if input is null/undefined.
 * @throws {TypeError} If the value is not a string, null, or undefined.
 * @example
 * ```js
 * import {utils} from 'metronic-extension';
 *
 * utils.trim('  foo bar  ');// -> 'foo bar'
 * utils.trim('\n\n\nfoo bar\n\r\n\n');// -> 'foo bar'
 * ```
 */
export default (str: string|null|undefined, toLower = false): string|null|undefined => {
  if (str == null)
    return str;
  if (!isString(str))
    throw new TypeError('Value should be a string');
  str = str.replace(/^[\s　]+|[\s　]+$/g, '');
  if (toLower)
    str = str.toLowerCase();
  return str;
}