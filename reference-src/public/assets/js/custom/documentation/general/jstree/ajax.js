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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/jstree/ajax.js":
/*!************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/jstree/ajax.js ***!
  \************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTJSTreeAjax = function() {\n    // Private functions\n    var exampleAjax = function() {\n        $(\"#kt_docs_jstree_ajax\").jstree({\n            \"core\": {\n                \"themes\": {\n                    \"responsive\": false\n                },\n                // so that create works\n                \"check_callback\": true,\n                'data': {\n                    'url': function(node) {\n                        return 'https://preview.keenthemes.com/api/jstree/ajax_data.php'; // Demo API endpoint -- Replace this URL with your set endpoint\n                    },\n                    'data': function(node) {\n                        return {\n                            'parent': node.id\n                        };\n                    }\n                }\n            },\n            \"types\": {\n                \"default\": {\n                    \"icon\": \"ki-outline ki-folder text-primary\"\n                },\n                \"file\": {\n                    \"icon\": \"ki-outline ki-file text-primary\"\n                }\n            },\n            \"state\": {\n                \"key\": \"demo3\"\n            },\n            \"plugins\": [\"dnd\", \"state\", \"types\"]\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleAjax();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTJSTreeAjax.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/jstree/ajax.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/jstree/ajax.js"]();
/******/ 	
/******/ })()
;