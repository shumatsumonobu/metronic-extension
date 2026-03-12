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

/***/ "../../../themes/docs/html/src/js/custom/documentation/general/cropper.js":
/*!********************************************************************************!*\
  !*** ../../../themes/docs/html/src/js/custom/documentation/general/cropper.js ***!
  \********************************************************************************/
/***/ (() => {

eval("\n\n// Class definition\nvar KTCropperDemo = function () {\n\n\t// Private functions\n\tvar initCropperDemo = function () {\n\t\tvar image = document.getElementById('image');\n\n\t\tvar options = {\n\t\t\tcrop: function (event) {\n\t\t\t\tdocument.getElementById('dataX').value = Math.round(event.detail.x);\n\t\t\t\tdocument.getElementById('dataY').value = Math.round(event.detail.y);\n\t\t\t\tdocument.getElementById('dataWidth').value = Math.round(event.detail.width);\n\t\t\t\tdocument.getElementById('dataHeight').value = Math.round(event.detail.height);\n\t\t\t\tdocument.getElementById('dataRotate').value = event.detail.rotate;\n\t\t\t\tdocument.getElementById('dataScaleX').value = event.detail.scaleX;\n\t\t\t\tdocument.getElementById('dataScaleY').value = event.detail.scaleY;\n\n\t\t\t\tvar lg = document.getElementById('cropper-preview-lg');\n\t\t\t\tlg.innerHTML = '';\n\t\t\t\tlg.appendChild(cropper.getCroppedCanvas({ width: 256, height: 160 }));\n\n\t\t\t\tvar md = document.getElementById('cropper-preview-md');\n\t\t\t\tmd.innerHTML = '';\n\t\t\t\tmd.appendChild(cropper.getCroppedCanvas({ width: 128, height: 80 }));\n\n\t\t\t\tvar sm = document.getElementById('cropper-preview-sm');\n\t\t\t\tsm.innerHTML = '';\n\t\t\t\tsm.appendChild(cropper.getCroppedCanvas({ width: 64, height: 40 }));\n\n\t\t\t\tvar xs = document.getElementById('cropper-preview-xs');\n\t\t\t\txs.innerHTML = '';\n\t\t\t\txs.appendChild(cropper.getCroppedCanvas({ width: 32, height: 20 }));\n\t\t\t},\n\t\t};\n\n\t\tvar cropper = new Cropper(image, options);\n\n\t\tvar buttons = document.getElementById('cropper-buttons');\n\t\tvar methods = buttons.querySelectorAll('[data-method]');\n\t\tmethods.forEach(function (button) {\n\t\t\tbutton.addEventListener('click', function (e) {\n\t\t\t\tvar method = button.getAttribute('data-method');\n\t\t\t\tvar option = button.getAttribute('data-option');\n\t\t\t\tvar option2 = button.getAttribute('data-second-option');\n\n\t\t\t\ttry {\n\t\t\t\t\toption = JSON.parse(option);\n\t\t\t\t}\n\t\t\t\tcatch (e) {\n\t\t\t\t}\n\n\t\t\t\tvar result;\n\t\t\t\tif (!option2) {\n\t\t\t\t\tresult = cropper[method](option, option2);\n\t\t\t\t}\n\t\t\t\telse if (option) {\n\t\t\t\t\tresult = cropper[method](option);\n\t\t\t\t}\n\t\t\t\telse {\n\t\t\t\t\tresult = cropper[method]();\n\t\t\t\t}\n\n\t\t\t\tif (method === 'getCroppedCanvas') {\n\t\t\t\t\tvar modal = document.getElementById('getCroppedCanvasModal');\n\t\t\t\t\tvar modalBody = modal.querySelector('.modal-body');\n\t\t\t\t\tmodalBody.innerHTML = '';\n\t\t\t\t\tmodalBody.appendChild(result);\n\t\t\t\t}\n\n\t\t\t\tvar input = document.querySelector('#putData');\n\t\t\t\ttry {\n\t\t\t\t\tinput.value = JSON.stringify(result);\n\t\t\t\t}\n\t\t\t\tcatch (e) {\n\t\t\t\t\tif (!result) {\n\t\t\t\t\t\tinput.value = result;\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t});\n\t\t});\n\n\t\t// set aspect ratio option buttons\n\t\tvar radioOptions = document.getElementById('setAspectRatio').querySelectorAll('[name=\"aspectRatio\"]');\n\t\tradioOptions.forEach(function (button) {\n\t\t\tbutton.addEventListener('click', function (e) {\n\t\t\t\tcropper.setAspectRatio(e.target.value);\n\t\t\t});\n\t\t});\n\n\t\t// set view mode\n\t\tvar viewModeOptions = document.getElementById('viewMode').querySelectorAll('[name=\"viewMode\"]');\n\t\tviewModeOptions.forEach(function (button) {\n\t\t\tbutton.addEventListener('click', function (e) {\n\t\t\t\tcropper.destroy();\n\t\t\t\tcropper = new Cropper(image, Object.assign({}, options, { viewMode: e.target.value }));\n\t\t\t});\n\t\t});\n\n\t\tvar toggleoptions = document.getElementById('toggleOptionButtons').querySelectorAll('[type=\"checkbox\"]');\n\t\ttoggleoptions.forEach(function (checkbox) {\n\t\t\tcheckbox.addEventListener('click', function (e) {\n\t\t\t\tvar appendOption = {};\n\t\t\t\tappendOption[e.target.getAttribute('name')] = e.target.checked;\n\t\t\t\toptions = Object.assign({}, options, appendOption);\n\t\t\t\tcropper.destroy();\n\t\t\t\tcropper = new Cropper(image, options);\n\t\t\t})\n\t\t});\n\t};\n\n\treturn {\n\t\t// public functions\n\t\tinit: function () {\n\t\t\tinitCropperDemo();\n\t\t},\n\t};\n}();\n\n// On document ready\nKTUtil.onDOMContentLoaded(function () {\n\tKTCropperDemo.init();\n});\n\n\n//# sourceURL=webpack://keenthemes/../../../themes/docs/html/src/js/custom/documentation/general/cropper.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = {};
/******/ 	__webpack_modules__["../../../themes/docs/html/src/js/custom/documentation/general/cropper.js"]();
/******/ 	
/******/ })()
;