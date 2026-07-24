// mobileMenu-button
import store from "../store";
export function MobileMenu() {
	let menu = document.querySelector(".mobileMenu");

	let button = document.querySelector(".mobileMenu-button");

	let isOpen = false;
	store.isMenuOpen = false;
	function close() {
		isOpen = false;
		menu.classList.remove("visible");
		store.isMenuOpen = isOpen;
	}

	button.addEventListener("click", () => {
		isOpen = !isOpen;
		store.isMenuOpen = isOpen;
		if (isOpen) menu.classList.add("visible");
		else menu.classList.remove("visible");
	});
	return { close };
}
