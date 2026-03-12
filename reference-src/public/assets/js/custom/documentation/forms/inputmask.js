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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/inputmask.js":
/*!********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/inputmask.js ***!
  \********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsInputmaskDemos = function() {\n    // Private functions\n    var _examples = function() {\n        // Date\n        Inputmask({\n            \"mask\" : \"99/99/9999\"\n        }).mask(\"#kt_inputmask_1\");\n\n        // Phone \n        Inputmask({\n            \"mask\" : \"(999) 999-9999\"\n        }).mask(\"#kt_inputmask_2\");\n\n        // Placeholder \n        Inputmask({\n            \"mask\" : \"(999) 999-9999\",\n            \"placeholder\": \"(999) 999-9999\",\n        }).mask(\"#kt_inputmask_3\");\n\n        // Repeating \n        Inputmask({\n            \"mask\": \"9\",\n            \"repeat\": 10,\n            \"greedy\": false\n        }).mask(\"#kt_inputmask_4\");\n\n        // Right aligned \n        Inputmask(\"decimal\", {\n            \"rightAlignNumerics\": false\n        }).mask(\"#kt_inputmask_5\");\n\n        // Currency\n        Inputmask(\"€ 999.999.999,99\", {\n            \"numericInput\": true\n        }).mask(\"#kt_inputmask_6\");\n\n        // Ip address\n        Inputmask({\n            \"mask\": \"999.999.999.999\"\n        }).mask(\"#kt_inputmask_7\");\n\n        // Email address\n        Inputmask({\n            mask: \"*{1,20}[.*{1,20}][.*{1,20}][.*{1,20}]@*{1,20}[.*{2,6}][.*{1,2}]\",\n            greedy: false,\n            onBeforePaste: function (pastedValue, opts) {\n                pastedValue = pastedValue.toLowerCase();\n                return pastedValue.replace(\"mailto:\", \"\");\n            },\n            definitions: {\n                \"*\": {\n                    validator: '[0-9A-Za-z!#$%&\"*+/=?^_`{|}~\\-]',\n                    cardinality: 1,\n                    casing: \"lower\"\n                }\n            }\n        }).mask(\"#kt_inputmask_8\");\n    }\n\n    return {\n        // Public Functions\n        init: function(element) {\n            _examples();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTFormsInputmaskDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/inputmask.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/inputmask.js"]();
/******/ 	
/******/ })()
;