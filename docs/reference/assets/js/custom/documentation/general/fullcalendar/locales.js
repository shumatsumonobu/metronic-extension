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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/locales.js":
/*!*********************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/locales.js ***!
  \*********************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralFullCalendarLocalesDemos = function () {\n    // Private functions\n\n    var examplelocales = function () {\n        // Define variables        \n        var initialLocaleCode = 'en';\n        var localeSelectorEl = document.getElementById('kt_docs_fullcalendar_locale_selector');\n        var calendarEl = document.getElementById('kt_docs_fullcalendar_locales');\n\n        // initialize the calendar -- for more info please visit the official site: https://fullcalendar.io/demos\n        var calendar = new FullCalendar.Calendar(calendarEl, {\n            headerToolbar: {\n                left: 'prev,next today',\n                center: 'title',\n                right: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth'\n            },\n            initialDate: '2020-09-12',\n            locale: initialLocaleCode,\n            buttonIcons: false, // show the prev/next text\n            weekNumbers: true,\n            navLinks: true, // can click day/week names to navigate views\n            editable: true,\n            dayMaxEvents: true, // allow \"more\" link when too many events\n            events: [\n                {\n                    title: 'All Day Event',\n                    start: '2020-09-01'\n                },\n                {\n                    title: 'Long Event',\n                    start: '2020-09-07',\n                    end: '2020-09-10'\n                },\n                {\n                    groupId: 999,\n                    title: 'Repeating Event',\n                    start: '2020-09-09T16:00:00'\n                },\n                {\n                    groupId: 999,\n                    title: 'Repeating Event',\n                    start: '2020-09-16T16:00:00'\n                },\n                {\n                    title: 'Conference',\n                    start: '2020-09-11',\n                    end: '2020-09-13'\n                },\n                {\n                    title: 'Meeting',\n                    start: '2020-09-12T10:30:00',\n                    end: '2020-09-12T12:30:00'\n                },\n                {\n                    title: 'Lunch',\n                    start: '2020-09-12T12:00:00'\n                },\n                {\n                    title: 'Meeting',\n                    start: '2020-09-12T14:30:00'\n                },\n                {\n                    title: 'Happy Hour',\n                    start: '2020-09-12T17:30:00'\n                },\n                {\n                    title: 'Dinner',\n                    start: '2020-09-12T20:00:00'\n                },\n                {\n                    title: 'Birthday Party',\n                    start: '2020-09-13T07:00:00'\n                },\n                {\n                    title: 'Click for Google',\n                    url: 'http://google.com/',\n                    start: '2020-09-28'\n                }\n            ]\n        });\n\n        calendar.render();\n\n        // build the locale selector's options\n        calendar.getAvailableLocaleCodes().forEach(function (localeCode) {\n            var optionEl = document.createElement('option');\n            optionEl.value = localeCode;\n            optionEl.selected = localeCode == initialLocaleCode;\n            optionEl.innerText = localeCode;\n            localeSelectorEl.appendChild(optionEl);\n        });\n\n        // when the selected option changes, dynamically change the calendar option -- more info on Select2 on Change event: https://select2.org/programmatic-control/events\n        $(localeSelectorEl).on('change', function () {\n            if (this.value) {\n                calendar.setOption('locale', this.value);\n            }\n        });\n\n        calendar.render();\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            examplelocales();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTGeneralFullCalendarLocalesDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/locales.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/locales.js"]();
/******/ 	
/******/ })()
;