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

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/dynamic.js":
/*!******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/dynamic.js ***!
  \******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFlotDemoDynamic = function () {\n    // Private functions\n    var exampleDynamic = function () {\n        var data = [];\n\t\tvar totalPoints = 250;\n\n\t\t// random data generator for plot charts\n\n\t\tfunction getRandomData() {\n\t\t\tif (data.length > 0) data = data.slice(1);\n\t\t\t// do a random walk\n\t\t\twhile (data.length < totalPoints) {\n\t\t\t\tvar prev = data.length > 0 ? data[data.length - 1] : 50;\n\t\t\t\tvar y = prev + Math.random() * 10 - 5;\n\t\t\t\tif (y < 0) y = 0;\n\t\t\t\tif (y > 100) y = 100;\n\t\t\t\tdata.push(y);\n\t\t\t}\n\t\t\t// zip the generated y values with the x values\n\t\t\tvar res = [];\n\t\t\tfor (var i = 0; i < data.length; ++i) {\n\t\t\t\tres.push([i, data[i]]);\n\t\t\t}\n\n\t\t\treturn res;\n\t\t}\n\n\t\t//server load\n\t\tvar options = {\n\t\t\tcolors: [KTUtil.getCssVariableValue('--bs-danger'), KTUtil.getCssVariableValue('--bs-primary')],\n\t\t\tseries: {\n\t\t\t\tshadowSize: 1\n\t\t\t},\n\t\t\tlines: {\n\t\t\t\tshow: true,\n\t\t\t\tlineWidth: 0.5,\n\t\t\t\tfill: true,\n\t\t\t\tfillColor: {\n\t\t\t\t\tcolors: [{\n\t\t\t\t\t\topacity: 0.1\n\t\t\t\t\t}, {\n\t\t\t\t\t\topacity: 1\n\t\t\t\t\t}]\n\t\t\t\t}\n\t\t\t},\n\t\t\tyaxis: {\n\t\t\t\tmin: 0,\n\t\t\t\tmax: 100,\n\t\t\t\ttickColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\ttickFormatter: function(v) {\n\t\t\t\t\treturn v + \"%\";\n\t\t\t\t}\n\t\t\t},\n\t\t\txaxis: {\n\t\t\t\tshow: false,\n\t\t\t},\n\t\t\tcolors: [KTUtil.getCssVariableValue('--bs-primary')],\n\t\t\tgrid: {\n\t\t\t\ttickColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\tborderWidth: 0,\n\t\t\t}\n\t\t};\n\n\t\tvar updateInterval = 30;\n\t\tvar plot = $.plot($(\"#kt_docs_flot_dynamic\"), [getRandomData()], options);\n\n\t\tfunction update() {\n\t\t\tplot.setData([getRandomData()]);\n\t\t\tplot.draw();\n\t\t\tsetTimeout(update, updateInterval);\n\t\t}\n\n\t\tupdate();\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleDynamic();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFlotDemoDynamic.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/dynamic.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/dynamic.js"]();
/******/ 	
/******/ })()
;