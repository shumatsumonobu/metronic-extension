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
declare const _default: (url: string | URL) => Promise<string>;
export default _default;
