document.addEventListener("alpine:init", () => {
  Alpine.data("cv", () => ({
    lang: "en",

    get t() {
      return translations[this.lang];
    },

    get other() {
      return this.lang === "en" ? "pt" : "en";
    },

    init() {
      // Priority: ?lang= in the URL, then the last choice, then the browser language.
      const requested = new URLSearchParams(location.search).get("lang") ?? localStorage.getItem("lang");
      if (requested in translations) this.lang = requested;
      else if (navigator.language.toLowerCase().startsWith("pt")) this.lang = "pt";
      document.documentElement.lang = this.t.lang;
    },

    toggle() {
      this.lang = this.other;
      localStorage.setItem("lang", this.lang);
      history.replaceState(null, "", `?lang=${this.lang}`);
      document.documentElement.lang = this.t.lang;
    },
  }));
});