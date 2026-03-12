import {merge} from 'deep-fusion';
import axios from 'axios';
import isString from '~/utils/isString';
import LineChartOptions from '~/interfaces/LineChartOptions';
import LineChartResponse from '~/interfaces/LineChartResponse';
import LineChartCategoryData from '~/interfaces/LineChartCategoryData';
import LineChartSeries from '~/interfaces/LineChartSeries';

/**
 * Line chart based on <a href="https://apexcharts.com/" target="_blank">ApexCharts</a>.
 */
export default class LineChart {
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
   * @type {LineChartOptions}
   */
  #options: LineChartOptions;

  /**
   * The element on which the chart is drawn.
   * @type {HTMLElement}
   */
  #element: HTMLElement;

  /**
   * Create a new instance of the LineChart class.
   * @param {string|HTMLElement} element CSS selector string or HTMLElement.
   * @param {LineChartOptions} options Chart options.
   */
  public constructor(element: string|HTMLElement, options: LineChartOptions) {
    if (isString(element))
      this.#element = document.querySelector(element as string) as HTMLElement;
    else if (element instanceof HTMLElement)
      this.#element = element;
    else
      throw new TypeError('element parameter should be a CSS selector string or HTMLElement');

    this.#options = merge({
      ajax: {
        method: 'GET',
        url: undefined,
        data: undefined,
        dataSrc: undefined,
      },
      gradient: true,
      lineWidth: 1,
      xAxisTickAmount: undefined,
      xAxisFormatter: (value: string|number) => value,
      yAxisOpposite: false,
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

    const data: LineChartResponse[] = this.#options.ajax.dataSrc ? this.#options.ajax.dataSrc(res.data) : res.data;

    const labelColor = window.KTUtil.getCssVariableValue('--bs-gray-800');
    const borderColor = window.KTUtil.getCssVariableValue('--bs-border-dashed-color');
    const strokeColor = window.KTUtil.getCssVariableValue('--bs-gray-500');

    const height = parseInt(getComputedStyle(this.#element).getPropertyValue('height'), 10) || 300;

    if (this.#instance)
      this.#instance.destroy();

    const categorized = this.#categorizeData(data);
    const series = this.#createSeriesData(categorized);
    const lineColors = series.map(({color}) => color);
    const categories = categorized.map(({category}) => category);

    const yAxisMax = Math.max(...data.map(({data}) => data));
    const yAxisMin = Math.min(...data.map(({data}) => data));

    this.#instance = new ApexCharts(this.#element, {
      series: series.map(({name, data}) => ({name, data})),
      chart: {
        fontFamily: 'inherit',
        type: 'area',
        height: height,
        toolbar: {
          show: false
        }
      },
      legend: {
        show: false
      },
      dataLabels: {
        enabled: false
      },
      fill: this.#options.gradient ? {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.4,
          opacityTo: 0,
          // stops: []
        }
      } : {
        type: 'solid',
        opacity: 0,
      },
      stroke: {
        curve: 'smooth',
        show: true,
        width: this.#options.lineWidth,
        colors: lineColors,
      },
      xaxis: {
        categories,
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false
        },
        tickAmount: this.#options.xAxisTickAmount ||categorized.length,
        labels: {
          rotate: -45,
          rotateAlways: false,
          hideOverlappingLabels: true,
          style: {
            colors: labelColor,
            fontSize: '12px'
          },
          formatter: this.#options.xAxisFormatter,
        },
        crosshairs: {
          position: 'front',
          stroke: {
            color: strokeColor,
            width: 1,
            dashArray: 3
          }
        },
        tooltip: {
          enabled: true,
          formatter: undefined,
          offsetY: 0,
          style: {
            fontSize: '12px'
          }
        }
      },
      yaxis: {
        opposite: this.#options.yAxisOpposite,
        max: yAxisMax,
        min: yAxisMin,
        forceNiceScale: true,
        labels: {
          style: {
            colors: labelColor,
            fontSize: '12px'
          },
          formatter: this.#options.yAxisFormatter,
        }
      },
      states: {
        normal: {
          filter: {
            type: 'none',
            value: 0
          }
        },
        hover: {
          filter: {
            type: 'none',
            value: 0
          }
        },
        active: {
          allowMultipleDataPointsSelection: false,
          filter: {
            type: 'none',
            value: 0
          }
        }
      },
      tooltip: {
        style: {
          fontSize: '12px'
        },
        y: {
          formatter: this.#options.tooltipDataFormatter,
        }
      },
      colors: lineColors,
      grid: {
        borderColor,
        strokeDashArray: 4,
        yaxis: {
          lines: {
            show: true
          }
        },
        // If the option to display the y-axis on the right side (`yAxisOpposite`) is enabled, add padding on the left side so that the first tick of the x-axis is not missed.
        ...this.#options.yAxisOpposite
          ? {
            padding: {
              left: 25,
            }
          }
          : undefined,
      },
      markers: {
        strokeColor: lineColors,
        strokeWidth: 3
      },
    });
    this.#instance.render();
  }

  /**
   * Chart data retrieved from the server is grouped by category.
   * @param {LineChartResponse[]} data Data to be drawn on the chart returned by the Ajax request called from the chart.
   * @return {LineChartCategoryData[]} Results of grouping data in LineChartSeries[] format by category name.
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
  #categorizeData(data: LineChartResponse[]): LineChartCategoryData[] {
    data.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    return data.reduce<LineChartCategoryData[]>((categorized, raw) => {
      let categoryIndex = categorized.findIndex(item => item.category === raw.category);
      if (categoryIndex === -1) {
        categorized.push({category: raw.category, data: []});
        categoryIndex = categorized.length - 1;
      }
      let nameIndex = categorized[categoryIndex].data.findIndex(item => item.name === raw.name);
      if (nameIndex === -1) {
        const lineColor = '#009EF7';
        categorized[categoryIndex].data.push({
          name: raw.name,
          data: 0,
          color: raw.color || lineColor,
        });
        nameIndex = categorized[categoryIndex].data.length - 1;
      }
      categorized[categoryIndex].data[nameIndex].data = raw.data;
      return categorized;
    }, []);
  }

  /**
   * Create data to be set for the series option of the chart.
   * @param {LineChartCategoryData[]} Results of grouping data in LineChartSeries[] format by category name.
   * @return {LineChartSeries[]} Data to be set in the series option of the chart.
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
  #createSeriesData(categorized: LineChartCategoryData[]): LineChartSeries[] {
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