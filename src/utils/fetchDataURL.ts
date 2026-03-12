import isString from '~/utils/isString';

/**
 * Fetch a resource and return it as a Data URL.
 * SVG resources are encoded as `data:image/svg+xml;utf8,...`, other resources use base64 encoding via FileReader.
 * @param {string|URL} url URL string or URL object.
 * @return {Promise<string>} Data URL string.
 * @example
 * ```js
 * import {utils} from 'metronic-extension';
 *
 * await utils.fetchDataURL('/img/sample.png');// -> data:image/png;base64,iVBORw0K...
 * await utils.fetchDataURL('/img/sample.svg');// -> data:image/svg+xml;utf8,%3Csvg...
 * ```
 */
export default async (url: string|URL): Promise<string> => {
  const res = await fetch(url);
  const href = isString(url) ? url as string : (url as URL).href;
  if (!res.ok)
    throw new Error(`Fetch error (Status: ${res.status||0}, URL: ${href})`);
  if (!/\.svg(\?.*)?$/i.test(href)) {
    // Non-SVG: generate Data URL via FileReader.
    return new Promise<string>(async (resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(await res.blob());
    });
  } else {
    // SVG: encode as UTF-8 Data URL.
    const b64 = encodeURIComponent(await res.text());
    return `data:image/svg+xml;utf8,${b64}`;
  }
}