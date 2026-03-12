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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/flatpickr.js":
/*!********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/flatpickr.js ***!
  \********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsFlatpickrDemos = function() {\n    // Private functions\n    var example1 = function(element) {\n        $(\"#kt_datepicker_1\").flatpickr({            \n            //see gulp build config to set a localization: core/html/tools/gulp.config.js\n            //\"locale\": \"de\"\n        });\n\n        $(\"#kt_datepicker_2\").flatpickr();\n    }\n\n    var example2 = function(element) {\n        $(\"#kt_datepicker_3\").flatpickr({\n            enableTime: true,\n            dateFormat: \"Y-m-d H:i\",\n        });\n    }\n\n    var example3 = function(element) {\n        $(\"#kt_datepicker_4\").flatpickr({\n            onReady: function () {\n                this.jumpToDate(\"2025-01\")\n            },\n            disable: [\"2025-01-10\", \"2025-01-11\", \"2025-01-12\", \"2025-01-13\", \"2025-01-14\", \"2025-01-15\", \"2025-01-16\", \"2025-01-17\"],\n            dateFormat: \"Y-m-d\",\n        });\n\n        $(\"#kt_datepicker_5\").flatpickr({\n            onReady: function () {\n                this.jumpToDate(\"2025-01\")\n            },\n            dateFormat: \"Y-m-d\",\n            disable: [\n                {\n                    from: \"2025-01-05\",\n                    to: \"2025-01-25\"\n                },\n                {\n                    from: \"2025-02-03\",\n                    to: \"2025-02-15\"\n                }\n            ]\n        });\n    }\n\n    var example4 = function(element) {\n        $(\"#kt_datepicker_6\").flatpickr({\n            onReady: function () {\n                this.jumpToDate(\"2025-01\")\n            },\n            mode: \"multiple\",\n            dateFormat: \"Y-m-d\",\n            defaultDate: [\"2025-01-05\", \"2025-01-10\"]\n        });\n    }\n\n    var example5 = function(element) {\n        $(\"#kt_datepicker_7\").flatpickr({\n            altInput: true,\n            altFormat: \"F j, Y\",\n            dateFormat: \"Y-m-d\",\n            mode: \"range\"\n        });\n    }\n\n    var example6 = function(element) {\n        $(\"#kt_datepicker_8\").flatpickr({\n            enableTime: true,\n            noCalendar: true,\n            dateFormat: \"H:i\",\n        });\n    }\n\n    var example7 = function(element) {\n        $(\"#kt_datepicker_9\").flatpickr({\n            weekNumbers: true\n        });\n    }\n\n    var example8 = function(element) {\n        $(\"#kt_datepicker_10\").flatpickr();\n    }\n    \n\n    return {\n        // Public Functions\n        init: function(element) {\n            example1();\n            example2();\n            example3();\n            example4();\n            example5();\n            example6();\n            example7();\n            example8();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTFormsFlatpickrDemos.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/flatpickr.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/flatpickr.js"]();
/******/ 	
/******/ })()
;