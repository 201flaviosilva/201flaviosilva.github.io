import GlobalConfigs from "../Configs";

import PT from "./PT";
import EN from "./EN";

const TEXTS = { en: EN, pt: PT };

class LangManager {
	#lang = GlobalConfigs.language;

	get selectedLang() {
		return this.#lang;
	}

	toggle() {
		this.#lang = this.#lang === "en" ? "pt" : "en";
	}

	getText(property) {
		return TEXTS[this.#lang][property];
	}
}

export default new LangManager();