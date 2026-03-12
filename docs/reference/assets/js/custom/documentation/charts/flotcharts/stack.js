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

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/stack.js":
/*!****************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/stack.js ***!
  \****************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFlotDemoStack = function () {\n    // Private functions\n    var exampleStack = function () {\n        var d1 = [];\n\t\tfor (var i = 0; i <= 10; i += 1)\n\t\t\td1.push([i, parseInt(Math.random() * 30)]);\n\n\t\tvar d2 = [];\n\t\tfor (var i = 0; i <= 10; i += 1)\n\t\t\td2.push([i, parseInt(Math.random() * 30)]);\n\n\t\tvar d3 = [];\n\t\tfor (var i = 0; i <= 10; i += 1)\n\t\t\td3.push([i, parseInt(Math.random() * 30)]);\n\n\t\tvar stack = 0,\n\t\t\tbars = true,\n\t\t\tlines = false,\n\t\t\tsteps = false;\n\n\t\tfunction plotWithOptions() {\n\t\t\t$.plot($(\"#kt_docs_flot_stack\"),\n\n\t\t\t\t[{\n\t\t\t\t\tlabel: \"sales\",\n\t\t\t\t\tdata: d1,\n\t\t\t\t\tlines: {\n\t\t\t\t\t\tlineWidth: 1,\n\t\t\t\t\t},\n\t\t\t\t\tshadowSize: 0\n\t\t\t\t}, {\n\t\t\t\t\tlabel: \"tax\",\n\t\t\t\t\tdata: d2,\n\t\t\t\t\tlines: {\n\t\t\t\t\t\tlineWidth: 1,\n\t\t\t\t\t},\n\t\t\t\t\tshadowSize: 0\n\t\t\t\t}, {\n\t\t\t\t\tlabel: \"profit\",\n\t\t\t\t\tdata: d3,\n\t\t\t\t\tlines: {\n\t\t\t\t\t\tlineWidth: 1,\n\t\t\t\t\t},\n\t\t\t\t\tshadowSize: 0\n\t\t\t\t}], {\n\t\t\t\t\tcolors: [KTUtil.getCssVariableValue('--bs-danger'), KTUtil.getCssVariableValue('--bs-primary')],\n\t\t\t\t\tseries: {\n\t\t\t\t\t\tstack: stack,\n\t\t\t\t\t\tlines: {\n\t\t\t\t\t\t\tshow: lines,\n\t\t\t\t\t\t\tfill: true,\n\t\t\t\t\t\t\tsteps: steps,\n\t\t\t\t\t\t\tlineWidth: 0, // in pixels\n\t\t\t\t\t\t},\n\t\t\t\t\t\tbars: {\n\t\t\t\t\t\t\tshow: bars,\n\t\t\t\t\t\t\tbarWidth: 0.5,\n\t\t\t\t\t\t\tlineWidth: 0, // in pixels\n\t\t\t\t\t\t\tshadowSize: 0,\n\t\t\t\t\t\t\talign: 'center'\n\t\t\t\t\t\t}\n\t\t\t\t\t},\n\t\t\t\t\tgrid: {\n\t\t\t\t\t\ttickColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\t\t\tborderColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n\t\t\t\t\t\tborderWidth: 1\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t);\n\t\t}\n\n\t\t$(\".stackControls input\").click(function(e) {\n\t\t\te.preventDefault();\n\t\t\tstack = $(this).val() == \"With stacking\" ? true : null;\n\t\t\tplotWithOptions();\n\t\t});\n\n\t\t$(\".graphControls input\").click(function(e) {\n\t\t\te.preventDefault();\n\t\t\tbars = $(this).val().indexOf(\"Bars\") != -1;\n\t\t\tlines = $(this).val().indexOf(\"Lines\") != -1;\n\t\t\tsteps = $(this).val().indexOf(\"steps\") != -1;\n\t\t\tplotWithOptions();\n\t\t});\n\n\t\tplotWithOptions();\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleStack();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFlotDemoStack.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/stack.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/stack.js"]();
/******/ 	
/******/ })()
;