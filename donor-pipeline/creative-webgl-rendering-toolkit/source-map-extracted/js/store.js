
let store = window.store;
if(store == null){
	store = {
		width: window.innerWidth,
		height: window.innerHeight,
		gl: null,
		homeText: null,
		dom: {
			root: document.getElementById("root"),
			transitionWrapper: document.getElementById("transitionWrapper"),
		},
		isSmall: window.innerWidth <= 767 ? true : false,
		isMedium: window.innerWidth <= 1023 ? true : false,
		isLarge: window.innerWidth >= 1024 ? true : false,
		isMenuOpen: false,
		isTouch:
			"ontouchstart" in window ||
			navigator.maxTouchPoints > 0 ||
			navigator.msMaxTouchPoints > 0,
	};
	window.store = store;
}
export default store;
