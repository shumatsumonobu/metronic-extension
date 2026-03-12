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

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/pie.js":
/*!**************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/pie.js ***!
  \**************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFlotDemoPie = function () {\n    // Private functions\n    var examplePie = function () {\n        var data = [\n            { label: \"CSS\", data: 10, color: KTUtil.getCssVariableValue('--bs-primary') },\n            { label: \"HTML5\", data: 40, color: KTUtil.getCssVariableValue('--bs-success') },\n            { label: \"PHP\", data: 30, color: KTUtil.getCssVariableValue('--bs-danger') },\n            { label: \"Angular\", data: 20, color: KTUtil.getCssVariableValue('--bs-warning') }\n        ];\n\n        $.plot($(\"#kt_docs_flot_pie\"), data, {\n            series: {\n                pie: {\n                    show: true\n                }\n            }\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            examplePie();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFlotDemoPie.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/pie.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/pie.js"]();
/******/ 	
/******/ })()
;