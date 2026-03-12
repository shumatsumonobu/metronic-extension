import {merge} from 'deep-fusion';
import isString from '~/utils/isString';
import DateRangePickerOptions from '~/interfaces/DateRangePickerOptions';

/**
 * Initialize date range picker.
 * @param {string|HTMLInputElement} element CSS selector string or HTMLInputElement.
 * @param {string} options.minDate? The earliest date a user may select. Default is none (undefined).
 * @param {string} options.maxDate? The latest date a user may select. Default is none (undefined).
 * @param {number} options.maxDays? Maximum number of days that can be selected. Default is indefinite (undefined).
 * @param {string} options.locale? Language Code (ja, en, etc.). Default is none (undefined).
 * @param {string} options.format? Date Format. Default is 'YYYY/M/D'.
 * @param {string} options.language.applyLabel? Apply button text. Default is 'Apply'.
 * @param {string} options.language.cancelLabel? Cancel button text. Default is 'Cancel'.
 * @param {boolean} options.autoUpdateInput? Indicates whether the date range picker should automatically update the value of the <input> element it's attached to at initialization and when the selected dates change. Default is true.
 * @return {daterangepicker} daterangepicker instance.
 * @example
 * HTML:
 * ```html
 * <!--begin::Input group-->
 * <div>
 *   <!--begin::Label-->
 *   <label class="form-label">Basic example</label>
 *   <!--end::Label-->
 *   <!--begin::Input-->
 *   <input id="dateRangePicker" class="form-control form-control-solid" placeholder="Pick date range">
 *   <!--end::Input-->
 * </div>
 * <!--end::Input group-->
 * ```
 * 
 * JS:
 * ```js
 * import {initializers} from 'metronic-extension';
 *
 * // Initialize date range picker.
 * const dateRangePicker = initializers.initDateRangePicker(document.getElementById('dateRangePicker'), {
 *   minDate: moment().format('YYYY/M/D'),
 *   maxDate: moment().endOf('month').format('YYYY/M/D'),
 *   maxDays: 7,
 *   locale: 'en',
 *   format: 'YYYY/M/D',
 *   language: {
 *     applyLabel: 'OK',
 *     cancelLabel: 'Cancel',
 *   }
 * });
 * ```
 */
export default (element: string|HTMLInputElement, options?: DateRangePickerOptions): daterangepicker => {
  let htmlElement: HTMLInputElement;
  if (isString(element))
    htmlElement = document.querySelector(element as string) as HTMLInputElement;
  else if (element instanceof HTMLInputElement)
    htmlElement = element;
  else
    throw new TypeError('element parameter should be a CSS selector string or HTMLInputElement');
  const $element = $(htmlElement);

  options = merge({
    minDate: undefined,
    maxDate: undefined,
    maxDays: undefined,
    locale: undefined,
    format: 'YYYY/M/D',
    language: {
      applyLabel: 'Apply',
      cancelLabel: 'Cancel',
    },
    autoUpdateInput: true,
  }, options);

  const moment = window.moment;
  if (options!.locale)
    moment.locale(options?.locale);

  return $element
    .on('apply.daterangepicker', (event: Event, picker: daterangepicker.DateRangePicker) => {
      if (!picker)
        return;
      if (!options!.autoUpdateInput) {
        const format = picker.locale.format;
        picker.element.val(`${picker.startDate.format(format)} - ${picker.endDate.format(format)}`);
      }
    })
    .on('cancel.daterangepicker', (event: Event, picker: daterangepicker.DateRangePicker) => {
      picker.element.val('').trigger('apply.daterangepicker');
    })
    .daterangepicker({
      autoUpdateInput: options!.autoUpdateInput,
      minDate: options!.minDate,
      maxDate: options!.maxDate,
      maxSpan: options!.maxDays ? {days: options!.maxDays} : undefined,
      locale: {
        format: options!.format,
        daysOfWeek: moment.weekdaysMin(),
        monthNames: moment.monthsShort(),
        applyLabel: options!.language!.applyLabel,
        cancelLabel: options!.language!.cancelLabel
      },
      showDropdowns: false,
      timePicker: false,
    })
    .data('daterangepicker') as daterangepicker;
}