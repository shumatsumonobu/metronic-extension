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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/jstree/customicons.js":
/*!*******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/jstree/customicons.js ***!
  \*******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTJSTreeCustomIcons = function() {\n    // Private functions\n    var exampleCustomIcons = function() {\n        $('#kt_docs_jstree_customicons').jstree({\n            \"core\" : {\n                \"themes\" : {\n                    \"responsive\": false\n                }\n            },\n            \"types\" : {\n                \"default\" : {\n                    \"icon\" : \"ki-outline ki-folder text-warning\"\n                },\n                \"file\" : {\n                    \"icon\" : \"ki-outline ki-file  text-warning\"\n                }\n            },\n            \"plugins\": [\"types\"]\n        });\n\n        // handle link clicks in tree nodes(support target=\"_blank\" as well)\n        $('#kt_docs_jstree_customicons').on('select_node.jstree', function(e,data) {\n            var link = $('#' + data.selected).find('a');\n            if (link.attr(\"href\") != \"#\" && link.attr(\"href\") != \"javascript:;\" && link.attr(\"href\") != \"\") {\n                if (link.attr(\"target\") == \"_blank\") {\n                    link.attr(\"href\").target = \"_blank\";\n                }\n                document.location.href = link.attr(\"href\");\n                return false;\n            }\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleCustomIcons();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTJSTreeCustomIcons.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/jstree/customicons.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/jstree/customicons.js"]();
/******/ 	
/******/ })()
;