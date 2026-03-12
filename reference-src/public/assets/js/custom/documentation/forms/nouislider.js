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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/nouislider.js":
/*!*********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/nouislider.js ***!
  \*********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsNouisliderDemos = function() {\n    // Private functions\n    var _exampleBasic = function() {\n        var slider = document.querySelector(\"#kt_slider_basic\");\n        var valueMin = document.querySelector(\"#kt_slider_basic_min\");\n        var valueMax = document.querySelector(\"#kt_slider_basic_max\");\n\n        noUiSlider.create(slider, {\n            start: [20, 80],\n            connect: true,\n            range: {\n                \"min\": 0,\n                \"max\": 100\n            }\n        });\n\n        slider.noUiSlider.on(\"update\", function (values, handle) {\n            if (handle) {\n                valueMax.innerHTML = values[handle];\n            } else {\n                valueMin.innerHTML = values[handle];\n            }\n        });\n    }\n\n    var _exampleSizes = function() {\n        var slider1 = document.querySelector(\"#kt_slider_sizes_sm\");\n        var slider2 = document.querySelector(\"#kt_slider_sizes_default\");\n        var slider3 = document.querySelector(\"#kt_slider_sizes_lg\");\n\n        noUiSlider.create(slider1, {\n            start: [20, 80],\n            connect: true,\n            range: {\n                \"min\": 0,\n                \"max\": 100\n            }\n        });\n\n        noUiSlider.create(slider2, {\n            start: [20, 80],\n            connect: true,\n            range: {\n                \"min\": 0,\n                \"max\": 100\n            }\n        });\n\n        noUiSlider.create(slider3, {\n            start: [20, 80],\n            connect: true,\n            range: {\n                \"min\": 0,\n                \"max\": 100\n            }\n        });\n    }   \n\n    var _exampleVertical = function() {\n        var slider = document.querySelector(\"#kt_slider_vertical\");\n\n        noUiSlider.create(slider, {\n            start: [60, 160],\n            connect: true,\n            orientation: \"vertical\",\n            range: {\n                \"min\": 0,\n                \"max\": 200\n            }\n        });\n    }\n\n    var _exampleTooltip = function() {\n        var slider = document.querySelector(\"#kt_slider_tooltip\");\n\n        noUiSlider.create(slider, {\n            start: [20, 80, 120],\n            tooltips: [false, wNumb({decimals: 1}), true],\n            range: {\n                \"min\": 0,\n                \"max\": 200\n            }\n        });        \n    }\n\n    var _exampleSoftLimits = function() {\n        var slider = document.querySelector(\"#kt_slider_soft_limits\");\n\n        noUiSlider.create(slider, {\n            start: 50,\n            range: {\n                min: 0,\n                max: 100\n            },\n            pips: {\n                mode: \"values\",\n                values: [20, 80],\n                density: 4\n            }\n        });\n    } \n\n    return {\n        // Public Functions\n        init: function(element) {\n            _exampleBasic();\n            _exampleSizes();\n            _exampleVertical();\n            _exampleTooltip();\n            _exampleSoftLimits();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTFormsNouisliderDemos.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/nouislider.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/nouislider.js"]();
/******/ 	
/******/ })()
;