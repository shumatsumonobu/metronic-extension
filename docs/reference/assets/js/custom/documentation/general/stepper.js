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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/stepper.js":
/*!********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/stepper.js ***!
  \********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralStepperDemos = function() {\n    // Private functions\n    var _exampleBasic = function() {\n        // Stepper lement\n        var element = document.querySelector(\"#kt_stepper_example_basic\");\n\n        // Initialize Stepper\n        var stepper = new KTStepper(element);\n\n        // Handle next step\n        stepper.on(\"kt.stepper.next\", function () {\n            stepper.goNext(); // go next step\n        });\n\n        // Handle previous step\n        stepper.on(\"kt.stepper.previous\", function () {\n            stepper.goPrevious(); // go previous step\n        });\n    }\n\n    var _exampleVertical = function() {\n        // Stepper lement\n        var element = document.querySelector(\"#kt_stepper_example_vertical\");\n\n        // Initialize Stepper\n\t\tvar stepper = new KTStepper(element);\n\n        // Handle next step\n\t\tstepper.on(\"kt.stepper.next\", function (stepper) {\n\t\t\tstepper.goNext(); // go next step\n\t\t});\n\n\t\t// Handle previous step\n\t\tstepper.on(\"kt.stepper.previous\", function (stepper) {\n\t\t\tstepper.goPrevious(); // go previous step\n\t\t});\n    }\n\n    var _exampleClickable = function() {\n        // Stepper lement\n        var element = document.querySelector(\"#kt_stepper_example_clickable\");\n\n        // Initialize Stepper\n\t\tvar stepper = new KTStepper(element);\n\n        // Handle navigation click\n\t\tstepper.on(\"kt.stepper.click\", function (stepper) {\n\t\t\tstepper.goTo(stepper.getClickedStepIndex()); // go to clicked step\n\t\t});\n\n        // Handle next step\n\t\tstepper.on(\"kt.stepper.next\", function (stepper) {\n\t\t\tstepper.goNext(); // go next step\n\t\t});\n\n\t\t// Handle previous step\n\t\tstepper.on(\"kt.stepper.previous\", function (stepper) {\n\t\t\tstepper.goPrevious(); // go previous step\n\t\t});\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            _exampleBasic();\n            _exampleVertical();\n            _exampleClickable();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTGeneralStepperDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/stepper.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/stepper.js"]();
/******/ 	
/******/ })()
;