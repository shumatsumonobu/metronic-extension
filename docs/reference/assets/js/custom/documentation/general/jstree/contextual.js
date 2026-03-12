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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/jstree/contextual.js":
/*!******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/jstree/contextual.js ***!
  \******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTJSTreeContextual = function() {\n    // Private functions\n    var exampleContextual = function() {\n        $(\"#kt_docs_jstree_contextual\").jstree({\n            \"core\" : {\n                \"themes\" : {\n                    \"responsive\": false\n                },\n                // so that create works\n                \"check_callback\" : true,\n                'data': [{\n                        \"text\": \"Parent Node\",\n                        \"children\": [{\n                            \"text\": \"Initially selected\",\n                            \"state\": {\n                                \"selected\": true\n                            }\n                        }, {\n                            \"text\": \"Custom Icon\",\n                            \"icon\": \"ki-solid ki-calendar text-danger fs-4\"\n                        }, {\n                            \"text\": \"Initially open\",\n                            \"icon\" : \"ki-solid ki-folder text-success\",\n                            \"state\": {\n                                \"opened\": true\n                            },\n                            \"children\": [\n                                {\"text\": \"Another node\", \"icon\" : \"ki-solid ki-file text-waring\"}\n                            ]\n                        }, {\n                            \"text\": \"Another Custom Icon\",\n                            \"icon\": \"ki-solid ki-user text-warning fs-4\"\n                        }, {\n                            \"text\": \"Disabled Node\",\n                            \"icon\": \"ki-solid ki-check text-success\",\n                            \"state\": {\n                                \"disabled\": true\n                            }\n                        }, {\n                            \"text\": \"Sub Nodes\",\n                            \"icon\": \"ki-solid ki-folder text-danger\",\n                            \"children\": [\n                                {\"text\": \"Item 1\", \"icon\" : \"ki-solid ki-file text-waring\"},\n                                {\"text\": \"Item 2\", \"icon\" : \"ki-solid ki-file text-success\"},\n                                {\"text\": \"Item 3\", \"icon\" : \"ki-solid ki-file text-default\"},\n                                {\"text\": \"Item 4\", \"icon\" : \"ki-solid ki-file text-danger\"},\n                                {\"text\": \"Item 5\", \"icon\" : \"ki-solid ki-file text-info\"}\n                            ]\n                        }]\n                    },\n                    \"Another Node\"\n                ]\n            },\n            \"types\" : {\n                \"default\" : {\n                    \"icon\" : \"ki-solid ki-folder text-primary\"\n                },\n                \"file\" : {\n                    \"icon\" : \"ki-solid ki-file text-primary\"\n                }\n            },\n            \"state\" : { \"key\" : \"demo2\" },\n            \"plugins\" : [ \"contextmenu\", \"state\", \"types\" ]\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleContextual();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTJSTreeContextual.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/jstree/contextual.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/jstree/contextual.js"]();
/******/ 	
/******/ })()
;