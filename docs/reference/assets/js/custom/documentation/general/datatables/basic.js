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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/datatables/basic.js":
/*!*****************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/datatables/basic.js ***!
  \*****************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTDatatablesBasic = function () {\n    // Private functions\n\n    var initZeroConfiguration = function() {\n        $(\"#kt_datatable_zero_configuration\").DataTable();\n    }\n\n    var initVerticalScroll = function() {\n        $(\"#kt_datatable_vertical_scroll\").DataTable({\n            \"scrollY\":        \"500px\",\n            \"scrollCollapse\": true,\n            \"paging\":         false,\n            \"columnDefs\": [{\n                orderable: false,\n                targets: [0, 1, 2, 3]\n            }],\n            \"dom\":   \"<'table-responsive'tr>\" \n        });\n    }\n\n    var initHorizontalScroll = function() {\n        $(\"#kt_datatable_horizontal_scroll\").DataTable({\n            \"scrollX\": true\n        });\n    }\n\n    var initBothScrolls = function() {\n        $(\"#kt_datatable_both_scrolls\").DataTable({\n            \"scrollY\": 300,\n            \"scrollX\": true\n        });\n    }  \n\n    var initFixedColumns = function() {\n        $(\"#kt_datatable_fixed_columns\").DataTable({\n            scrollY:        \"300px\",\n            scrollX:        true,\n            scrollCollapse: true,\n            fixedColumns:   {\n                left: 2\n            }\n        });\n    }\n\n    // Public methods\n    return {\n        init: function () {\n            initZeroConfiguration();\n            initVerticalScroll();\n            initHorizontalScroll();\n            initBothScrolls();\n            initFixedColumns();\n        }\n    }\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n    KTDatatablesBasic.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/datatables/basic.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/datatables/basic.js"]();
/******/ 	
/******/ })()
;