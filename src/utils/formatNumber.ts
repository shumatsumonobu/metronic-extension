import isString from '~/utils/isString';

/**
 * Format a number with locale-aware comma separation.
 * @param {string|number} num Numeric value or numeric string.
 * @return {string} Formatted number string.
 * @example
 * ```js
 * import {utils} from 'metronic-extension';
 *
 * utils.formatNumber(1234);// -> '1,234'
 * utils.formatNumber(1234.5);// -> '1,234.5'
 * utils.formatNumber(0);// -> '0'
 * utils.formatNumber(.0);// -> '0'
 * utils.formatNumber(-1234);// -> '-1,234'
 * utils.formatNumber(-1234.5);// -> '-1,234.5'
 * utils.formatNumber('1234');// -> '1,234'
 * utils.formatNumber('1234.5');// -> '1,234.5'
 * utils.formatNumber('0');// -> '0'
 * utils.formatNumber('.0');// -> '0'
 * utils.formatNumber('-1234');// -> '-1,234'
 * utils.formatNumber('-1234.5');// -> '-1,234.5'
 * ```
 */
export default (num: string|number): string => {
  if (num == null)
    num = 0;
  else if (isString(num))
    num = parseFloat(num as string);
  return num.toLocaleString();
}