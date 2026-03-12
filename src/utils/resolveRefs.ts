import isString from '~/utils/isString';

/**
 * Search results for HTML elements.
 */
type Reference = {[key: string]: any};

/**
 * Assign an HTML element to the reference object based on the dot-separated key.
 */
function assignElement(reference: Reference, key: string, node: HTMLElement): void {
  const keys: string[] = key.split('.');
  while (key = <string>keys.shift()) {
    if (!keys.length) {
      if (key in reference) {
        // If the key already exists, convert to array or push to existing array.
        if (Array.isArray(reference[key]))
          reference[key].push(node);
        else
          reference[key] = [reference[key], node];
      } else {
        reference[key] = node;
      }
    } else {
      if (!(key in reference))
        reference[key] = {};
      reference = reference[key];
    }
  }
}

/**
 * Searches for HTML elements with the data-me-ref attribute.
 * Returns an object whose key is the data-me-ref attribute value and whose value is the HTML element.
 * @param {string|HTMLElement} rootElement Selector or element of the search source context. Default is 'body'.
 * @return {Reference} The key is the data-me-ref attribute value and the value is the HTML element (or array of HTML elements if multiple elements share the same ref).
 */
export default (rootElement: string|HTMLElement = 'body'): Reference => {
  // Check parameters.
  if (isString(rootElement)) {
    const el = document.querySelector(rootElement as string) as HTMLElement | null;
    if (!el)
      throw new TypeError(`rootElement "${rootElement}" not found`);
    rootElement = el;
  } else if (!(rootElement instanceof HTMLElement))
    throw new TypeError('rootElement parameter should be a CSS selector string or HTMLElement');

  // Searches for HTML elements.
  const reference: Reference = {};
  for (const node of rootElement.querySelectorAll<HTMLElement>('[data-me-ref]'))
    assignElement(reference, node.dataset.meRef as string, node);
  return reference;
}
