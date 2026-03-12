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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/basic.js":
/*!*******************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/basic.js ***!
  \*******************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTVisTimelineBasic = function () {\n    // Private functions\n    var exampleBasic = function () {\n        // DOM element where the Timeline will be attached\n        var container = document.getElementById(\"kt_docs_vistimeline_basic\");\n\n        // Create a DataSet (allows two way data-binding)\n        var items = new vis.DataSet([\n            { id: 1, content: \"item 1\", start: \"2021-04-20\" },\n            { id: 2, content: \"item 2\", start: \"2021-04-14\" },\n            { id: 3, content: \"item 3\", start: \"2021-04-18\" },\n            { id: 4, content: \"item 4\", start: \"2021-04-16\", end: \"2021-04-19\" },\n            { id: 5, content: \"item 5\", start: \"2021-04-25\" },\n            { id: 6, content: \"item 6\", start: \"2021-04-27\", type: \"point\" },\n        ]);\n\n        // Configuration for the Timeline\n        var options = {};\n\n        // Create a Timeline\n        var timeline = new vis.Timeline(container, items, options);\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleBasic();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTVisTimelineBasic.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/basic.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/basic.js"]();
/******/ 	
/******/ })()
;