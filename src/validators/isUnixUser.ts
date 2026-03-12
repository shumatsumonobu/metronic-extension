/**
 * Check if it is a unix user name.
 * @param {string} value Value to be validated.
 * @return {boolean} Pass is true, fail is false.
 * @example
 * ```js
 * import {validators} from 'metronic-extension';
 * 
 * validators.isUnixUser('root');
 * validators.isUnixUser('www-data');
 * validators.isUnixUser('user$');
 * validators.isUnixUser('user123');
 * validators.isUnixUser('_user');
 * ```
 */
export default (value: string): boolean => {
  return /^[a-z_]([a-z0-9_-]{0,31}|[a-z0-9_-]{0,30}\$)$/.test(value);
}