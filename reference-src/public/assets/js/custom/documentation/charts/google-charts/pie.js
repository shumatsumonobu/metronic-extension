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

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/pie.js":
/*!*****************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/pie.js ***!
  \*****************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGoogleChartPieDemo = function () {\n    // Private functions\n    var examplePie = function () {\n        // GOOGLE CHARTS INIT\n        google.load('visualization', '1', {\n            packages: ['corechart', 'bar', 'line']\n        });\n\n        google.setOnLoadCallback(function () {\n            var data = google.visualization.arrayToDataTable([\n                ['Task', 'Hours per Day'],\n                ['Work', 11],\n                ['Eat', 2],\n                ['Commute', 2],\n                ['Watch TV', 2],\n                ['Sleep', 7]\n            ]);\n\n            var options = {\n                title: 'My Daily Activities',\n                colors: ['#fe3995', '#f6aa33', '#6e4ff5', '#2abe81', '#c7d2e7', '#593ae1']\n            };\n\n            var chart = new google.visualization.PieChart(document.getElementById('kt_docs_google_chart_pie'));\n            chart.draw(data, options);\n\n            // Example of a doughnut chart\n            // var options = {\n            //     pieHole: 0.4,\n            //     colors: ['#fe3995', '#f6aa33', '#6e4ff5', '#2abe81', '#c7d2e7', '#593ae1']\n            // };\n\n            // var chart = new google.visualization.PieChart(document.getElementById('kt_docs_google_chart_pie'));\n            // chart.draw(data, options);\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            examplePie();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTGoogleChartPieDemo.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/pie.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/google-charts/pie.js"]();
/******/ 	
/******/ })()
;