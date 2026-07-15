import {
  LANGUAGE_OPTIONS,
  translations,
  completeLanguageSetup,
} from "./translations.js";

// Ke mana pengguna diarahkan setelah memilih bahasa.
const NEXT_PAGE = "login.html";

/**
 * TERJEMAHAN HALAMAN INI
 * -----------------------
 * Di halaman ini pengguna BELUM memilih bahasa (justru sedang memilihnya).
 * Sebelumnya halaman ini menebak bahasa dari pengaturan browser/perangkat,
 * tapi itu membuat teks kadang muncul dalam bahasa yang tidak diinginkan
 * pengguna (mis. Jepang). Sekarang halaman ini selalu ditampilkan dalam
 * Bahasa Inggris sampai pengguna memilih bahasa lain di grid di bawah.
 */
function applyPageTranslations() {
  const t = translations.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.textContent = t[key];
  });

  if (t.langSelectPageTitle) document.title = t.langSelectPageTitle;
}

applyPageTranslations();

const grid = document.getElementById("langGrid");

LANGUAGE_OPTIONS.forEach((lang) => {
  const btn = document.createElement("button");
  btn.className = "lang-btn";
  btn.type = "button";
  btn.innerHTML = `
    <img
      class="flag"
      src="https://flagcdn.com/w80/${lang.country}.png"
      srcset="https://flagcdn.com/w160/${lang.country}.png 2x"
      alt="${lang.name}"
      width="32"
      height="24"
      loading="lazy"
      style="width:32px;height:24px;object-fit:cover;border-radius:4px;box-shadow:0 0 0 1px rgba(0,0,0,0.1);vertical-align:middle;"
      onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'flag',textContent:'${lang.flag}'}))"
    />
    <span>${lang.name}</span>
  `;

  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".lang-btn")
      .forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");

    completeLanguageSetup(lang.code);

    setTimeout(() => {
      window.location.replace(NEXT_PAGE);
    }, 250);
  });

  grid.appendChild(btn);
});
