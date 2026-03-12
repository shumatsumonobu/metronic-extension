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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/search/responsive.js":
/*!******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/search/responsive.js ***!
  \******************************************************************************************/
/***/ ((module) => {

eval("\n\n// Class definition\nvar KTGeneralSearchResponsiveDemos = function() {\n    // Private variables\n    var element;\n    var recentlyViewedElement;\n    var resultsElement;\n    var wrapperElement;\n    var emptyElement;\n    var preferencesElement;\n    var preferencesShowElement;\n    var preferencesDismissElement;\n    var searchObject;\n\n    // Private functions\n    var processs = function(search) {\n        var timeout = setTimeout(function() {\n            var number = KTUtil.getRandomInt(1, 3);\n\n            // Hide recently viewed\n            recentlyViewedElement.classList.add('d-none');\n\n            if (number === 3) {\n                // Hide results\n                resultsElement.classList.add('d-none');\n                // Show empty message \n                emptyElement.classList.remove('d-none');\n            } else {\n                // Show results\n                resultsElement.classList.remove('d-none');\n                // Hide empty message \n                emptyElement.classList.add('d-none');\n            }                  \n\n            // Complete search\n            search.complete();\n        }, 1500);\n    }\n\n    var clear = function(search) {\n        // Show recently viewed\n        recentlyViewedElement.classList.remove('d-none');\n        // Hide results\n        resultsElement.classList.add('d-none');\n        // Hide empty message \n        emptyElement.classList.add('d-none');\n    }    \n\n    // Public methods\n\treturn {\n\t\tinit: function() {\n            // Elements\n            element = document.querySelector('#kt_docs_search_handler_responsive');\n\n            if (!element) {\n                return;\n            }\n\n            wrapperElement = element.querySelector('[data-kt-search-element=\"wrapper\"]');\n            recentlyViewedElement = element.querySelector('[data-kt-search-element=\"recently-viewed\"]');\n            resultsElement = element.querySelector('[data-kt-search-element=\"results\"]');\n            emptyElement = element.querySelector('[data-kt-search-element=\"empty\"]');\n            preferencesElement = element.querySelector('[data-kt-search-element=\"preferences\"]');\n            preferencesShowElement = element.querySelector('[data-kt-search-element=\"preferences-show\"]');\n            preferencesDismissElement = element.querySelector('[data-kt-search-element=\"preferences-dismiss\"]');\n            \n            // Initialize search handler\n            searchObject = new KTSearch(element);\n\n            // Search handler\n            searchObject.on('kt.search.process', processs);\n\n            // Clear handler\n            searchObject.on('kt.search.clear', clear);\n\n            // Preference show handler\n            preferencesShowElement.addEventListener('click', function() {\n                wrapperElement.classList.add('d-none');\n                preferencesElement.classList.remove('d-none');\n            });\n\n            // Preference dismiss handler\n            preferencesDismissElement.addEventListener('click', function() {\n                wrapperElement.classList.remove('d-none');\n                preferencesElement.classList.add('d-none');\n            });\n\t\t}\n\t};\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTGeneralSearchResponsiveDemos.init();\n});\n\n// Webpack support\nif ( true && typeof module.exports !== 'undefined') {\n    module.exports = KTGeneralSearchResponsiveDemos;\n}\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/search/responsive.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("../../../themes/docs/html/src/js/custom/documentation/general/search/responsive.js");
/******/ 	
/******/ })()
;