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

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/bar.js":
/*!**************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/bar.js ***!
  \**************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFlotDemoBar = function () {\n    // Private functions\n    var exampleBar = function () {\n        // horizontal bar chart:\n\t\tvar data1 = [\n\t\t\t[10, 10],\n\t\t\t[20, 20],\n\t\t\t[30, 30],\n\t\t\t[40, 40],\n\t\t\t[50, 50],\n            [60, 60],\n            [70, 70],\n            [80, 80],\n            [90, 90],\n            [100, 100],\n\t\t];\n\n\t\tvar options = {\n\t\t\tcolors: [KTUtil.getCssVariableValue('--bs-primary')],\n\t\t\tseries: {\n\t\t\t\tbars: {\n\t\t\t\t\tshow: true\n\t\t\t\t}\n\t\t\t},\n\t\t\tbars: {\n\t\t\t\thorizontal: true,\n\t\t\t\tbarWidth: 6,\n\t\t\t\tlineWidth: 0, // in pixels\n\t\t\t\tshadowSize: 0,\n\t\t\t\talign: 'left'\n\t\t\t},\n\t\t\tgrid: {\n\t\t\t\ttickColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\tborderColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\tborderWidth: 1\n\t\t\t}\n\t\t};\n\n\t\t$.plot($(\"#kt_docs_flot_bar\"), [data1], options);\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleBar();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFlotDemoBar.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/bar.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/bar.js"]();
/******/ 	
/******/ })()
;