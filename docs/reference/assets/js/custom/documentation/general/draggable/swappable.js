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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/draggable/swappable.js":
/*!********************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/draggable/swappable.js ***!
  \********************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTDraggableSwappable = function() {\n    // Private functions\n    var exampleSwappable = function() {\n        var containers = document.querySelectorAll('.draggable-zone');\n\n        if (containers.length === 0) {\n            return false;\n        }\n\n        var swappable = new Draggable.Sortable(containers, {\n            draggable: '.draggable',\n            handle: '.draggable .draggable-handle',\n            mirror: {\n                //appendTo: selector,\n                appendTo: 'body',\n                constrainDimensions: true\n            }\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleSwappable();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTDraggableSwappable.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/draggable/swappable.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/draggable/swappable.js"]();
/******/ 	
/******/ })()
;