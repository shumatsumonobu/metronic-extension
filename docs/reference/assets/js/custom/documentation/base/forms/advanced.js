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

/***/ "../../../themes/docs/html/src/js/custom/documentation/base/forms/advanced.js":
/*!************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/base/forms/advanced.js ***!
  \************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTDocsAdvancedForms = function () {\n    // Private functions\n    var initShareInput = function () {\n        var button = document.querySelector('#kt_share_earn_link_copy_button');\n        var input = document.querySelector('#kt_share_earn_link_input');\n        var clipboard = new ClipboardJS(button);\n\n        if (!clipboard) {\n            return;\n        }\n\n        //  Copy text to clipboard. For more info check the plugin's documentation: https://clipboardjs.com/\n        clipboard.on('success', function (e) {\n            var buttonCaption = button.innerHTML;\n            //Add bgcolor\n            input.classList.add('bg-success');\n            input.classList.add('text-inverse-success');\n\n            button.innerHTML = 'Copied!';\n\n            setTimeout(function () {\n                button.innerHTML = buttonCaption;\n\n                // Remove bgcolor\n                input.classList.remove('bg-success');\n                input.classList.remove('text-inverse-success');\n            }, 3000);  // 3seconds\n\n            e.clearSelection();\n        });\n    }\n\n    const initInteractiveButtons = () => {\n        const options = document.querySelectorAll('[data-kt-docs-advanced-forms=\"interactive\"]');\n        const inputEl = document.querySelector('[name=\"interactive_amount\"]');\n        options.forEach(option => {\n            option.addEventListener('click', e => {\n                e.preventDefault();\n\n                inputEl.value = e.target.innerText;\n            });\n        });\n    }\n\n    const initInteractiveSlider = () => {\n        // Init budget slider\n        var budgetSlider = document.querySelector(\"#kt_docs_forms_advanced_interactive_slider\");\n        var budgetValue = document.querySelector(\"#kt_docs_forms_advanced_interactive_slider_label\");\n\n        noUiSlider.create(budgetSlider, {\n            start: [5],\n            connect: true,\n            range: {\n                \"min\": 1,\n                \"max\": 500\n            }\n        });\n\n        budgetSlider.noUiSlider.on(\"update\", function (values, handle) {\n            budgetValue.innerHTML = Math.round(values[handle]);\n            if (handle) {\n                budgetValue.innerHTML = Math.round(values[handle]);\n            }\n        });\n    }\n\n    // Public methods\n    return {\n        init: function () {\n            initShareInput();\n            initInteractiveButtons();\n            initInteractiveSlider();\n        }\n    }\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTDocsAdvancedForms.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/base/forms/advanced.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/base/forms/advanced.js"]();
/******/ 	
/******/ })()
;