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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/blockui.js":
/*!********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/blockui.js ***!
  \********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralBlockUI = function() {\n    // Private functions\n    var example1 = function() {\n        var button = document.querySelector(\"#kt_block_ui_1_button\");\n        var target = document.querySelector(\"#kt_block_ui_1_target\");\n\n        var blockUI = new KTBlockUI(target);\n\n        button.addEventListener(\"click\", function() {\n            if (blockUI.isBlocked()) {\n                blockUI.release();\n                button.innerText = \"Block\";\n            } else {\n                blockUI.block();\n                button.innerText = \"Release\";\n            }\n        });\n    }\n\n    var example2 = function() {\n        var button = document.querySelector(\"#kt_block_ui_2_button\");\n        var target = document.querySelector(\"#kt_block_ui_2_target\");\n\n        var blockUI = new KTBlockUI(target, {\n            message: '<div class=\"blockui-message\"><span class=\"spinner-border text-primary\"></span> Loading...</div>',\n        });\n\n        button.addEventListener(\"click\", function() {\n            if (blockUI.isBlocked()) {\n                blockUI.release();\n                button.innerText = \"Block\";\n            } else {\n                blockUI.block();\n                button.innerText = \"Release\";\n            }\n        });\n    }\n\n    var example3 = function() {\n        var button = document.querySelector(\"#kt_block_ui_3_button\");\n        var target = document.querySelector(\"#kt_block_ui_3_target\");\n\n        var blockUI = new KTBlockUI(target, {\n            overlayClass: 'bg-danger bg-opacity-25',\n        });\n\n        button.addEventListener(\"click\", function() {\n            if (blockUI.isBlocked()) {\n                blockUI.release();\n                button.innerText = \"Block\";\n            } else {\n                blockUI.block();\n                button.innerText = \"Release\";\n            }\n        });\n    }\n\n    var example4 = function() {\n        var button = document.querySelector(\"#kt_block_ui_4_button\");\n        var target = document.querySelector(\"#kt_block_ui_4_target\");\n\n        var blockUI = new KTBlockUI(target);\n\n        button.addEventListener(\"click\", function(e) {\n            e.preventDefault();\n\n            blockUI.block();\n\n            setTimeout(function() {\n                blockUI.release();\n            }, 3000);\n        });\n    }\n\n    var example5 = function() {\n        var button = document.querySelector(\"#kt_block_ui_5_button\");\n\n        var blockUI = new KTBlockUI(document.body);\n\n        button.addEventListener(\"click\", function(e) {\n            e.preventDefault();\n\n            blockUI.block();\n\n            setTimeout(function() {\n                //blockUI.release();\n            }, 3000);\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            example1();\n            example2();\n            example3();\n            example4();\n            //example5();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTGeneralBlockUI.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/blockui.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/blockui.js"]();
/******/ 	
/******/ })()
;