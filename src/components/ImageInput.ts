import hbs from 'handlebars-extd';
import {merge} from 'deep-fusion';
import compare from 'compare-img';
import isString from '~/utils/isString';
import fetchDataURL from '~/utils/fetchDataURL';
import dataURL2Ext from '~/utils/dataURL2Ext';
import isDataURI from '~/validators/isDataURI';
import initTooltip from '~/initializers/initTooltip';
import ImageInputOptions from '~/interfaces/ImageInputOptions';

/**
 * Image input field component.
 * @example
 * HTML:
 * ```html
 * <!--begin::ImageInput-->
 * <div id="myImageInput"></div>
 * <!--end::ImageInput-->
 * <!--begin::Image data URL-->
 * <input id="myImageDataURL" type="hidden">
 * <!--end::Image data URL-->
 * ```
 * 
 * JS:
 * ```js
 * import {components} from 'metronic-extension';
 * 
 * // Initialize ImageInput.
 * const imageInput =  new components.ImageInput(document.getElementById('myImageInput'), {
 *   default: '/img/avatar1.svg',
 *   current: '/img/avatar2.png',
 *   width: 125,
 *   height: 125,
 *   hiddenEl: document.getElementById('myImageDataURL'),
 *   language: {
 *     change: 'Change this image',
 *     remove: 'Delete this image',
 *     cancel: 'Cancel changes to this image'
 *   }
 * });
 * 
 * // Set callbacks for image changes.
 * imageInput.onChange(dataURL => {});
 * ```
 */
export default class ImageInput {
  /** 
   * KTImageInput instance.
   * @type {KTImageInput}
   */
  #imageInput: typeof window.KTImageInput;

  /** 
   * Callback function called when image is changed. The callback function receives the Data URL of the selected image.
   * @type {(dataURL: string|null) => void}
   */
  #changeHandler: (dataURL: string|null) => void = (dataURL: string|null) => {};

  /** 
   * Data URL of the selected image.
   * @type {string|null}
   */
  #dataURL: string|null = null;

  /** 
   * A hidden element that stores the Data URL of the selected image.
   * @type {HTMLInputElement|null}
   */
  #hidden: HTMLInputElement|null = null;

  /**
   * Create a new instance of the ImageInput class.
   * @param {string|HTMLDivElement} element CSS selector string or HTMLDivElement.
   * @param {string} options.default? The path or Data URL of the image to display by default if no image is selected; default is none (undefined).
   * @param {string} options.current? Path or Data URL of the current image, default is none (undefined).
   * @param {HTMLInputElement} options.hiddenEl? A hidden element that sets the Data URL for the currently selected image. Default is none (undefined).
   * @param {number} options.width? Width of the image preview area in pixels. Default is 125.
   * @param {number} options.height? Height of the image preview area in pixels. Default is 125.
   * @param {boolean} options.readonly? If true, read-only. Default is false (editable).
   * @param {boolean} options.cancelable? If true, the Cancel Change (Undo) button is displayed. Default is false (cancel button is hidden).
   * @param {string} options.accept? A comma-separated list of MIME types or file extensions (e.g., "image/*,application/pdf,.psd") for files that are allowed to be uploaded. Default is ".png,.jpg,.jpeg,.svg".
   * @param {string} options.language.change? Tooltip for the change button. Default is "Change".
   * @param {string} options.language.remove? Delete button tooltip. Default is "Delete".
   * @param {string} options.language.cancel? Tooltip for the Cancel Change button. Default is "Cancel and undo changes".
   */
  public constructor(element: string|HTMLDivElement, options: ImageInputOptions) {
    if (isString(element))
      element = document.querySelector(element as string) as HTMLDivElement;
    else if (!(element instanceof HTMLDivElement))
      throw new TypeError('element parameter should be a CSS selector string or HTMLDivElement');

    options = merge({
      default: element.dataset.imageInputDefault,
      current: element.dataset.imageInputCurrent,
      name: undefined,
      hiddenEl: undefined,
      width: 125,
      height: 125,
      readonly: false,
      cancelable: false,
      accept: '.png,.jpg,.jpeg,.svg',
      language: {
        change: 'Change',
        remove: 'Delete',
        cancel: 'Cancel and undo changes'
      }
    }, options);

    if (options.hiddenEl)
      this.#hidden = options.hiddenEl;

    (async () => {
      // Convert URL images to DataURLs by fetching remotely.
      let defaultImage;
      if (options.default)
        defaultImage = isDataURI(options.default, 'image/*') ? options.default : await fetchDataURL(options.default);
      if (options.current)
        this.#dataURL = isDataURI(options.current, 'image/*') ? options.current : await fetchDataURL(options.current);

      // Hide cancel button initially when current and default images are identical.
      if (options.current && options.default && await compare(options.current, options.default))
        options.current = undefined;

      // Prioritize current image; fall back to default.
      if (defaultImage || this.#dataURL) {
        if (this.#hidden)
          this.#hidden.value = this.#dataURL || defaultImage as string;
        if (!this.#dataURL)
          this.#dataURL = defaultImage as string;
      }

      this.#imageInput = this.#render(element as HTMLDivElement, options);
      this.#initEventListeners(options, defaultImage);
      this.#initObserver();
    })();
  }

  /**
   * Sets the callback function that will be called when an image is modified. The callback function receives the Data URL of the image.
   * @param {(dataURL: string|null) => void} handler Callback function.
   * @return {ImageInput}
   * @example
   * ```js
   * // Set callbacks for image changes.
   * imageInput.onChange(dataURL => {
   *   alert('Changed image');
   * });
   * ```
   */
  public onChange(handler: (dataURL: string|null) => void): ImageInput {
    this.#changeHandler = handler;
    return this;
  }

  /**
   * Downloading the image under selection.
   */
  public download(): void {
    if (!this.#dataURL)
      return;
    let link = document.createElement('a') as HTMLAnchorElement;
    const extension = dataURL2Ext(this.#dataURL);
    link.download = `image.${extension}`;
    link.href = this.#dataURL as string;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    (link as any) = null;
  }

  /**
   * Get input element.
   * @return {HTMLInputElement} Input Element.
   */
  public getInputElement(): HTMLInputElement {
    return this.#imageInput.getInputElement();
  }

  /**
   * Get Data URL of selected image.
   * @return {string|null} Data URL.
   */
  public getImage(): string|null {
    return this.#dataURL;
  }

  /**
   * Get the hidden element that contains the Data URL of the selected image.
   * @return {HTMLInputElement|null} Hidden Element.
   */
  public getHiddenElement(): HTMLInputElement|null {
    return this.#hidden;
  }

  /**
   * Rendering ImageInput UI.
   * @param {HTMLDivElement} element Element to draw the image input element.
   * @param {ImageInputOptions} options Image input options.
   */
  #render(element: HTMLDivElement, options: ImageInputOptions) {
    element.classList.add(
      'image-input',
      'image-input-outline',
      options.current ? 'image-input-changed' : 'image-input-empty',
      'bg-light',
      // 'bg-dark'
    );
    element.style.width = 'fit-content';

    if (options.default)
      element.style.backgroundImage = `url(${options.default})`;
    element.setAttribute('data-kt-image-input', 'false');

    element.insertAdjacentHTML('afterbegin', hbs.compile(
      `<!--begin::Preview-->
      <div
        {{#unless options.readonly}}
          data-bs-toggle="tooltip"
          data-bs-dismiss="click"
          title="{{options.language.change}}"
        {{/unless}}
        class="image-input-wrapper bgi-position-center {{#unless options.readonly}}cursor-pointer{{/unless}}"
        style="background-size: contain; {{#if (notEmpty options.current)}}background-image: url({{options.current}});{{/if}} width: {{options.width}}px; height: {{options.height}}px;">
      </div>
      <!--end::Preview-->
      <!--begin::Edit-->
      <label
        class="btn btn-icon btn-circle btn-color-muted btn-active-color-primary w-25px h-25px bg-body shadow {{ifx options.readonly 'd-none'}}"
        data-kt-image-input-action="change"
        data-bs-toggle="tooltip"
        data-bs-dismiss="click"
        title="{{options.language.change}}">
        <i class="bi bi-pencil-fill fs-6"></i>
        <input type="file" name="avatar" accept="{{options.accept}}">
        <input type="hidden" name="avatar_remove">
      </label>
      <!--end::Edit-->
      {{#if options.cancelable}}
        <!--begin::Cancel-->
        <span
          class="btn btn-icon btn-circle btn-color-muted btn-active-color-primary w-25px h-25px bg-body shadow {{ifx options.readonly 'd-none'}}"
          data-kt-image-input-action="cancel"
          data-bs-toggle="tooltip"
          data-bs-dismiss="click"
          title="{{options.language.cancel}}">
          <i class="bi bi-x fs-3"></i>
        </span>
        <!--end::Cancel-->
      {{/if}}
      <!--begin::Remove-->
      <span
        class="btn btn-icon btn-circle btn-color-muted btn-active-color-primary w-25px h-25px bg-body shadow {{ifx options.readonly 'd-none'}}"
        data-kt-image-input-action="remove"
        data-bs-toggle="tooltip"
        data-bs-dismiss="click"
        title="{{options.language.remove}}">
        <i class="bi bi-x fs-3"></i>
      </span>
      <!--end::Remove-->`)({options}));

    initTooltip(element);
    const imageInput = new window.KTImageInput(element);

    // Show delete button when cancel is disabled but an image exists.
    if (options.current && !options.cancelable)
      imageInput.removeElement.style.display = 'flex';

    // Remove auto-added name attributes to prevent unintended form submission data.
    imageInput.inputElement.removeAttribute('name');
    imageInput.hiddenElement.removeAttribute('name');

    if (options.name)
      imageInput.inputElement.setAttribute('name', options.name);
    return imageInput;
  }

  /**
   * Initialize image input events.
   * @param {ImageInputOptions} options Image input options.
   * @param {string|undefined} defaultImage Data URL of the default image to be displayed when no image is selected.
   */
  #initEventListeners(options: ImageInputOptions, defaultImage: string|undefined): void {
    this.#imageInput.on('kt.imageinput.changed', async (input: typeof window.KTImageInput) => {
      if (!options.cancelable)
        input.removeElement.style.display = 'flex';
    });

    this.#imageInput.on('kt.imageinput.removed', async (input: typeof window.KTImageInput) => {
      if (defaultImage) {
        if (this.#hidden)
          this.#hidden.value = defaultImage as string;
        this.#dataURL = defaultImage as string;
      } else {
        if (this.#hidden)
          this.#hidden.value = '';
        this.#dataURL = null;
      }

      if (!options.cancelable)
        input.removeElement.style.display = 'none';

      this.#changeHandler(this.#dataURL);
    });

    // Allow clicking the preview area to open the file selection dialog.
    if (!options.readonly)
      this.#imageInput.wrapperElement.addEventListener('click', () => {
        const editButton = this.#imageInput.getElement().querySelector('[data-kt-image-input-action="change"]');
        editButton.click();
      }, {passive: true});
  }

  /**
   * Initialize Observer.
   */
  #initObserver() {
    // Watch for style changes on the wrapper to detect image updates via KTImageInput.
    const observer = new MutationObserver(async mutationsList => {
      for (let mutation of mutationsList) {
        if (mutation.type !== 'attributes' || mutation.attributeName !== 'style')
          continue;

        const matches = this.#imageInput.wrapperElement.style.backgroundImage.match(/(?:\(['"]?)(.*?)(?:['"]?\))/);
        if (!matches)
          continue;

        this.#dataURL = isDataURI(matches[1], 'image/*') ? matches[1] : await fetchDataURL(matches[1]);
        if (this.#hidden)
          this.#hidden.value = this.#dataURL as string;
        this.#changeHandler(this.#dataURL);
      }
    });
    observer.observe(this.#imageInput.wrapperElement, {attributes: true, childList: false, characterData: true, attributeFilter: ['style']});
  }
}