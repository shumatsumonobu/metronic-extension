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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/interaction.js":
/*!*************************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/interaction.js ***!
  \*************************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTVisTimelineInteraction = function () {\n    // Private functions\n    var exampleInteraction = function () {\n        // create a dataset with items\n        // we specify the type of the fields `start` and `end` here to be strings\n        // containing an ISO date. The fields will be outputted as ISO dates\n        // automatically getting data from the DataSet via items.get().\n        var items = new vis.DataSet({\n            type: { start: \"ISODate\", end: \"ISODate\" },\n        });\n\n        // add items to the DataSet\n        items.add([\n            { id: 1, content: \"item 1<br>start\", start: \"2021-01-23\" },\n            { id: 2, content: \"item 2\", start: \"2021-01-18\" },\n            { id: 3, content: \"item 3\", start: \"2021-01-21\" },\n            { id: 4, content: \"item 4\", start: \"2021-01-19\", end: \"2021-01-24\" },\n            { id: 5, content: \"item 5\", start: \"2021-01-28\", type: \"point\" },\n            { id: 6, content: \"item 6\", start: \"2021-01-26\" },\n        ]);\n\n        var container = document.getElementById(\"kt_docs_vistimeline_interaction\");\n        var options = {\n            start: \"2021-01-10\",\n            end: \"2021-02-10\",\n            editable: true,\n            showCurrentTime: true,\n        };\n\n        var timeline = new vis.Timeline(container, items, options);\n\n        // Handle buttons\n        document.getElementById(\"window1\").onclick = function () {\n            timeline.setWindow(\"2021-01-01\", \"2021-04-01\");\n        };\n        document.getElementById(\"fit\").onclick = function () {\n            timeline.fit();\n        };\n        document.getElementById(\"select\").onclick = function () {\n            timeline.setSelection([5, 6], {\n                focus: true,\n            });\n        };\n        document.getElementById(\"focus1\").onclick = function () {\n            timeline.focus(2);\n        };\n        document.getElementById(\"moveTo\").onclick = function () {\n            timeline.moveTo(\"2021-02-01\");\n        };\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleInteraction();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTVisTimelineInteraction.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/interaction.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/vis-timeline/interaction.js"]();
/******/ 	
/******/ })()
;