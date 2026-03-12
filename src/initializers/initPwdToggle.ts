import {merge} from 'deep-fusion';
import isString from '~/utils/isString';
import PasswordToggleOptions from '~/interfaces/PasswordToggleOptions';

/**
 * Set the password display toggle process to the click event of the action button.
 * @param {HTMLElement} input Password input element.
 * @param {PasswordToggleOptions} options Password toggle options.
 */
function setToggleEvent(input: HTMLElement, options: Required<PasswordToggleOptions>) {
  if (input.hasAttribute('data-password-toggle-initialized'))
    return;

  const button = input.nextElementSibling;
  if (!(button instanceof HTMLButtonElement))
    return void console.warn('Need an action button right next to the password entry element');

  button.innerHTML = `<i class="${options.showButtonClass}"></i>`;
  button.addEventListener('click', event => {
    const button = event.currentTarget as HTMLButtonElement;
    const icon = button.querySelector('i') as HTMLElement;
    if (input.getAttribute('type')!.toLowerCase() === 'password') {
      input.setAttribute('type', 'text');
      icon.classList.remove(...options.showButtonClass.split(' '));
      icon.classList.add(...options.hideButtonClass.split(' '));
    } else {
      input.setAttribute('type', 'password');
      icon.classList.remove(...options.hideButtonClass.split(' '));
      icon.classList.add(...options.showButtonClass.split(' '));
    }
  }, {passive: true});

  input.setAttribute('data-password-toggle-initialized', 'true');
}

/**
 * Initialize password toggle.
 * @param {string|HTMLElement} element HTMLElement selector or element.
 * @param {string} options.showButtonClass? CSS class to be applied to the button that shows the password. Default is "bi bi-eye fs-2".
 * @param {string} options.hideButtonClass? CSS class to be applied to the button that hides the password. Default is "bi bi-eye-slash fs-2".
 */
export default (element: string|HTMLElement, options?: PasswordToggleOptions) => {
  if (isString(element))
    element = document.querySelector(element as string) as HTMLElement;
  else if (!(element instanceof HTMLElement))
    throw new TypeError('element parameter should be a CSS selector string or HTMLElement');

  options = merge({
    showButtonClass: 'bi bi-eye fs-2',
    hideButtonClass: 'bi bi-eye-slash fs-2'
  }, options);

  if (element instanceof HTMLInputElement && element.getAttribute('data-password-toggle')?.toLowerCase() === 'true') {
    setToggleEvent(element, options as Required<PasswordToggleOptions>);
  } else {
    for (let inputElement of (element as HTMLElement).querySelectorAll('input[data-password-toggle]')) {
      if (inputElement.getAttribute('data-password-toggle')!.toLowerCase() !== 'true')
        continue;
      setToggleEvent(inputElement as HTMLInputElement, options as Required<PasswordToggleOptions>);
    }
  }
}