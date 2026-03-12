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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/recaptcha.js":
/*!********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/recaptcha.js ***!
  \********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsGoogleRecaptchaDemos = function () {\n    // Private functions\n    var example = function (element) {\n        document.querySelector(\"#kt_form_submit_button\").addEventListener(\"click\", function (e) {\n            e.preventDefault();\n\n            grecaptcha.ready(function () {\n                if (grecaptcha.getResponse() === \"\") {\n                    alert(\"Please validate the Google reCaptcha.\");\n                } else {\n                    alert(\"Successful validation! Now you can submit this form to your server side processing.\");\n                }\n            });\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function (element) {\n            example();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFormsGoogleRecaptchaDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/recaptcha.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/recaptcha.js"]();
/******/ 	
/******/ })()
;