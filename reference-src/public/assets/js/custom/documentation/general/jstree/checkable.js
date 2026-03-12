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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/jstree/checkable.js":
/*!*****************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/jstree/checkable.js ***!
  \*****************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTJSTreeCheckable = function() {\n    // Private functions\n    var exampleCheckable = function() {\n        $('#kt_docs_jstree_checkable').jstree({\n            'plugins': [\"wholerow\", \"checkbox\", \"types\"],\n            'core': {\n                \"themes\" : {\n                    \"responsive\": false\n                },\n                'data': [{\n                        \"text\": \"Same but with checkboxes\",\n                        \"children\": [{\n                            \"text\": \"initially selected\",\n                            \"state\": {\n                                \"selected\": true\n                            }\n                        }, {\n                            \"text\": \"custom icon\",\n                            \"icon\": \"ki-solid ki-timer text-danger\"\n                        }, {\n                            \"text\": \"initially open\",\n                            \"icon\" : \"ki-solid ki-folder text-default\",\n                            \"state\": {\n                                \"opened\": true\n                            },\n                            \"children\": [\"Another node\"]\n                        }, {\n                            \"text\": \"custom icon\",\n                            \"icon\": \"ki-solid ki-timer text-waring\"\n                        }, {\n                            \"text\": \"disabled node\",\n                            \"icon\": \"ki-solid ki-check text-success\",\n                            \"state\": {\n                                \"disabled\": true\n                            }\n                        }]\n                    },\n                    \"And wholerow selection\"\n                ]\n            },\n            \"types\" : {\n                \"default\" : {\n                    \"icon\" : \"ki-solid ki-folder text-warning\"\n                },\n                \"file\" : {\n                    \"icon\" : \"ki-solid ki-file  text-warning\"\n                }\n            },\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleCheckable();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTJSTreeCheckable.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/jstree/checkable.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/jstree/checkable.js"]();
/******/ 	
/******/ })()
;