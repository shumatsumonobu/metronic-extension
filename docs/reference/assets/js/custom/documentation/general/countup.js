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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/countup.js":
/*!********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/countup.js ***!
  \********************************************************************************/
/***/ (() => {

eval("\n\n\n// Class definition\nvar KTGeneralCountUp = function() {\n    // Private functions\n    var exampleInit = function() {\t\n\t\tvar button = document.querySelector(\"#kt_countup_update\");\n\t\t\n\t\tbutton.addEventListener(\"click\", function() {\n\t\t\tconst count1 = new countUp.CountUp(\"kt_countup_1\", 15000, {prefix: \"$\"});\n\t\t\tconst count2 = new countUp.CountUp(\"kt_countup_2\", 200);\n\t\t\tconst count3 = new countUp.CountUp(\"kt_countup_3\", 80, {prefix: \"%\"});\n\n            count1.start();\n\t\t\tcount2.start();\n\t\t\tcount3.start();\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleInit();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTGeneralCountUp.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/countup.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/countup.js"]();
/******/ 	
/******/ })()
;