import mime from 'mime';

/**
 * Get the MIME type inferred from the extension at the end of the URL.
 * @param {string} url URL string.
 * @return {string|null} MIME type inferred from the filename in the URL.
 * @example
 * ```js
 * import {utils} from 'metronic-extension';
 * 
 * utils.url2Mime('https://example.com/sample.js');// -> application/javascript
 * utils.url2Mime('https://example.com/sample.json');// -> application/json
 * utils.url2Mime('https://example.com/sample.txt');// -> text/plain
 * utils.url2Mime('https://example.com/sample.jpg');// -> image/jpeg
 * utils.url2Mime('https://example.com/dir/sample.txt');// -> text/plain
 * ```
 */
export default (url: string): string|null => {
  if (url.indexOf('.') === -1)
    return null;
  const extension = url.split('.').pop()?.toLocaleLowerCase() as string;
  return mime.getType(extension);
}