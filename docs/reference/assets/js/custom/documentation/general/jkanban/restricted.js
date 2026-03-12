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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/jkanban/restricted.js":
/*!*******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/jkanban/restricted.js ***!
  \*******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTJKanbanDemoRestricted = function() {\n    // Private functions\n    var exampleRestricted = function() {\n        var kanban = new jKanban({\n            element: '#kt_docs_jkanban_restricted',\n            gutter: '0',\n            widthBoard: '250px',\n            click: function(el) {\n                alert(el.innerHTML);\n            },\n            boards: [{\n                    'id': '_todo',\n                    'title': 'To Do',\n                    'class': 'light-primary',\n                    'dragTo': ['_working'],\n                    'item': [{\n                            'title': 'My Task Test',\n                            'class': 'primary'\n                        },\n                        {\n                            'title': 'Buy Milk',\n                            'class': 'primary'\n                        }\n                    ]\n                },\n                {\n                    'id': '_working',\n                    'title': 'Working',\n                    'class': 'light-warning',\n                    'item': [{\n                            'title': 'Do Something!',\n                            'class': 'warning'\n                        },\n                        {\n                            'title': 'Run?',\n                            'class': 'warning'\n                        }\n                    ]\n                },\n                {\n                    'id': '_done',\n                    'title': 'Done',\n                    'class': 'light-success',\n                    'dragTo': ['_working'],\n                    'item': [{\n                            'title': 'All right',\n                            'class': 'success'\n                        },\n                        {\n                            'title': 'Ok!',\n                            'class': 'success'\n                        }\n                    ]\n                },\n                {\n                    'id': '_notes',\n                    'title': 'Notes',\n                    'class': 'light-danger',\n                    'item': [{\n                            'title': 'Warning Task',\n                            'class': 'danger'\n                        },\n                        {\n                            'title': 'Do not enter',\n                            'class': 'danger'\n                        }\n                    ]\n                }\n            ]\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleRestricted();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTJKanbanDemoRestricted.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/jkanban/restricted.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/jkanban/restricted.js"]();
/******/ 	
/******/ })()
;