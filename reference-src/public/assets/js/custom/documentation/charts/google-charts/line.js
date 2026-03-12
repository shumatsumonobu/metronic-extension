/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/line.js":
/*!******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/line.js ***!
  \******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGoogleChartLineDemo = function () {\n    // Private functions\n    var exampleLine = function () {\n        // GOOGLE CHARTS INIT\n        google.load('visualization', '1', {\n            packages: ['corechart', 'bar', 'line']\n        });\n\n        google.setOnLoadCallback(function () {\n            // LINE CHART\n            var data = new google.visualization.DataTable();\n            data.addColumn('number', 'Day');\n            data.addColumn('number', 'Guardians of the Galaxy');\n            data.addColumn('number', 'The Avengers');\n            data.addColumn('number', 'Transformers: Age of Extinction');\n\n            data.addRows([\n                [1, 37.8, 80.8, 41.8],\n                [2, 30.9, 69.5, 32.4],\n                [3, 25.4, 57, 25.7],\n                [4, 11.7, 18.8, 10.5],\n                [5, 11.9, 17.6, 10.4],\n                [6, 8.8, 13.6, 7.7],\n                [7, 7.6, 12.3, 9.6],\n                [8, 12.3, 29.2, 10.6],\n                [9, 16.9, 42.9, 14.8],\n                [10, 12.8, 30.9, 11.6],\n                [11, 5.3, 7.9, 4.7],\n                [12, 6.6, 8.4, 5.2],\n                [13, 4.8, 6.3, 3.6],\n                [14, 4.2, 6.2, 3.4]\n            ]);\n\n            var options = {\n                chart: {\n                    title: 'Box Office Earnings in First Two Weeks of Opening',\n                    subtitle: 'in millions of dollars (USD)'\n                },\n                colors: ['#6e4ff5', '#f6aa33', '#fe3995']\n            };\n\n            var chart = new google.charts.Line(document.getElementById('kt_docs_google_chart_line'));\n            chart.draw(data, options);\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleLine();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTGoogleChartLineDemo.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/line.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/line.js"]();
/******/ 	
/******/ })()
;