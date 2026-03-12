import isString from '~/utils/isString';
import IsInRangeOptions from '~/interfaces/IsInRangeOptions';

/**
 * Check the range of numbers.
 * @param {string} value Value to be validated.
 * @param {string|number} options.min Minimum value of the range. Required.
 * @param {string|number} options.max Maximum value of the range. Required.
 * @return {boolean} Pass is true, fail is false.
 * @example
 * ```js
 * import {validators} from 'metronic-extension';
 * 
 * validators.isInRange(2, {min: 1, max: 3});
 * ```
 */
export default (value: string|number, options: IsInRangeOptions): boolean => {
  if (isString(value)) {
    value = parseInt(value as string, 10);
    if (!Number.isInteger(value))
      return false;
  }

  return (value as number) >= parseInt(options.min as string, 10)
    && (value as number) <= parseInt(options.max as string, 10);
}