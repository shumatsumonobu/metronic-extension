import {merge} from 'deep-fusion';
import axios from 'axios';
import isString from '~/utils/isString';
import BarChartOptions from '~/interfaces/BarChartOptions';
import BarChartResponse from '~/interfaces/BarChartResponse';
import BarChartCategoryData from '~/interfaces/BarChartCategoryData';
import BarChartSeries from '~/interfaces/BarChartSeries';

/**
 * Bar chart based on <a href="https://apexcharts.com/" target="_blank">ApexCharts</a>.
 */
export default class BarChart {
  /**
   * Read-only ApexCharts instance.
   * @type {ApexCharts|undefined}
   */
  get instance(): ApexCharts|undefined {
    return this.#instance;
  }

  /**
   * ApexCharts instance.
   * @type {ApexCharts|undefined}
   */
  #instance: ApexCharts|undefined;

  /**
   * Finalized options.
   * @type {BarChartOptions}
   */
  #options: BarChartOptions;

  /**
   * The element on which the chart is drawn.
   * @type {HTMLElement}
   */
  #element: HTMLElement;

  /**
   * Create a new instance of the BarChart class.
   * @param {string|HTMLElement} element CSS selector string or HTMLElement.
   * @param {BarChartOptions} options Chart options.
   */
  public constructor(element: string|HTMLElement, options: BarChartOptions) {
    if (isString(element))
      this.#element = document.querySelector(element as string) as HTMLElement;
    else if (element instanceof HTMLElement)
      this.#element = element;
    else
      throw new TypeError('element parameter should be a CSS selector string or HTMLElement');

    this.#options = merge({
      horizontal: false,
      ajax: {
        method: 'GET',
        url: undefined,
        data: undefined,
        dataSrc: undefined,
      },
      dataLabelFormatter: (value: string|number) => value,
      xAxisFormatter: (value: string|number) => value,
      yAxisFormatter: (value: string|number) => value,
      tooltipDataFormatter: (value: number) => value.toString(),
    }, options);

    this.#render();
  }

  /**
   * Redraw the chart.
   */
  public reload(): Promise<void> {
    return this.#render();
  }

  async #render(): Promise<void> {
    let res = await axios({
      method: this.#options.ajax.method,
      url: this.#options.ajax.url,
      [this.#options.ajax.method === 'GET' ? 'params' : 'data']: this.#options.ajax.data ?
        (() => {
          const data = {};
          this.#options.ajax.data(data);
          return data;
        })() :
        undefined
    });

    const data: BarChartResponse[] = this.#options.ajax.dataSrc ? this.#options.ajax.dataSrc(res.data) : res.data;

    const labelColor = window.KTUtil.getCssVariableValue('--bs-gray-800');
    const borderColor = window.KTUtil.getCssVariableValue('--bs-border-dashed-color');

    let height: 'auto'|number = 'auto';
    if (this.#options.horizontal)
      // Formula: bar_width(30) * data_count + footer_height(50), minimum 100px
      height = Math.max(30 * data.length + 50, 100);
    else {
      const computedHeight = parseInt(getComputedStyle(this.#element).getPropertyValue('height'), 10);
      if (computedHeight)
        height = computedHeight;
    }

    if (this.#instance)
      this.#instance.destroy();

    const categorized = this.#categorizeData(data);
    const series = this.#createSeriesData(categorized);
    const barColors = series.map(({color}) => color);
    const categories = categorized.map(({category}) => category);

    // Not distributed: bars with the same series name share a color across categories.
    const distributed = false;
 
    // Formula: bar_width(30) / (chart_width / data_count) * 100, max 100%
    let columnWidth;
    if (!this.#options.horizontal)
      columnWidth = Math.min(Math.round((30 / (this.#element.clientWidth / data.length)) * 100), 100);

    this.#instance = new ApexCharts(this.#element, {
      series: series.map(({name, data}) => ({name, data})),
      chart: {
        fontFamily: 'inherit',
        type: 'bar',
        height,
        toolbar: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: this.#options.horizontal,
          columnWidth: this.#options.horizontal ? undefined : columnWidth,
          borderRadius: 8,
          distributed,
          dataLabels: {
            position: this.#options.horizontal ? 'bottom' : 'top',
          },
        },
      },
      legend: {
        show: false,
      },
      dataLabels: {
        enabled: true,
        textAnchor: this.#options.horizontal ? 'start': 'middle',
        offsetX: 0,
        offsetY: this.#options.horizontal ? 0 : -28,
        style: {
          fontSize: '13px',
          fontWeight: 'normal',
          align: 'left',
        },
        formatter: this.#options.dataLabelFormatter,
      },
      colors: barColors,
      xaxis: {
        categories,
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: this.#options.horizontal,
        },
        labels: {
          show: data.length > 0,
          rotate: -45,
          rotateAlways: false,
          hideOverlappingLabels: true,
          style: {
            colors: labelColor,
            fontSize: '13px',
            fontWeight: 'normal',
            align: 'left',
          },
          formatter: this.#options.xAxisFormatter,
        },
      },
      yaxis: {
        labels: {
          show: data.length > 0,
          style: {
            colors: labelColor,
            fontSize: '13px',
            fontWeight: 'normal'
          },
          formatter: this.#options.yAxisFormatter,
          offsetY: this.#options.horizontal ? 2 : 0,
          align: this.#options.horizontal ? 'left' : 'right',
        }
      },
      grid: {
        borderColor,
        strokeDashArray: 4,
        xaxis: {
          lines: {
            show: this.#options.horizontal,
          },
        },
        yaxis: {
          lines: {
            show: !this.#options.horizontal,
          },
        },
      },
      tooltip: {
        style: {
          fontSize: '12px',
        },
        y: {
          formatter: this.#options.tooltipDataFormatter,
        }
      },
    });
    this.#instance.render();
  }

  /**
   * Chart data retrieved from the server is grouped by category.
   * @param {BarChartResponse[]} data Data to be drawn on the chart returned by the Ajax request called from the chart.
   * @return {BarChartCategoryData[]} Results of grouping data in BarChartSeries[] format by category name.
   * @example
   * ```js
   * // Chart data retrieved from the server.
   * const data = [
   *   {name: 'Series1', category: 'Category1', data: 1, color: '#50CD89'},
   *   {name: 'Series2', category: 'Category1', data: 2, color: '#F1416C'},
   *   {name: 'Series1', category: 'Category2', data: 3, color: '#50CD89'},
   *   {name: 'Series2', category: 'Category2', data: 4, color: '#F1416C'},
   * ];
   * 
   * // Chart data retrieved from the server is grouped by category.
   * const categorized = this.#categorizeData(data);
   * // categorized: [
   * //   {
   * //     category: 'Category1',
   * //     data: [
   * //       {name: 'Series1', data: 1, color: '#50CD89'},
   * //       {name: 'Series2', data: 2, color: '#F1416C'}
   * //     ]
   * //   },
   * //   {
   * //     category: 'Category2',
   * //     data: [
   * //       {name: 'Series1', data: 3, color: '#50CD89'},
   * //       {name: 'Series2', data: 4, color: '#F1416C'}
   * //     ]
   * //   }
   * // ]
   * ```
   */
  #categorizeData(data: BarChartResponse[]): BarChartCategoryData[] {
    data.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    return data.reduce<BarChartCategoryData[]>((categorized, raw) => {
      let categoryIndex = categorized.findIndex(item => item.category === raw.category);
      if (categoryIndex === -1) {
        categorized.push({category: raw.category, data: []});
        categoryIndex = categorized.length - 1;
      }
      let nameIndex = categorized[categoryIndex].data.findIndex(item => item.name === raw.name);
      if (nameIndex === -1) {
        const barColor = '#009EF7';
        categorized[categoryIndex].data.push({
          name: raw.name,
          data: 0,
          color: raw.color || barColor,
        });
        nameIndex = categorized[categoryIndex].data.length - 1;
      }
      categorized[categoryIndex].data[nameIndex].data = raw.data;
      return categorized;
    }, []);
  }

  /**
   * Create data to be set for the series option of the chart.
   * @param {BarChartCategoryData[]} Results of grouping data in BarChartSeries[] format by category name.
   * @return {BarChartSeries[]} Data to be set in the series option of the chart.
   * @example
   * ```js
   * // Chart data grouped by category.
   * const categorized = [
   *   {
   *     category: 'Category1',
   *     data: [
   *       {name: 'Series1', data: 1, color: '#50CD89'},
   *       {name: 'Series2', data: 2, color: '#F1416C'}
   *     ]
   *   },
   *   {
   *     category: 'Category2',
   *     data: [
   *       {name: 'Series1', data: 3, color: '#50CD89'},
   *       {name: 'Series2', data: 4, color: '#F1416C'}
   *     ]
   *   }
   * ];
   * 
   * // Create series data.
   * const series = this.#createSeriesData(categorized);
   * // series: [
   * //   {
   * //     name: 'Series1',
   * //     data: [1, 3],
   * //     color: '#50CD89'
   * //   }, {
   * //     name: 'Series2',
   * //     data: [2, 4],
   * //     color: '#F1416C'
   * //   }
   * // ]
   * ```
   */
  #createSeriesData(categorized: BarChartCategoryData[]): BarChartSeries[] {
    const indexOfNames = categorized.reduce<Record<string, {index: number, color: string}>>((indexOfNames, raw) => {
      for (let data of raw.data)
        if (!indexOfNames.hasOwnProperty(data.name))
          indexOfNames[data.name] = {
            index: Object.keys(indexOfNames).length,
            color: data.color,
          };
      return indexOfNames;
    }, {});

    const indexOfCategories = categorized.reduce<Record<string, number>>((indexOfCategories, raw) => {
      if (!indexOfCategories.hasOwnProperty(raw.category))
        indexOfCategories[raw.category] = Object.keys(indexOfCategories).length;
      return indexOfCategories;
    }, {});

    const series = Object.entries(indexOfNames).map(([name, {index, color}]) => ({
      name,
      data: Array(Object.keys(indexOfCategories).length).fill(0),
      color,
    }));
    for (let categoryItem of categorized)
      for (let item of categoryItem.data)
        series[indexOfNames[item.name].index].data[indexOfCategories[categoryItem.category]] = item.data;
    return series;
  }
}