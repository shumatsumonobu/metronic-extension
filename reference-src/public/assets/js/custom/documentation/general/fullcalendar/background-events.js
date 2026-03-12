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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/background-events.js":
/*!*******************************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/background-events.js ***!
  \*******************************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralFullCalendarEventsDemos = function() {\n\t// Private functions\n\n\tvar exampleBackgroundEvents = function() {\n\t\t// Define colors\n\t\tvar green = KTUtil.getCssVariableValue('--bs-active-success');\n\t\tvar red = KTUtil.getCssVariableValue('--bs-active-danger');\n\n\t\t// Initialize Fullcalendar -- for more info please visit the official site: https://fullcalendar.io/demos\n\t\tvar calendarEl = document.getElementById('kt_docs_fullcalendar_background_events');\n\n\t\tvar calendar = new FullCalendar.Calendar(calendarEl, {\n\t\t\theaderToolbar: {\n\t\t\t\tleft: 'prev,next today',\n\t\t\t\tcenter: 'title',\n\t\t\t\tright: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth'\n\t\t\t},\n\t\t\tinitialDate: '2020-09-12',\n\t\t\tnavLinks: true, // can click day/week names to navigate views\n\t\t\tbusinessHours: true, // display business hours\n\t\t\teditable: true,\n\t\t\tselectable: true,\n\t\t\tevents: [{\n\t\t\t\t\ttitle: 'Business Lunch',\n\t\t\t\t\tstart: '2020-09-03T13:00:00',\n\t\t\t\t\tconstraint: 'businessHours'\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\ttitle: 'Meeting',\n\t\t\t\t\tstart: '2020-09-13T11:00:00',\n\t\t\t\t\tconstraint: 'availableForMeeting', // defined below\n\t\t\t\t\tcolor: green\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\ttitle: 'Conference',\n\t\t\t\t\tstart: '2020-09-18',\n\t\t\t\t\tend: '2020-09-20'\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\ttitle: 'Party',\n\t\t\t\t\tstart: '2020-09-29T20:00:00'\n\t\t\t\t},\n\n\t\t\t\t// areas where \"Meeting\" must be dropped\n\t\t\t\t{\n\t\t\t\t\tgroupId: 'availableForMeeting',\n\t\t\t\t\tstart: '2020-09-11',\n\t\t\t\t\tend: '2020-09-11',\n\t\t\t\t\tdisplay: 'background',\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\tgroupId: 'availableForMeeting',\n\t\t\t\t\tstart: '2020-09-13',\n\t\t\t\t\tend: '2020-09-13',\n\t\t\t\t\tdisplay: 'background',\n\t\t\t\t},\n\n\t\t\t\t// red areas where no events can be dropped\n\t\t\t\t{\n\t\t\t\t\tstart: '2020-09-24',\n\t\t\t\t\tend: '2020-09-28',\n\t\t\t\t\toverlap: false,\n\t\t\t\t\tdisplay: 'background',\n\t\t\t\t\tcolor: red\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\tstart: '2020-09-06',\n\t\t\t\t\tend: '2020-09-08',\n\t\t\t\t\toverlap: false,\n\t\t\t\t\tdisplay: 'background',\n\t\t\t\t\tcolor: red\n\t\t\t\t}\n\t\t\t]\n\t\t});\n\n\t\tcalendar.render();\n\t}\n\n\treturn {\n\t\t// Public Functions\n\t\tinit: function() {\n\t\t\texampleBackgroundEvents();\n\t\t}\n\t};\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function() {\n\tKTGeneralFullCalendarEventsDemos.init();\n});\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/background-events.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/background-events.js"]();
/******/ 	
/******/ })()
;