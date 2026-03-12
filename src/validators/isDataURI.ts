import validator from 'validator';

/**
 * Check if the <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/Data_URLs" target="_blank">data URI format</a>.
 * @param {string} value Value to be validated.
 * @param {string} accept? Comma-separated list of allowed MIME types (e.g., "image/*,application/pdf"). Default is none (undefined).
 * @return {boolean} Pass is true, fail is false.
 * @example
 * ```js
 * import {validators} from 'metronic-extension';
 * 
 * validators.isDataURI('data:text/html,Hello%2C%20World!');
 * validators.isDataURI('data:image/jpeg;base64,/9j...');
 * validators.isDataURI('data:image/png;base64,iVB...');
 * validators.isDataURI('data:image/svg+xml;base64,PHN...');
 * validators.isDataURI('data:application/pdf;base64,JVB...');
 * ```
 */
export default (value: string, accept?: string): boolean => {
  const valid = validator.isDataURI(value);
  if (!valid || !accept)
    return valid;

  const matches = value.trim().match(/^data:([a-z]+\/[a-z0-9\-\+\._]+)(?:;..*)?,(..*)/i);
  if (!matches)
    return false;
  const mimeType = matches[1];
  const baseMimeType = mimeType.replace(/\/.*$/, '');

  // Check MIME type against the accept list.
  for (let validType of accept.split(',')) {
    validType = validType.trim();
    if (/\/\*$/.test(validType)) {
      // This is something like a image/* mime type.
      if (baseMimeType === validType.replace(/\/.*$/, ''))
        return true;
    } else {
      if (mimeType === validType)
        return true;
    }
  }
  return false;
}