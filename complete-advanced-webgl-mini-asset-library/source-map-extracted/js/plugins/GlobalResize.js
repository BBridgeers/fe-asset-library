import store from "../store";
import evt from "./events";
// import { debounce } from 'throttle-debounce';
import debounce from "debounce";
class GlobalResize {
	constructor() {
		const _this = this;
		this._firstUpdate = false;
		// this.onResize = debounce(200, _this.onResize);
		// window.addEventListener('resize', _this.onResize);

		window.visualViewport.addEventListener(
			"resize",
			debounce(_this.onResize, 200)
		);
		this.update();
	}
	update() {
		store.width = window.innerWidth;
		store.height = window.innerHeight;
		store.visualWidth = window.visualViewport.width;
		store.visualHeight = window.visualViewport.height;

		if (!this._firstUpdate) {
			document.documentElement.style.setProperty("--vhi", `${store.height}px`);
			document.documentElement.style.setProperty(
				"--vvhi",
				`${store.visualHeight}px`
			);
			this._firstUpdate = true;
		}
		// store.width = window.visualViewport.width;
		// store.height = window.visualViewport.height;

		store.isSmall = store.width <= 767 ? true : false;
		store.isMedium = store.width <= 1023 ? true : false;
		store.isLarge = store.width >= 1024 ? true : false;

		document.documentElement.style.setProperty("--vh", `${store.height}px`);
		document.documentElement.style.setProperty(
			"--vvh",
			`${store.visualHeight}px`
		);
		(`${store.height}px`);
	}
	onResize = () => {
		this.update();
    evt.emit("resize");
	};
}

let globalResizer = window.globalResizer;
if (globalResizer == null) {
	globalResizer = new GlobalResize();
	window.globalResizer = globalResizer;
}
export default globalResizer;

// export default globalResizer;
