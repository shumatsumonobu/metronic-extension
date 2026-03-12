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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/menu/integration.js":
/*!*****************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/menu/integration.js ***!
  \*****************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralMenuIntegration = function() {\n    // Private functions\n    var tempusDominusDatepicker = function(element) {\n        const picker = new tempusDominus.TempusDominus(document.getElementById(\"kt_td_picker_basic\"), {\n            //put your config here\n        });\n\n        const menuEl = document.querySelector(\"#kt_menu_tempus_dominus_datepicker\");\n\n        if (menuEl) {\n            var menu = KTMenu.getInstance(menuEl);\n\n            if (menu) {\n                menu.on(\"kt.menu.dropdown.hide\", function(item) {\n                    if (picker.display.isVisible === true) {\n                        return false; // prevent hide\n                    }\n                });\n            }                    \n        }       \n    }\n\n    return {\n        // Public Functions\n        init: function(element) {\n            tempusDominusDatepicker();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTGeneralMenuIntegration.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/menu/integration.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/menu/integration.js"]();
/******/ 	
/******/ })()
;