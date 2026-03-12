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

/***/ "../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/basic.js":
/*!****************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/basic.js ***!
  \****************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTFlotDemoBasic = function () {\n    // Private functions\n    var exampleBasic = function () {\n        var data = [];\n        var totalPoints = 250;\n\n        // random data generator for plot charts\n\n        function getRandomData() {\n            if (data.length > 0) data = data.slice(1);\n            // do a random walk\n            while (data.length < totalPoints) {\n                var prev = data.length > 0 ? data[data.length - 1] : 50;\n                var y = prev + Math.random() * 10 - 5;\n                if (y < 0) y = 0;\n                if (y > 100) y = 100;\n                data.push(y);\n            }\n            // zip the generated y values with the x values\n            var res = [];\n            for (var i = 0; i < data.length; ++i) {\n                res.push([i, data[i]]);\n            }\n\n            return res;\n        }\n\n        var d1 = [];\n        for (var i = 0; i < Math.PI * 2; i += 0.25)\n            d1.push([i, Math.sin(i)]);\n\n        var d2 = [];\n        for (var i = 0; i < Math.PI * 2; i += 0.25)\n            d2.push([i, Math.cos(i)]);\n\n        var d3 = [];\n        for (var i = 0; i < Math.PI * 2; i += 0.1)\n            d3.push([i, Math.tan(i)]);\n\n        $.plot($(\"#kt_docs_flot_basic\"), [{\n            label: \"sin(x)\",\n            data: d1,\n            lines: {\n                lineWidth: 1,\n            },\n            shadowSize: 0\n        }, {\n            label: \"cos(x)\",\n            data: d2,\n            lines: {\n                lineWidth: 1,\n            },\n            shadowSize: 0\n        }, {\n            label: \"tan(x)\",\n            data: d3,\n            lines: {\n                lineWidth: 1,\n            },\n            shadowSize: 0\n        }], {\n            colors: [KTUtil.getCssVariableValue('--bs-success'), KTUtil.getCssVariableValue('--bs-primary'), KTUtil.getCssVariableValue('--bs-danger')],\n            series: {\n                lines: {\n                    show: true,\n                },\n                points: {\n                    show: true,\n                    fill: true,\n                    radius: 3,\n                    lineWidth: 1\n                }\n            },\n            xaxis: {\n                tickColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n                ticks: [0, [Math.PI / 2, \"\\u03c0/2\"],\n                    [Math.PI, \"\\u03c0\"],\n                    [Math.PI * 3 / 2, \"3\\u03c0/2\"],\n                    [Math.PI * 2, \"2\\u03c0\"]\n                ]\n            },\n            yaxis: {\n                tickColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n                ticks: 10,\n                min: -2,\n                max: 2\n            },\n            grid: {\n                borderColor: KTUtil.getCssVariableValue('--bs-gray-300'),\n                borderWidth: 1\n            }\n        });\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleBasic();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTFlotDemoBasic.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/basic.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/charts/flotcharts/basic.js"]();
/******/ 	
/******/ })()
;