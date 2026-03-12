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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/jkanban/basic.js":
/*!**************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/jkanban/basic.js ***!
  \**************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTJKanbanDemoBasic = function() {\n    // Private functions\n    var exampleBasic = function() {\n        var kanban = new jKanban({\n            element: '#kt_docs_jkanban_basic',\n            gutter: '0',\n            widthBoard: '250px',\n            boards: [{\n                    'id': '_inprocess',\n                    'title': 'In Process',\n                    'item': [{\n                            'title': '<span class=\"fw-bold\">You can drag me too</span>'\n                        },\n                        {\n                            'title': '<span class=\"fw-bold\">Buy Milk</span>'\n                        }\n                    ]\n                }, {\n                    'id': '_working',\n                    'title': 'Working',\n                    'item': [{\n                            'title': '<span class=\"fw-bold\">Do Something!</span>'\n                        },\n                        {\n                            'title': '<span class=\"fw-bold\">Run?</span>'\n                        }\n                    ]\n                }, {\n                    'id': '_done',\n                    'title': 'Done',\n                    'item': [{\n                            'title': '<span class=\"fw-bold\">All right</span>'\n                        },\n                        {\n                            'title': '<span class=\"fw-bold\">Ok!</span>'\n                        }\n                    ]\n                }\n            ]\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleBasic();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTJKanbanDemoBasic.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/jkanban/basic.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/jkanban/basic.js"]();
/******/ 	
/******/ })()
;