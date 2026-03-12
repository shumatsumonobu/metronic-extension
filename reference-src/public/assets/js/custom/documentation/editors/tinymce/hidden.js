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

/***/ "../../../themes/docs/html/src/js/custom/documentation/editors/tinymce/hidden.js":
/*!***************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/editors/tinymce/hidden.js ***!
  \***************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsTinyMCEHidden = function() {\n    // Private functions\n    var exampleHidden = function() {\n        tinymce.init({\n            selector: '#kt_docs_tinymce_hidden',\n            menubar: false,\n            height : \"480\",\n            toolbar: ['styleselect fontselect fontsizeselect',\n                'undo redo | cut copy paste | bold italic | link image | alignleft aligncenter alignright alignjustify',\n                'bullist numlist | outdent indent | blockquote subscript superscript | advlist | autolink | lists charmap | print preview |  code'],\n            plugins : 'advlist autolink link image lists charmap print preview code'\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function() {\n            exampleHidden();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTFormsTinyMCEHidden.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/editors/tinymce/hidden.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/editors/tinymce/hidden.js"]();
/******/ 	
/******/ })()
;