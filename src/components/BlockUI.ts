import hbs from 'handlebars-extd';
import isString from '~/utils/isString';

/**
 * BlockUI blocks elements with overlays and loading indicators.
 * @example
 * HTML:
 * ```html
 * <div data-ref="target" class="rounded border p-10 mb-10">
 *   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Inceptos imperdiet magna! Sed fusce fames tempus litora venenatis.
 *   Ac aliquet leo hendrerit taciti viverra? Nisl suscipit potenti accumsan quis ipsum purus cursus. 
 *   Suspendisse ultrices morbi in purus lectus dictum porta; Commodo penatibus nec.
 * </div>
 * <button data-on-block data-ref="blockButton" type="button" class="btn btn-primary">Block</button>
 * ```
 * 
 * JS:
 * ```js
 * import {components} from 'metronic-extension';
 * 
 * // Initialize the component and set up event listeners.
 * const target = document.querySelector('[data-ref="target"]');
 * const blockButton = document.querySelector('[data-ref="blockButton"]');
 * const blockUI = new components.BlockUI(target, 'Loading...', false);
 *
 * blockButton.addEventListener('click', () => {
 *   if (blockUI.isBlocked()) {
 *     blockUI.release();
 *     blockButton.textContent = 'Block';
 *   } else {
 *     blockUI.block();
 *     blockButton.textContent = 'Release';
 *   }
 * });
 * ```
 */
export default class BlockUI {
  /**
   * KTBlockUI instance.
   * @type {KTBlockUI}
   */
  #blockUI: typeof window.KTBlockUI;

  /**
   * Create a new instance of the BlockUI class.
   * @param {string|HTMLElement} element CSS selector string or HTMLElement.
   * @param {string} message Message displayed during blocking.
   * @param {boolean} firstBlock If true, it is blocked immediately after instance creation. Default is true.
   */
  public constructor(element: string|HTMLElement, message: string, firstBlock = true) {
    if (isString(element))
      element = document.querySelector(element as string) as HTMLElement;
    else if (!(element instanceof HTMLElement))
      throw new TypeError('element parameter should be a CSS selector string or HTMLElement');

    // Reuse existing KTBlockUI instance if one was already created for this element.
    this.#blockUI = window.KTBlockUI.getInstance(element);
    if (!this.#blockUI)
      this.#blockUI = new window.KTBlockUI(element, {
        message: hbs.compile(
          `<div class="blockui-message fw-bolder">
            <span class="spinner-border text-primary me-3"></span>
            <span>{{message}}</span>
          </div>`)({message})
      });

    if (firstBlock)
      this.block();
  }

  /**
   * Block.
   * @return {BlockUI}
   * @example
   * ```js
   * blockUI.block();
   * ```
   */
  public block(): BlockUI {
    if (!this.isBlocked())
      this.#blockUI.block();
    return this;
  }

  /**
   * Unblock.
   * @return {BlockUI}
   * @example
   * ```js
   * blockUI.release();
   * ```
   */
  public release(): BlockUI {
    if (this.isBlocked())
      this.#blockUI.release();
    return this;
  }

  /**
   * Check if it is blocking.
   * @return {boolean} True if currently blocking, false if not.
   */
  public isBlocked(): boolean {
    return this.#blockUI.isBlocked();
  }

  /**
   * Discard the loading indicator.
   */
  public destroy(): void {
    this.release();
    this.#blockUI.destroy();
  }
}