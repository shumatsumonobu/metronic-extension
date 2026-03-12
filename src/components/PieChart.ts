import {merge} from 'deep-fusion';
import axios from 'axios';
import isString from '~/utils/isString';
import PieChartOptions from '~/interfaces/PieChartOptions';
import PieChartResponse from '~/interfaces/PieChartResponse';

/**
 * Pie chart based on <a href="https://apexcharts.com/" target="_blank">ApexCharts</a>.
 */
export default class PieChart {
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
   * @type {PieChartOptions}
   */
  #options: PieChartOptions;

  /**
   * The element on which the chart is drawn.
   * @type {HTMLElement}
   */
  #element: HTMLElement;

  /**
   * Create a new instance of the PieChart class.
   * @param {string|HTMLElement} element CSS selector string or HTMLElement.
   * @param {PieChartOptions} options Chart options.
   */
  public constructor(element: string|HTMLElement, options: PieChartOptions) {
    if (isString(element))
      this.#element = document.querySelector(element as string) as HTMLElement;
    else if (element instanceof HTMLElement)
      this.#element = element;
    else
      throw new TypeError('element parameter should be a CSS selector string or HTMLElement');

    this.#options = merge({
      width: 250,
      ajax: {
        method: 'GET',
        url: undefined,
        data: undefined,
        dataSrc: undefined,
      },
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

    const data: PieChartResponse[] = this.#options.ajax.dataSrc ? this.#options.ajax.dataSrc(res.data) : res.data;

    if (this.#instance)
      this.#instance.destroy();

    this.#instance = new ApexCharts(this.#element, {
      series: data.map(({data}) => data),
      chart: {
        fontFamily: 'inherit',
        type: 'donut',
        width: this.#options.width,
      },
      plotOptions: {
        pie: {
          donut: {
            size: '50%',
            labels: {
              value: {
                fontSize: '10px'
              }
            }
          }
        }
      },
      colors: data.map(({color}) => color),
      stroke: {
        width: 0
      },
      labels: data.map(({name}) => name),
      legend: {
        show: false,
      },
      fill: {
        type: 'false',
      }
    });
    this.#instance.render();
  }
}