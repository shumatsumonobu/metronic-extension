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

/***/ "../../../themes/docs/html/src/js/custom/documentation/base/page-loading.js":
/*!**********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/base/page-loading.js ***!
  \**********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTBasePageLoadingDemos = function() {\n    // Private functions\n    var exampleBasic = function(element) {\n        // Toggle \n        const button = document.querySelector(\"#kt_page_loading_basic\");\n\n        // Handle toggle click event\n        button.addEventListener(\"click\", function() {\n\t\t\t// Populate the page loading element dynamically(optionally it can be appended to body in advance)\n\t\t\tconst loadingEl = document.createElement(\"div\");\n\t\t\tdocument.body.prepend(loadingEl);\n\t\t\tloadingEl.classList.add(\"page-loader\");\n\t\t\tloadingEl.innerHTML = `\n\t\t\t\t<span class=\"spinner-border text-primary\" role=\"status\">\n\t\t\t\t\t<span class=\"visually-hidden\">Loading...</span>\n\t\t\t\t</span>\n\t\t\t`;\t\n\n\t\t\t// Show page loading\n            KTApp.showPageLoading();\n\n            // Hide after 3 seconds\n            setTimeout(function() {\n                KTApp.hidePageLoading();\n\t\t\t\tloadingEl.remove();\n            }, 3000);\n        });\n    }\n\n\tvar exampleMessage = function(element) {\n        // Toggle \n        const button = document.querySelector(\"#kt_page_loading_message\");\n\n        // Handle toggle click event\n        button.addEventListener(\"click\", function() {\n\t\t\t// Populate the page loading element dynamically(optionally it can be appended to body in advance)\n\t\t\tconst loadingEl = document.createElement(\"div\");\n\t\t\tdocument.body.prepend(loadingEl);\n\t\t\tloadingEl.classList.add(\"page-loader\");\n\t\t\tloadingEl.classList.add(\"flex-column\");\t\t\t\n\t\t\tloadingEl.innerHTML = `\n\t\t\t\t<span class=\"spinner-border text-primary\" role=\"status\"></span>\n\t\t\t\t<span class=\"text-muted fs-6 fw-semibold mt-5\">Loading...</span>\n\t\t\t`;\t\n\n\t\t\t// Show page loading\n            KTApp.showPageLoading();\n\n            // Hide after 3 seconds\n            setTimeout(function() {\n                KTApp.hidePageLoading();\n\t\t\t\tloadingEl.remove();\n            }, 3000);\n        });\n    }\n\n\tvar exampleOverlay = function(element) {\n        // Toggle \n        const button = document.querySelector(\"#kt_page_loading_overlay\");\n\n        // Handle toggle click event\n        button.addEventListener(\"click\", function() {\n\t\t\t// Populate the page loading element dynamically(optionally it can be appended to body in advance)\n\t\t\tconst loadingEl = document.createElement(\"div\");\n\t\t\tdocument.body.prepend(loadingEl);\n\t\t\tloadingEl.classList.add(\"page-loader\");\n\t\t\tloadingEl.classList.add(\"flex-column\");\n\t\t\tloadingEl.classList.add(\"bg-dark\");\t\t\t\n\t\t\tloadingEl.classList.add(\"bg-opacity-25\");\t\t\t\n\t\t\tloadingEl.innerHTML = `\n\t\t\t\t<span class=\"spinner-border text-primary\" role=\"status\"></span>\n\t\t\t\t<span class=\"text-gray-800 fs-6 fw-semibold mt-5\">Loading...</span>\n\t\t\t`;\t\n\n\t\t\t// Show page loading\n            KTApp.showPageLoading();\n\n            // Hide after 3 seconds\n            setTimeout(function() {\n                KTApp.hidePageLoading();\n\t\t\t\tloadingEl.remove();\n            }, 3000);\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function(element) {\n            exampleBasic();\n\t\t\texampleMessage();\n\t\t\texampleOverlay();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTBasePageLoadingDemos.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/base/page-loading.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/base/page-loading.js"]();
/******/ 	
/******/ })()
;