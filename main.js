/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/contact.js":
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadContact: () => (/* binding */ loadContact)\n/* harmony export */ });\nfunction loadContact() {\n  const content = document.getElementById(\"content\");\n  content.textContent = \"\";\n\n  const contactDiv = document.createElement(\"div\");\n  contactDiv.id = \"contact\";\n\n  const headline = document.createElement(\"h1\");\n  headline.textContent = \"Contact Us\";\n\n  const paragraph = document.createElement(\"p\");\n  paragraph.textContent = \"Email: odinsfeast@example.com | Phone: 123-456-7890\";\n\n  contactDiv.append(headline, paragraph);\n  content.appendChild(contactDiv);\n}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29udGFjdC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4tcmVzdGF1cmFudC8uL3NyYy9jb250YWN0LmpzP2Q1NjUiXSwic291cmNlc0NvbnRlbnQiOlsiZnVuY3Rpb24gbG9hZENvbnRhY3QoKSB7XG4gIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbnRlbnRcIik7XG4gIGNvbnRlbnQudGV4dENvbnRlbnQgPSBcIlwiO1xuXG4gIGNvbnN0IGNvbnRhY3REaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb250YWN0RGl2LmlkID0gXCJjb250YWN0XCI7XG5cbiAgY29uc3QgaGVhZGxpbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIik7XG4gIGhlYWRsaW5lLnRleHRDb250ZW50ID0gXCJDb250YWN0IFVzXCI7XG5cbiAgY29uc3QgcGFyYWdyYXBoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gIHBhcmFncmFwaC50ZXh0Q29udGVudCA9IFwiRW1haWw6IG9kaW5zZmVhc3RAZXhhbXBsZS5jb20gfCBQaG9uZTogMTIzLTQ1Ni03ODkwXCI7XG5cbiAgY29udGFjdERpdi5hcHBlbmQoaGVhZGxpbmUsIHBhcmFncmFwaCk7XG4gIGNvbnRlbnQuYXBwZW5kQ2hpbGQoY29udGFjdERpdik7XG59XG5cbmV4cG9ydCB7bG9hZENvbnRhY3R9Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/contact.js\n\n}");

/***/ }),

/***/ "./src/homepage.js":
/*!*************************!*\
  !*** ./src/homepage.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHomepage: () => (/* binding */ loadHomepage)\n/* harmony export */ });\n/* harmony import */ var _odin_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./odin.jpg */ \"./src/odin.jpg\");\n\n\nfunction loadHomepage () {\n    const content = document.getElementById(\"content\");\n    content.textContent = \"\";\n\n    const homeDiv = document.createElement(\"div\");\n    homeDiv.id = \"home\";\n\n    const headLine = document.createElement(\"div\");\n    headLine.textContent= \"Welcome to Odin’s Feast!\";\n\n    const image = document.createElement(\"img\");\n    image.src = _odin_jpg__WEBPACK_IMPORTED_MODULE_0__;\n    image.alt= \"Odin's Restaurant\";\n    image.style.maxWidth = \"300px\";\n\n    const para = document.createElement(\"p\");\n    para.textContent=\"At Odin’s Feast, we serve legendary dishes crafted with the finest ingredients. Our cozy atmosphere and friendly staff will make you feel right at home. Come enjoy an unforgettable dining experience!\"\n\n    homeDiv.appendChild(headLine);\n    homeDiv.appendChild(image);\n    homeDiv.appendChild(para);\n\n    content.appendChild(homeDiv)\n\n};\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZXBhZ2UuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBa0M7O0FBRWxDO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQSxnQkFBZ0Isc0NBQVM7QUFDekI7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4tcmVzdGF1cmFudC8uL3NyYy9ob21lcGFnZS5qcz8xN2JkIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBvZGluSW1hZ2UgZnJvbSBcIi4vb2Rpbi5qcGdcIlxuXG5mdW5jdGlvbiBsb2FkSG9tZXBhZ2UgKCkge1xuICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbnRlbnRcIik7XG4gICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiXCI7XG5cbiAgICBjb25zdCBob21lRGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgICBob21lRGl2LmlkID0gXCJob21lXCI7XG5cbiAgICBjb25zdCBoZWFkTGluZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgaGVhZExpbmUudGV4dENvbnRlbnQ9IFwiV2VsY29tZSB0byBPZGlu4oCZcyBGZWFzdCFcIjtcblxuICAgIGNvbnN0IGltYWdlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgICBpbWFnZS5zcmMgPSBvZGluSW1hZ2U7XG4gICAgaW1hZ2UuYWx0PSBcIk9kaW4ncyBSZXN0YXVyYW50XCI7XG4gICAgaW1hZ2Uuc3R5bGUubWF4V2lkdGggPSBcIjMwMHB4XCI7XG5cbiAgICBjb25zdCBwYXJhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgcGFyYS50ZXh0Q29udGVudD1cIkF0IE9kaW7igJlzIEZlYXN0LCB3ZSBzZXJ2ZSBsZWdlbmRhcnkgZGlzaGVzIGNyYWZ0ZWQgd2l0aCB0aGUgZmluZXN0IGluZ3JlZGllbnRzLiBPdXIgY296eSBhdG1vc3BoZXJlIGFuZCBmcmllbmRseSBzdGFmZiB3aWxsIG1ha2UgeW91IGZlZWwgcmlnaHQgYXQgaG9tZS4gQ29tZSBlbmpveSBhbiB1bmZvcmdldHRhYmxlIGRpbmluZyBleHBlcmllbmNlIVwiXG5cbiAgICBob21lRGl2LmFwcGVuZENoaWxkKGhlYWRMaW5lKTtcbiAgICBob21lRGl2LmFwcGVuZENoaWxkKGltYWdlKTtcbiAgICBob21lRGl2LmFwcGVuZENoaWxkKHBhcmEpO1xuXG4gICAgY29udGVudC5hcHBlbmRDaGlsZChob21lRGl2KVxuXG59O1xuXG5leHBvcnQge2xvYWRIb21lcGFnZX0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/homepage.js\n\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _homepage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepage.js */ \"./src/homepage.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n\n\n\n\n(0,_homepage_js__WEBPACK_IMPORTED_MODULE_0__.loadHomepage)()\n\ndocument.getElementById(\"home-btn\").addEventListener(\"click\", _homepage_js__WEBPACK_IMPORTED_MODULE_0__.loadHomepage);\ndocument.getElementById(\"menu-btn\").addEventListener(\"click\", _menu_js__WEBPACK_IMPORTED_MODULE_1__.loadMenu);\ndocument.getElementById(\"about-btn\").addEventListener(\"click\", _contact_js__WEBPACK_IMPORTED_MODULE_2__.loadContact);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUE2QztBQUNSO0FBQ007O0FBRTNDLDBEQUFZOztBQUVaLDhEQUE4RCxzREFBWTtBQUMxRSw4REFBOEQsOENBQVE7QUFDdEUsK0RBQStELG9EQUFXIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vb2Rpbi1yZXN0YXVyYW50Ly4vc3JjL2luZGV4LmpzP2I2MzUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgbG9hZEhvbWVwYWdlIH0gZnJvbSBcIi4vaG9tZXBhZ2UuanNcIjtcbmltcG9ydCB7IGxvYWRNZW51IH0gZnJvbSBcIi4vbWVudS5qc1wiO1xuaW1wb3J0IHsgbG9hZENvbnRhY3QgfSBmcm9tIFwiLi9jb250YWN0LmpzXCI7XG5cbmxvYWRIb21lcGFnZSgpXG5cbmRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiaG9tZS1idG5cIikuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGxvYWRIb21lcGFnZSk7XG5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm1lbnUtYnRuXCIpLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBsb2FkTWVudSk7XG5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImFib3V0LWJ0blwiKS5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgbG9hZENvbnRhY3QpOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ }),

/***/ "./src/menu.js":
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenu: () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu() {\n  const content = document.getElementById(\"content\");\n  content.textContent = \"\";\n\n  const menuDiv = document.createElement(\"div\");\n  menuDiv.id = \"menu\";\n\n  const headline = document.createElement(\"h1\");\n  headline.textContent = \"Our Menu\";\n\n  const list = document.createElement(\"ul\");\n  [\"Mead\", \"Roast Boar\", \"Asgardian Salad\"].forEach(item => {\n    const li = document.createElement(\"li\");\n    li.textContent = item;\n    list.appendChild(li);\n  });\n\n  menuDiv.append(headline, list);\n  content.appendChild(menuDiv);\n}\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRzs7QUFFSDtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9vZGluLXJlc3RhdXJhbnQvLi9zcmMvbWVudS5qcz9hYjA4Il0sInNvdXJjZXNDb250ZW50IjpbImZ1bmN0aW9uIGxvYWRNZW51KCkge1xuICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjb250ZW50XCIpO1xuICBjb250ZW50LnRleHRDb250ZW50ID0gXCJcIjtcblxuICBjb25zdCBtZW51RGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtcbiAgbWVudURpdi5pZCA9IFwibWVudVwiO1xuXG4gIGNvbnN0IGhlYWRsaW5lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICBoZWFkbGluZS50ZXh0Q29udGVudCA9IFwiT3VyIE1lbnVcIjtcblxuICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInVsXCIpO1xuICBbXCJNZWFkXCIsIFwiUm9hc3QgQm9hclwiLCBcIkFzZ2FyZGlhbiBTYWxhZFwiXS5mb3JFYWNoKGl0ZW0gPT4ge1xuICAgIGNvbnN0IGxpID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIGxpLnRleHRDb250ZW50ID0gaXRlbTtcbiAgICBsaXN0LmFwcGVuZENoaWxkKGxpKTtcbiAgfSk7XG5cbiAgbWVudURpdi5hcHBlbmQoaGVhZGxpbmUsIGxpc3QpO1xuICBjb250ZW50LmFwcGVuZENoaWxkKG1lbnVEaXYpO1xufVxuXG5leHBvcnQge2xvYWRNZW51fSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ }),

/***/ "./src/odin.jpg":
/*!**********************!*\
  !*** ./src/odin.jpg ***!
  \**********************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "0122bcae70000446bbc8.jpg";

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;