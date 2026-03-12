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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/bootstrap-maxlength.js":
/*!******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/bootstrap-maxlength.js ***!
  \******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsMaxlengthDemos = function () {\n    // Private functions\n    var exampleBasic = function () {\n        // minimum setup\n        $('#kt_docs_maxlength_basic').maxlength({\n            warningClass: \"badge badge-primary\",\n            limitReachedClass: \"badge badge-success\"\n        });\n\n        $('#kt_docs_maxlength_basic_modal').maxlength({\n            warningClass: \"badge badge-primary\",\n            limitReachedClass: \"badge badge-success\"\n        });\n    }\n\n    var exampleThreshold = function () {\n        // Threshold setup\n        $('#kt_docs_maxlength_threshold').maxlength({\n            threshold: 20,\n            warningClass: \"badge badge-primary\",\n            limitReachedClass: \"badge badge-success\"\n        });\n    }\n\n    var exampleAlwaysShow = function () {\n        // Always show setup\n        $('#kt_docs_maxlength_always_show').maxlength({\n            alwaysShow: true,\n            threshold: 20,\n            warningClass: \"badge badge-danger\",\n            limitReachedClass: \"badge badge-info\"\n        });\n    }\n\n    var exampleCustomText = function () {\n        // Always show setup\n        $('#kt_docs_maxlength_custom_text').maxlength({\n            threshold: 20,\n            warningClass: \"badge badge-danger\",\n            limitReachedClass: \"badge badge-success\",\n            separator: ' of ',\n            preText: 'You have ',\n            postText: ' chars remaining.',\n            validate: true\n        });\n    }\n\n    var exampleTextarea = function () {\n        // Textarea setup\n        $('#kt_docs_maxlength_textarea').maxlength({\n            warningClass: \"badge badge-primary\",\n            limitReachedClass: \"badge badge-success\"\n        });\n    }\n\n    var examplePosition = function () {\n        // Position setup\n        $('#kt_docs_maxlength_position_top_left').maxlength({\n            placement: 'top-left',\n            warningClass: \"badge badge-danger\",\n            limitReachedClass: \"badge badge-primary\"\n        });\n\n        $('#kt_docs_maxlength_position_top_right').maxlength({\n            placement: 'top-right',\n            warningClass: \"badge badge-success\",\n            limitReachedClass: \"badge badge-danger\"\n        });\n\n        $('#kt_docs_maxlength_position_bottom_left').maxlength({\n            placement: 'bottom-left',\n            warningClass: \"badge badge-info\",\n            limitReachedClass: \"badge badge-warning\"\n        });\n\n        $('#kt_docs_maxlength_position_bottom_right').maxlength({\n            placement: 'bottom-right',\n            warningClass: \"badge badge-primary\",\n            limitReachedClass: \"badge badge-success\"\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleBasic();\n            exampleThreshold();\n            exampleAlwaysShow();\n            exampleCustomText();\n            exampleTextarea();\n            examplePosition();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFormsMaxlengthDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/bootstrap-maxlength.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/bootstrap-maxlength.js"]();
/******/ 	
/******/ })()
;