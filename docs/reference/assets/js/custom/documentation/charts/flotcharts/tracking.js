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

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/tracking.js":
/*!*******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/tracking.js ***!
  \*******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFlotDemoTracking = function () {\n    // Private functions\n    var exampleTracking = function () {\n        var sin = [],\n\t\t\tcos = [];\n\t\tfor (var i = 0; i < 14; i += 0.1) {\n\t\t\tsin.push([i, Math.sin(i)]);\n\t\t\tcos.push([i, Math.cos(i)]);\n\t\t}\n\n\t\tvar plot = $.plot($(\"#kt_docs_flot_tracking\"), [{\n\t\t\tdata: sin,\n\t\t\tlabel: \"sin(x) = -0.00\",\n\t\t\tlines: {\n\t\t\t\tlineWidth: 1,\n\t\t\t},\n\t\t\tshadowSize: 0\n\t\t}, {\n\t\t\tdata: cos,\n\t\t\tlabel: \"cos(x) = -0.00\",\n\t\t\tlines: {\n\t\t\t\tlineWidth: 1,\n\t\t\t},\n\t\t\tshadowSize: 0\n\t\t}], {\n\t\t\tcolors: [KTUtil.getCssVariableValue('--bs-primary'), KTUtil.getCssVariableValue('--bs-warning')],\n\t\t\tseries: {\n\t\t\t\tlines: {\n\t\t\t\t\tshow: true\n\t\t\t\t}\n\t\t\t},\n\t\t\tcrosshair: {\n\t\t\t\tmode: \"x\"\n\t\t\t},\n\t\t\tgrid: {\n\t\t\t\thoverable: true,\n\t\t\t\tautoHighlight: false,\n\t\t\t\ttickColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\tborderColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\tborderWidth: 1\n\t\t\t},\n\t\t\tyaxis: {\n\t\t\t\tmin: -1.2,\n\t\t\t\tmax: 1.2\n\t\t\t}\n\t\t});\n\n\t\tvar legends = $(\"#kt_docs_flot_tracking .legendLabel\");\n\t\tlegends.each(function() {\n\t\t\t// fix the widths so they don't jump around\n\t\t\t$(this).css('width', $(this).width());\n\t\t});\n\n\t\tvar updateLegendTimeout = null;\n\t\tvar latestPosition = null;\n\n\t\tfunction updateLegend() {\n\t\t\tupdateLegendTimeout = null;\n\n\t\t\tvar pos = latestPosition;\n\n\t\t\tvar axes = plot.getAxes();\n\t\t\tif (pos.x < axes.xaxis.min || pos.x > axes.xaxis.max || pos.y < axes.yaxis.min || pos.y > axes.yaxis.max) return;\n\n\t\t\tvar i, j, dataset = plot.getData();\n\t\t\tfor (i = 0; i < dataset.length; ++i) {\n\t\t\t\tvar series = dataset[i];\n\n\t\t\t\t// find the nearest points, x-wise\n\t\t\t\tfor (j = 0; j < series.data.length; ++j)\n\t\t\t\t\tif (series.data[j][0] > pos.x) break;\n\n\t\t\t\t// now interpolate\n\t\t\t\tvar y, p1 = series.data[j - 1],\n\t\t\t\t\tp2 = series.data[j];\n\n\t\t\t\tif (p1 == null) y = p2[1];\n\t\t\t\telse if (p2 == null) y = p1[1];\n\t\t\t\telse y = p1[1] + (p2[1] - p1[1]) * (pos.x - p1[0]) / (p2[0] - p1[0]);\n\n\t\t\t\tlegends.eq(i).text(series.label.replace(/=.*/, \"= \" + y.toFixed(2)));\n\t\t\t}\n\t\t}\n\n\t\t$(\"#kt_docs_flot_tracking\").bind(\"plothover\", function(event, pos, item) {\n\t\t\tlatestPosition = pos;\n\t\t\tif (!updateLegendTimeout) updateLegendTimeout = setTimeout(updateLegend, 50);\n\t\t});\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleTracking();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFlotDemoTracking.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/tracking.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/tracking.js"]();
/******/ 	
/******/ })()
;