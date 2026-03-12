import bootstrap from '~/utils/bootstrap';
import isString from '~/utils/isString';

/**
 * Initialize tooltips for dynamically added elements using <a href="https://getbootstrap.com/docs/5.2/components/tooltips/" target="_blank">Bootstrap Tooltips</a>.
 * @param {string|HTMLElement} element HTMLElement selector or element.
 * @param {string} tooltipSelector? Selector for the element that initializes the tooltip. Default is '[data-bs-toggle="tooltip"]'.
 * @return {bootstrap.Tooltip[]} List of bootstrap.Tooltip instances created when the element's tooltip is initialized.
 */
export default (element: string|HTMLElement, tooltipSelector: string = '[data-bs-toggle="tooltip"]'): bootstrap.Tooltip[] => {
  if (isString(element))
    element = document.querySelector(element as string) as HTMLElement;
  else if (!(element instanceof HTMLElement))
    throw new TypeError('element parameter should be a CSS selector string or HTMLElement');

  const tooltipInstances = [];
  for (let tooltipTrigger of element.querySelectorAll(tooltipSelector)) {
    tooltipInstances.push(new bootstrap.Tooltip(tooltipTrigger, {trigger: 'hover'}));

    // Remove data-bs-toggle to prevent Metronic theme from creating a duplicate instance.
    tooltipTrigger.removeAttribute('data-bs-toggle');
  }
  return tooltipInstances;
}