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

/***/ "../../../themes/docs/html/src/js/custom/documentation/base/indicator.js":
/*!*******************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/base/indicator.js ***!
  \*******************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTBaseIndicatorDemos = function() {\n    // Private functions\n    var _example1 = function(element) {\n        // Element to indecate\n        var button = document.querySelector(\"#kt_button_1\");\n\n        // Handle button click event\n        button.addEventListener(\"click\", function() {\n            // Activate indicator \n            button.setAttribute(\"data-kt-indicator\", \"on\");\n\n            // Disable indicator after 3 seconds\n            setTimeout(function() {\n                button.removeAttribute(\"data-kt-indicator\");\n            }, 3000);\n        });\n    }\n\n    var _example2 = function(element) {\n        // Element to indecate\n        var button = document.querySelector(\"#kt_button_2\");\n\n        // Handle button click event\n        button.addEventListener(\"click\", function() {\n            // Activate indicator \n            button.setAttribute(\"data-kt-indicator\", \"on\");\n\n            // Disable indicator after 3 seconds\n            setTimeout(function() {\n                button.removeAttribute(\"data-kt-indicator\");\n            }, 3000);\n        });\n    }\n\n    var _example3 = function(element) {\n        // Element to indecate\n        var button = document.querySelector(\"#kt_button_3\");\n\n        // Handle button click event\n        button.addEventListener(\"click\", function() {\n            // Activate indicator \n            button.setAttribute(\"data-kt-indicator\", \"on\");\n\n            // Disable indicator after 3 seconds\n            setTimeout(function() {\n                button.removeAttribute(\"data-kt-indicator\");\n            }, 3000);\n        });\n    }\n    \n\n    return {\n        // Public Functions\n        init: function(element) {\n            _example1();\n            _example2();\n            _example3();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTBaseIndicatorDemos.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/base/indicator.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/base/indicator.js"]();
/******/ 	
/******/ })()
;