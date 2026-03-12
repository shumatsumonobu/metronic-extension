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

/***/ "../../../themes/docs/html/src/js/custom/documentation/forms/multiselectsplitter.js":
/*!******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/forms/multiselectsplitter.js ***!
  \******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsMultiselectsplitterDemos = function() {\n    // Private functions\n    var example1 = function() {\n        $(\"#kt_multiselectsplitter_example_1\").multiselectsplitter();\n    }\n\n    var example2 = function() {\n        $('#kt_multiselectsplitter_example_2').multiselectsplitter({\n    \t\tselectSize: 7,\n            clearOnFirstChange: true,\n    \t\tgroupCounter: true\n        });\n    }\n\n    var example3 = function() {\n        $('#kt_multiselectsplitter_example_3').multiselectsplitter({\n    \t\tgroupCounter: true,\n            maximumSelected: 2\n        });\n    }\n\n    var example4 = function() {\n        $('#kt_multiselectsplitter_example_4').multiselectsplitter({\n    \t\tgroupCounter: true,\n            maximumSelected: 3,\n            onlySameGroup: true\n        });\n    }\n\n    var example5 = function() {\n        $('#kt_multiselectsplitter_example_5').multiselectsplitter({\n    \t\tsize: 6,\n    \t\tgroupCounter: true,\n            maximumSelected: 2,\n            maximumAlert: function(maximumSelected) {\n                alert(\"You choose \" + ( maximumSelected + 1 ) + \" options. Are you crazy ?\");\n            },\n            createFirstSelect: function (label, $originalSelect) { \n                return \"<option class=\\\"text-success\\\">prefix - \" + label + \"</option>\";\n            },\n            createSecondSelect: function (label, $firstSelect) { \n                return \"<option class=\\\"text-danger\\\"> ??? </option>\";\n            }\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            example1();\n            example2();\n            example3();\n            example4();\n            example5();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTFormsMultiselectsplitterDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/forms/multiselectsplitter.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/forms/multiselectsplitter.js"]();
/******/ 	
/******/ })()
;