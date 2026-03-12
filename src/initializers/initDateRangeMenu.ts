import hbs from 'handlebars-extd';
import {merge} from 'deep-fusion';
import isString from '~/utils/isString';
import DateRangeMenuOptions from '~/interfaces/DateRangeMenuOptions';

/**
 * Initialize date range menu.
 * @param {string|HTMLDivElement} element CSS selector string or HTMLDivElement.
 * @param {string} options.locale? Language Code (ja, en, etc.). Default is none (undefined).
 * @param {string} options.format? Date Format. Default is 'YYYY/M/D'.
 * @param {'today'|'last30days'} options.initialRange? Date selection range for initial display. Can be either "today" (today) or "last30days" (last 30 days). The default is 'today'.
 * @param {string} options.name? The name attribute of the hidden element that stores the date selection result. Default is none (undefined).
 * @param {string} options.language.applyLabel? Apply button text. Default is 'Apply'.
 * @param {string} options.language.cancelLabel? Cancel button text. Default is 'Cancel'.
 * @param {string} options.language.customRangeMenuLabel? Custom Range menu label text. Default is 'Custom Range'.
 * @param {string} options.language.todayMenuLabel? Today menu label text. Default is 'Today'.
 * @param {string} options.language.yesterdayMenuLabel? Yesterday menu label text. Default is 'Yesterday'.
 * @param {string} options.language.last7DaysMenuLabel? Last 7 Days menu label text. Default is 'Last 7 Days'.
 * @param {string} options.language.last30DaysMenuLabel? Last 30 Days menu label text. Default is 'Last 30 Days'.
 * @param {string} options.language.thisMonthMenuLabel? This Month menu label text. Default is 'This Month'.
 * @param {string} options.language.lastMonthMenuLabel? Last Month menu label text. Default is 'Last Month'.
 * @return {daterangepicker} daterangepicker instance.
 * @example
 * HTML:
 * ```html
 * <!--begin::Date Range Menu-->
 * <div id="dateRangeMenu" class="btn btn-sm btn-light d-flex align-items-center px-4"></div>
 * <!--end::Date Range Menu-->
 * ```
 * 
 * JS:
 * ```js
 * import {initializers} from 'metronic-extension';
 *
 * // Initialize date range menu.
 * const dateRangePicker = initializers.initDateRangeMenu(document.getElementById('dateRangeMenu'), {
 *   locale: 'en',
 *   format: 'YYYY/M/D',
 *   initialRange: 'today',
 *   name: 'date',
 *   language: {
 *     applyLabel: 'Apply',
 *     cancelLabel: 'Cancel',
 *     customRangeMenuLabel: 'Custom Range',
 *     todayMenuLabel: 'Today',
 *     yesterdayMenuLabel: 'Yesterday',
 *     last7DaysMenuLabel: 'Last 7 Days',
 *     last30DaysMenuLabel: 'Last 30 Days',
 *     thisMonthMenuLabel: 'This Month',
 *     lastMonthMenuLabel: 'Last Month',
 *   },
 * });
 * ```
 */
export default (element: string|HTMLDivElement, options?: DateRangeMenuOptions): daterangepicker => {
  let htmlElement: HTMLDivElement;
  if (isString(element))
    htmlElement = document.querySelector(element as string) as HTMLDivElement;
  else if (element instanceof HTMLDivElement)
    htmlElement = element;
  else
    throw new TypeError('element parameter should be a CSS selector string or HTMLDivElement');
  const $element = $(htmlElement);

  options = merge({
    locale: undefined,
    format: 'YYYY/M/D',
    initialRange: 'today',
    name: undefined,
    language: {
      applyLabel: 'Apply',
      cancelLabel: 'Cancel',
      customRangeMenuLabel: 'Custom Range',
      todayMenuLabel: 'Today',
      yesterdayMenuLabel: 'Yesterday',
      last7DaysMenuLabel: 'Last 7 Days',
      last30DaysMenuLabel: 'Last 30 Days',
      thisMonthMenuLabel: 'This Month',
      lastMonthMenuLabel: 'Last Month',
    },
  }, options);

  htmlElement.style.width = 'fit-content';
  const template = '<!--begin::Display range-->'
    + '<div class="text-gray-600 fw-bold"></div>'
    + '<!--end::Display range-->'
    + '<i class="ki-duotone ki-calendar-8 fs-1 ms-2 me-0">'
    + '<span class="path1"></span>'
    + '<span class="path2"></span>'
    + '<span class="path3"></span>'
    + '<span class="path4"></span>'
    + '<span class="path5"></span>'
    + '<span class="path6"></span>'
    + '</i>'
    + '<!--begin::Hidden input-->'
    + '<input {{#if options.name}}name="{{options.name}}"{{/if}} type="hidden">'
    + '<!--end::Hidden input-->';
  htmlElement.innerHTML = hbs.compile(template)({options});

  const display = htmlElement.querySelector('div') as HTMLDivElement;
  const hidden = htmlElement.querySelector('[type="hidden"]') as HTMLInputElement;
  const moment = window.moment;

  if (options!.locale)
    moment.locale(options?.locale);

  let startDate = moment().subtract(29, 'days');
  let endDate = moment();
  if (options!.initialRange === 'today')
    startDate = endDate = moment();

  const picker = $element
    .on('apply.daterangepicker', (event: Event) => {
      const picker = $element.data('daterangepicker') as unknown as daterangepicker.DateRangePicker;
      const current = moment();
      const value = current.isSame(picker.startDate, 'day') && current.isSame(picker.endDate, 'day')
        ? picker.startDate.format(picker.locale.format)
        : picker.startDate.format(picker.locale.format) + ' - ' + picker.endDate.format(picker.locale.format);
      display.textContent = value;
      hidden.value = value;
    })
    .daterangepicker({
      startDate,
      endDate,
      opens: 'left',
      ranges: {
        [options!.language!.todayMenuLabel]: [moment(), moment()],
        [options!.language!.yesterdayMenuLabel]: [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
        [options!.language!.last7DaysMenuLabel]: [moment().subtract(6, 'days'), moment()],
        [options!.language!.last30DaysMenuLabel]: [moment().subtract(29, 'days'), moment()],
        [options!.language!.thisMonthMenuLabel]: [moment().startOf('month'), moment().endOf('month')],
        [options!.language!.lastMonthMenuLabel]: [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
      },
      locale: {
        format: options!.format,
        applyLabel: options!.language!.applyLabel,
        cancelLabel: options!.language!.cancelLabel,
        customRangeLabel: options!.language!.customRangeMenuLabel,
        daysOfWeek: moment.weekdaysMin(),
        monthNames: moment.monthsShort(),
      },
    })
    .data('daterangepicker') as daterangepicker;

  $element.trigger('apply.daterangepicker');
  return picker;
}