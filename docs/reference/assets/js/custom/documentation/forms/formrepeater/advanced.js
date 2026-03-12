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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/formrepeater/advanced.js":
/*!********************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/formrepeater/advanced.js ***!
  \********************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormRepeaterAdvanced = function () {\n    // Private functions\n    var example1 = function () {\n        $('#kt_docs_repeater_advanced').repeater({\n            initEmpty: false,\n\n            defaultValues: {\n                'text-input': 'foo'\n            },\n\n            show: function () {\n                $(this).slideDown();\n\n                // Re-init select2\n                $(this).find('[data-kt-repeater=\"select2\"]').select2();\n\n                // Re-init flatpickr\n                $(this).find('[data-kt-repeater=\"datepicker\"]').flatpickr();\n\n                // Re-init tagify\n                new Tagify(this.querySelector('[data-kt-repeater=\"tagify\"]'));\n            },\n\n            hide: function (deleteElement) {\n                $(this).slideUp(deleteElement);\n            },\n\n            ready: function(){\n                // Init select\n                $('[data-kt-repeater=\"select2\"]').select2();\n\n                // Init flatpickr\n                $('[data-kt-repeater=\"datepicker\"]').flatpickr();\n\n                // Init Tagify\n                new Tagify(document.querySelector('[data-kt-repeater=\"tagify\"]'));\n            }\n        });        \n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            example1();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFormRepeaterAdvanced.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/formrepeater/advanced.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/formrepeater/advanced.js"]();
/******/ 	
/******/ })()
;