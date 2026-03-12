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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/jstree/basic.js":
/*!*************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/jstree/basic.js ***!
  \*************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTJSTreeBasic = function() {\n    // Private functions\n    var exampleBasic = function() {\n        $('#kt_docs_jstree_basic').jstree({\n            \"core\" : {\n                \"themes\" : {\n                    \"responsive\": false\n                }\n            },\n            \"types\" : {\n                \"default\" : {\n                    \"icon\" : \"ki-outline ki-folder\"\n                },\n                \"file\" : {\n                    \"icon\" : \"ki-outline ki-file\"\n                }\n            },\n            \"plugins\": [\"types\"]\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleBasic();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTJSTreeBasic.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/jstree/basic.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/jstree/basic.js"]();
/******/ 	
/******/ })()
;