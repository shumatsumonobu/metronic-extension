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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/dialer.js":
/*!*****************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/dialer.js ***!
  \*****************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsDialerDemos = function() {\n    // Private functions\n    var example1 = function(element) {\n        // Dialer container element\n        var dialerElement = document.querySelector(\"#kt_dialer_example_1\");\n\n        // Create dialer object and initialize a new instance\n        var dialerObject = new KTDialer(dialerElement, {\n            min: 1000,\n            max: 50000,\n            step: 1000,\n            prefix: \"$\",\n            decimals: 2\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function(element) {\n            example1();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTFormsDialerDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/dialer.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/dialer.js"]();
/******/ 	
/******/ })()
;