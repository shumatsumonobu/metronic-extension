import isString from '~/utils/isString';

/**
 * Initializes the toggle for button group elements that have the dynamically added [data-kt-buttons="true"] attribute.
 * @param {string|HTMLElement} element CSS selector string or HTMLElement.
 * @example
 * HTML:
 * ```html
 * <!--begin::Row-->
 * <div class="row g-9" data-kt-buttons="true" data-kt-buttons-target="[data-kt-button='true']">
 *   <!--begin::Col-->
 *   <div class="col">
 *     <!--begin::Option-->
 *     <label class="btn btn-outline btn-outline-dashed btn-active-light-primary active d-flex text-start p-6" data-kt-button="true">
 *       <!--begin::Radio-->
 *       <span class="form-check form-check-custom form-check-solid form-check-sm align-items-start mt-1">
 *         <input class="form-check-input" type="radio" name="type" value="1" checked="checked">
 *       </span>
 *       <!--end::Radio-->
 *       <!--begin::Info-->
 *       <span class="ms-5">
 *         <span class="fs-4 fw-bold text-gray-800 mb-2 d-block">Personal Deal</span>
 *         <span class="fw-semibold fs-7 text-gray-600">If you need more info, please check it out</span>
 *       </span>
 *       <!--end::Info-->
 *     </label>
 *     <!--end::Option-->
 *   </div>
 *   <!--end::Col-->
 *   <!--begin::Col-->
 *   <div class="col">
 *     <!--begin::Option-->
 *     <label class="btn btn-outline btn-outline-dashed btn-active-light-primary d-flex text-start p-6" data-kt-button="true">
 *       <!--begin::Radio-->
 *       <span class="form-check form-check-custom form-check-solid form-check-sm align-items-start mt-1">
 *         <input class="form-check-input" type="radio" name="type" value="2">
 *       </span>
 *       <!--end::Radio-->
 *       <!--begin::Info-->
 *       <span class="ms-5">
 *         <span class="fs-4 fw-bold text-gray-800 mb-2 d-block">Corporate Deal</span>
 *         <span class="fw-semibold fs-7 text-gray-600">Create corporate account to manage users</span>
 *       </span>
 *       <!--end::Info-->
 *     </label>
 *     <!--end::Option-->
 *   </div>
 *   <!--end::Col-->
 * </div>
 * <!--end::Row-->
 * ```
 * 
 * JS:
 * ```js
 * import {initializers} from 'metronic-extension';
 *
 * // Initializes the toggle for button group elements that have the dynamically added [data-kt-buttons="true"] attribute.
 * initializers.initBtnToggle(document.body);
 * ```
 */
export default (element: string|HTMLElement): void => {
  if (isString(element))
    element = document.querySelector(element as string) as HTMLElement;
  else if (!(element instanceof HTMLElement))
    throw new TypeError('element parameter should be a CSS selector string or HTMLElement');

  const groups: HTMLElement[] = [].slice.call(element.querySelectorAll('[data-kt-buttons="true"]'));
  for (let group of groups) {
    if (group.getAttribute('data-kt-initialized') === '1')
      return;

    const buttonSelector: string = group.hasAttribute('data-kt-buttons-target')
      ? group.getAttribute('data-kt-buttons-target') as string
      : '.btn';
    const buttons: HTMLElement[] = [].slice.call(group.querySelectorAll(buttonSelector));

    group.addEventListener('click', (event: Event) => {
      const target = (event.target as HTMLElement).closest(buttonSelector) as HTMLElement|null;
      if (!target)
        return;
      for (let button of buttons)
        button.classList.remove('active');
      target.classList.add('active');
    });

    group.setAttribute('data-kt-initialized', '1');
  }
}