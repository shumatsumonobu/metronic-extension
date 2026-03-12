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

/***/ "../../../themes/docs/html/src/js/custom/documentation/base/toasts.js":
/*!****************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/base/toasts.js ***!
  \****************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nconst KTBaseToastDemos = function () {\n    // Private functions\n    const exampleToggle = () => {\n        // Select elements\n        const button = document.getElementById('kt_docs_toast_toggle_button');\n        const toastElement = document.getElementById('kt_docs_toast_toggle');\n\n        // Get toast instance --- more info: https://getbootstrap.com/docs/5.1/components/toasts/#getinstance\n        const toast = bootstrap.Toast.getOrCreateInstance(toastElement);\n\n        // Handle button click\n        button.addEventListener('click', e => {\n            e.preventDefault();\n\n            // Toggle toast to show --- more info: https://getbootstrap.com/docs/5.1/components/toasts/#show\n            toast.show();\n        });\n    }\n\n    const exampleStack = () => {\n        // Select elements\n        const button = document.getElementById('kt_docs_toast_stack_button');\n        const container = document.getElementById('kt_docs_toast_stack_container');\n        const targetElement = document.querySelector('[data-kt-docs-toast=\"stack\"]'); // Use CSS class or HTML attr to avoid duplicating ids\n\n        // Remove base element markup\n        targetElement.parentNode.removeChild(targetElement);\n\n        // Handle button click\n        button.addEventListener('click', e => {\n            e.preventDefault();\n\n            // Create new toast element\n            const newToast = targetElement.cloneNode(true);\n            container.append(newToast);\n\n            // Create new toast instance --- more info: https://getbootstrap.com/docs/5.1/components/toasts/#getorcreateinstance\n            const toast = bootstrap.Toast.getOrCreateInstance(newToast);\n\n            // Toggle toast to show --- more info: https://getbootstrap.com/docs/5.1/components/toasts/#show\n            toast.show();\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleToggle();\n            exampleStack();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTBaseToastDemos.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/base/toasts.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/base/toasts.js"]();
/******/ 	
/******/ })()
;