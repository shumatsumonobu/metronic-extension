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

/***/ "../../../themes/docs/html/src/js/custom/documentation/editors/ckeditor/document.js":
/*!******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/editors/ckeditor/document.js ***!
  \******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsCKEditorDocument = function () {\n    // Private functions\n    var exampleDocument = function () {\n        DecoupledEditor\n            .create(document.querySelector('#kt_docs_ckeditor_document'))\n            .then(editor => {\n                const toolbarContainer = document.querySelector('#kt_docs_ckeditor_document_toolbar');\n\n                toolbarContainer.appendChild(editor.ui.view.toolbar.element);\n            })\n            .catch(error => {\n                console.error(error);\n            });\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleDocument();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFormsCKEditorDocument.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/editors/ckeditor/document.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/editors/ckeditor/document.js"]();
/******/ 	
/******/ })()
;