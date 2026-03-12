/**
 * Fetch a resource and return it as an Image element.
 * The image is loaded with `crossOrigin = 'use-credentials'` to support cross-origin requests with cookies.
 * @param {string} url URL of the image resource.
 * @return {Promise<HTMLImageElement>} Loaded image element.
 * @example
 * ```js
 * import {utils} from 'metronic-extension';
 *
 * await utils.fetchImage('/img/1.png');// -> <img crossorigin="use-credentials" src="/img/1.png">
 * ```
 */
export default async (url: string): Promise<HTMLImageElement> => {
  const image = new Image();
  image.crossOrigin = 'use-credentials';
  image.src = url;
  await new Promise(resolve => image.addEventListener('load', resolve, {once: true}));
  return image;
}