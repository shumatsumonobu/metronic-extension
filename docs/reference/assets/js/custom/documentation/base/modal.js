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

/***/ "../../../themes/docs/html/src/js/custom/documentation/base/modal.js":
/*!***************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/base/modal.js ***!
  \***************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTDocsModal = function () {\n    // Shared variables\n    var element;\n\n    // Private functions\n    const initDraggableModal = () => {\n        // Make the DIV element draggable:\n        dragElement(element);\n\n        function dragElement(elmnt) {\n            var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;\n            if (elmnt.querySelector('.modal-content')) {\n                // if present, the modal container is where you move the DIV from:\n                elmnt.querySelector('.modal-content').onmousedown = dragMouseDown;\n            } else {\n                // otherwise, move the DIV from anywhere inside the DIV:\n                elmnt.onmousedown = dragMouseDown;\n            }\n\n            function dragMouseDown(e) {\n                e = e || window.event;\n                // get the mouse cursor position at startup:\n                pos3 = e.clientX;\n                pos4 = e.clientY;\n                document.onmouseup = closeDragElement;\n                // call a function whenever the cursor moves:\n                document.onmousemove = elementDrag;\n            }\n\n            function elementDrag(e) {\n                e = e || window.event;\n                // calculate the new cursor position:\n                pos1 = pos3 - e.clientX;\n                pos2 = pos4 - e.clientY;\n                pos3 = e.clientX;\n                pos4 = e.clientY;\n                // set the element's new position:\n                elmnt.style.top = (elmnt.offsetTop - pos2) + \"px\";\n                elmnt.style.left = (elmnt.offsetLeft - pos1) + \"px\";\n            }\n\n            function closeDragElement() {\n                // stop moving when mouse button is released:\n                document.onmouseup = null;\n                document.onmousemove = null;\n            }\n        }\n    }\n\n    // Public methods\n    return {\n        init: function () {\n            // Elements\n            element = document.querySelector('#kt_modal_3');\n\n            if (!element) {\n                return;\n            }\n\n            initDraggableModal();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTDocsModal.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/base/modal.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/base/modal.js"]();
/******/ 	
/******/ })()
;