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

/***/ "../../../themes/docs/html/src/js/custom/documentation/editors/quill/autosave.js":
/*!***************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/editors/quill/autosave.js ***!
  \***************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFormsQuillAutosave = function () {\n    // Private functions\n    var exampleAutosave = function () {\n        var Delta = Quill.import('delta');\n        var quill = new Quill('#kt_docs_quill_autosave', {\n            modules: {\n                toolbar: true\n            },\n            placeholder: 'Type your text here...',\n            theme: 'snow'\n        });\n\n        // Store accumulated changes\n        var change = new Delta();\n        quill.on('text-change', function (delta) {\n            change = change.compose(delta);\n        });\n\n        // Save periodically\n        setInterval(function () {\n            if (change.length() > 0) {\n                console.log('Saving changes', change);\n                /*\n                Send partial changes\n                $.post('/your-endpoint', {\n                partial: JSON.stringify(change)\n                });\n\n                Send entire document\n                $.post('/your-endpoint', {\n                doc: JSON.stringify(quill.getContents())\n                });\n                */\n                change = new Delta();\n            }\n        }, 5 * 1000);\n\n        // Check for unsaved data\n        window.onbeforeunload = function () {\n            if (change.length() > 0) {\n                return 'There are unsaved changes. Are you sure you want to leave?';\n            }\n        }\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleAutosave();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFormsQuillAutosave.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/editors/quill/autosave.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/editors/quill/autosave.js"]();
/******/ 	
/******/ })()
;