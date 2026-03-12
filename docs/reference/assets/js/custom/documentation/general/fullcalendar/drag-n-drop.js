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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/drag-n-drop.js":
/*!*************************************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/drag-n-drop.js ***!
  \*************************************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTGeneralFullCalendarDragDemos = function () {\n    // Private functions\n\n    var exampleDrag = function () {\n        // Initialize the external events -- for more info please visit the official site: https://fullcalendar.io/demos\n        var containerEl = document.getElementById('kt_docs_fullcalendar_events_list');\n        new FullCalendar.Draggable(containerEl, {\n          itemSelector: '.fc-event',\n          eventData: function(eventEl) {\n            return {\n              title: eventEl.innerText.trim()\n            }\n          }\n        });\n    \n        // initialize the calendar -- for more info please visit the official site: https://fullcalendar.io/demos\n        var calendarEl = document.getElementById('kt_docs_fullcalendar_drag');\n        var calendar = new FullCalendar.Calendar(calendarEl, {\n          headerToolbar: {\n            left: 'prev,next today',\n            center: 'title',\n            right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'\n          },\n          editable: true,\n          droppable: true, // this allows things to be dropped onto the calendar\n          drop: function(arg) {\n            // is the \"remove after drop\" checkbox checked?\n            if (document.getElementById('drop-remove').checked) {\n              // if so, remove the element from the \"Draggable Events\" list\n              arg.draggedEl.parentNode.removeChild(arg.draggedEl);\n            }\n          }\n        });\n\n        calendar.render();\n    }\n\n    return {\n        // Public Functions\n        init: function () {\n            exampleDrag();\n        }\n    };\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n    KTGeneralFullCalendarDragDemos.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/drag-n-drop.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/fullcalendar/drag-n-drop.js"]();
/******/ 	
/******/ })()
;