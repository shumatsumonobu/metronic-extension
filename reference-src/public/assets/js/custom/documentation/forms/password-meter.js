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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/password-meter.js":
/*!*************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/password-meter.js ***!
  \*************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralPasswordMeterDemos = function() {\n    // Private functions\n    var _showScore = function() {\n        // Select show score button\n        const showScoreButton = document.getElementById('kt_password_meter_example_show_score');  \n\n        // Get password meter instance\n        const passwordMeterElement = document.querySelector(\"#kt_password_meter_example\");\n        const passwordMeter = KTPasswordMeter.getInstance(passwordMeterElement);\n\n        // Handle show score button click\n        showScoreButton.addEventListener('click', e => {\n            // Get password score\n            const score = passwordMeter.getScore();\n\n            // Show popup confirmation \n            Swal.fire({\n                text: \"Current Password Score: \" + score,\n                icon: \"success\",\n                buttonsStyling: false,\n                confirmButtonText: \"Ok, got it!\",\n                customClass: {\n                    confirmButton: \"btn btn-primary\"\n                }\n            });\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            _showScore();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTGeneralPasswordMeterDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/password-meter.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/password-meter.js"]();
/******/ 	
/******/ })()
;