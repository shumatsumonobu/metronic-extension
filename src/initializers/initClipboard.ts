import isString from '~/utils/isString';

/**
 * Initialize clipboard.
 * @param {string|HTMLElement} context A button element with a "data-clipboard-target" attribute that initiates a clipboard copy, or a context element or selector with such an element.
 * @param {number} delay Time (in milliseconds) to switch from the copy complete icon to the pre-copy icon. Default is 3000.
 * @example
 * HTML:
 * ```html
 * <!--begin::Input group-->
 * <div class="input-group">
 *   <!--begin::Input-->
 *   <input id="target" type="text" class="form-control" placeholder="name@example.com" value="name@example.com">
 *   <!--end::Input-->
 *   <!--begin::Button-->
 *   <button id="button" class="btn btn-icon btn-light" data-clipboard-target="#target">
 *     <i class="ki-duotone ki-copy fs-2"></i>
 *   </button>
 *   <!--end::Button-->
 * </div>
 * <!--end::Input group-->
 * ```
 *
 * JS:
 * ```js
 * import {initializers} from 'metronic-extension';
 *
 * // Initialize clipboard.
 * initializers.initClipboard(document.getElementById('button'));
 * ```
 */
export default (context: string|HTMLElement, delay: number = 3000): void => {
  if (isString(context))
    context = document.querySelector(context as string) as HTMLElement;
  else if (!(context instanceof HTMLElement))
    throw new TypeError('context parameter should be a CSS selector string or HTMLElement');

  const buttons = context.hasAttribute('data-clipboard-target') ? [context] : (context as HTMLElement).querySelectorAll('[data-clipboard-target]');

  for (let button of buttons) {
    const clipboard = new window.ClipboardJS(button);
    clipboard.on('success', (event: any) => {
      const button = event.trigger as HTMLElement;
      if (!button.dataset.clipboardTarget)
        throw new Error('Target element selector should be set to the "data-clipboard-target" attribute of the button element');

      const target = ((context as HTMLElement).hasAttribute('data-clipboard-target') ? document.body : context as HTMLElement).querySelector(button.dataset.clipboardTarget)!;
      if (!target)
        throw new Error(`Cannot find element matching the "${button.dataset.clipboardTarget}" selector set in the "data-clipboard-target" attribute`);

      const copyIcon =
        button.querySelector('.ki-copy')! ||  // Metronic > 8.1.7
        button.querySelector('.svg-icon')!;   // Metronic <= 8.1.7
      const isLatestVersion = copyIcon.classList.contains('ki-copy');

      // If the check icon is already visible, the copy animation is still in progress.
      let checkIcon = isLatestVersion ? button.querySelector('.ki-check')! : button.querySelector('.bi-check')!;
      if (checkIcon)
        return;

      checkIcon = document.createElement('i');
      if (isLatestVersion) {
        checkIcon.classList.add('ki-solid');
        checkIcon.classList.add('ki-check');
        checkIcon.classList.add('fs-2');
      } else {
        checkIcon.classList.add('bi');
        checkIcon.classList.add('bi-check');
        checkIcon.classList.add('fs-2x');
      }

      button.appendChild(checkIcon);
      target.classList.add('text-success');
      copyIcon.classList.add('d-none');

      // Revert to copy icon after the specified delay.
      setTimeout(()  => {
        copyIcon.classList.remove('d-none');
        button.removeChild(checkIcon);
        target.classList.remove('text-success');
      }, delay);
    });
  }
}