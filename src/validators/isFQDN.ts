import validator from 'validator';
import {merge} from 'deep-fusion';
import IsFQDNOptions from '~/interfaces/IsFQDNOptions';

/**
 * Check if the domain name is fully qualified (e.g. domain.com).
 * @param {string} value Value to be validated.
 * @param {boolean} options.requireFQDNTld? If true, the TLD is required. Default is true.
 * @param {boolean} options.allowFQDNWildcard? If true, the validator will allow domain starting with `*.` (e.g. `*.example.com` or `*.shop.example.com`). Default is false.
 * @return {boolean} Pass is true, fail is false.
 * @example
 * ```js
 * import {validators} from 'metronic-extension';
 * 
 * validators.isFQDN('domain.com');
 * validators.isFQDN('localhost', {requireFQDNTld: false});
 * validators.isFQDN('*.example.com', {allowFQDNWildcard: true});
 * ```
 */
export default (value: string, options?: IsFQDNOptions): boolean => {
  options = merge({
    requireFQDNTld: true,
    allowFQDNWildcard: false,
  }, options);

  return validator.isFQDN(value, {
    require_tld: options?.requireFQDNTld,
    allow_underscores: false,
    allow_trailing_dot: false,
    allow_numeric_tld: false,
    allow_wildcard: options?.allowFQDNWildcard,
  });
}