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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/scroll.js":
/*!*******************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/scroll.js ***!
  \*******************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralScrollDemos = function() {\n    // Private functions\n    var exampleChangePosition = function() {\n        var scroll = document.querySelector(\"#kt_scroll_change_pos\");\n        var btnTop = document.querySelector(\"#kt_scroll_change_pos_top\");\n        var btnBottom = document.querySelector(\"#kt_scroll_change_pos_bottom\");\n\n        btnTop.addEventListener(\"click\", function (e) {\n            scroll.scrollTop = 0;\n        });\n\n        btnBottom.addEventListener(\"click\", function (e) {\n            scroll.scrollTop = parseInt(scroll.scrollHeight);\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleChangePosition();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTGeneralScrollDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/scroll.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/scroll.js"]();
/******/ 	
/******/ })()
;