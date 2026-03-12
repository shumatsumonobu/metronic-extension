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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/datatables/api.js":
/*!***************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/datatables/api.js ***!
  \***************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTDatatablesApi = function () {\n    // Private functions\n\n    var _initExample1 = function() {\n        var t = $(\"#kt_datatable_example_1\").DataTable();\n        var counter = 1;\n    \n        $(\"#kt_datatable_example_1_addrow\").on( \"click\", function () {\n            t.row.add( [\n                counter +\".1\",\n                counter +\".2\",\n                counter +\".3\",\n                counter +\".4\",\n                counter +\".5\",\n            ] ).draw( false );\n    \n            counter++;\n        } );\n    \n        // Automatically add a first row of data\n        $(\"#kt_datatable_example_1_addrow\").click();\n    }\n\n    var _initExample2 = function() {\n        var table = $(\"#kt_datatable_example_2\").DataTable({\n            columnDefs: [{\n                orderable: false,\n                targets: [1,2,3]\n            }]\n        });\n     \n        $(\"#kt_datatable_example_2_submit\").click( function() {\n            var data = table.$(\"input, select\").serialize();\n            alert(\n                \"The following data would have been submitted to the server: \\n\\n\"+\n                data.substr( 0, 120 )+\"...\"\n            );\n            return false;\n        });\n    }\n\n    // Public methods\n    return {\n        init: function () {\n            _initExample1();\n            _initExample2();\n        }\n    }\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTDatatablesApi.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/datatables/api.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/datatables/api.js"]();
/******/ 	
/******/ })()
;