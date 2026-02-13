const locales = [
    "en-GB",
    "ar-SA",
    "zh-CN",
    "de-DE",
    "es-ES",
    "fr-FR",
    "hi-IN",
    "it-IT",
    "in-ID",
    "ja-JP",
    "ko-KR",
    "nl-NL",
    "no-NO",
    "pl-PL",
    "pt-BR",
    "sv-SE",
    "fi-FI",
    "th-TH",
    "tr-TR",
    "uk-UA",
    "vi-VN",
    "ru-RU",
    "he-IL"
  ];
  
  function getFlagSrc(countryCode) {
    return /^[A-Z]{2}$/.test(countryCode)
      ? `https://flagsapi.com/${countryCode.toUpperCase()}/shiny/64.png`
      : "";
  }
  
  const dropdownBtn = document.getElementById("dropdown-btn");
  const dropdownContent = document.getElementById("dropdown-content");
  
  function setSelectedLocale(locale) {
    const intlLocale = new Intl.Locale(locale);
    const langName = new Intl.DisplayNames([locale], {
      type: "language"
    }).of(intlLocale.language);
  
    dropdownContent.innerHTML = "";
  
    const otherLocales = locales.filter((loc) => loc !== locale);
    otherLocales.forEach((otherLocale) => {
      const otherIntlLocale = new Intl.Locale(otherLocale);
      const otherLangName = new Intl.DisplayNames([otherLocale], {
        type: "language"
      }).of(otherIntlLocale.language);
  
      const listEl = document.createElement("li");
      listEl.innerHTML = `${otherLangName}<img src="${getFlagSrc(
        otherIntlLocale.region
      )}" />`;
      listEl.value = otherLocale;
      listEl.addEventListener("mousedown", function () {
        setSelectedLocale(otherLocale);
      });
      dropdownContent.appendChild(listEl);
    });
  
    dropdownBtn.innerHTML = `<img src="${getFlagSrc(
      intlLocale.region
    )}" />${langName}<span class="arrow-down"></span>`;
  }
  
  setSelectedLocale(locales[0]);
  const browserLang = new Intl.Locale(navigator.language).language;
  for (const locale of locales) {
    const localeLang = new Intl.Locale(locale).language;
    if (localeLang === browserLang) {
      setSelectedLocale(locale);
    }
  }
  //////////////////
  const countries = [
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "IN", name: "India" },
    { code: "DE", name: "Germany" },
    { code: "FR", name: "France" },
    { code: "ES", name: "Spain" },
    { code: "IT", name: "Italy" },
    { code: "CA", name: "Canada" },
    { code: "AU", name: "Australia" },
    { code: "JP", name: "Japan" },
    { code: "KR", name: "South Korea" },
    { code: "BR", name: "Brazil" },
  ];
  
  function getFlagSrc(countryCode) {
    return `https://flagsapi.com/${countryCode.toUpperCase()}/shiny/64.png`;
  }
  
  const dropdownBtn1 = document.querySelector(".country-dropdown-btn1");
  const dropdownContent1 = document.getElementById("country-dropdown-content1");
  const selectedFlag = document.querySelector(".selected-flag");
  const selectedCountry = document.querySelector(".selected-country");
  
  function setSelectedCountry(country) {
    selectedFlag.src = getFlagSrc(country.code);
    selectedCountry.textContent = country.name;
  
    dropdownContent1.innerHTML = "";
    countries.forEach((otherCountry) => {
      if (otherCountry.code !== country.code) {
        const listEl = document.createElement("li");
        listEl.innerHTML = `${otherCountry.name} <img src="${getFlagSrc(otherCountry.code)}" />`;
        listEl.addEventListener("mousedown", function () {
          setSelectedCountry(otherCountry);
          dropdownContent1.style.display = 'none';
        });
        dropdownContent1.appendChild(listEl);
      }
    });
  }
  
  setSelectedCountry(countries[0]);
  
  dropdownBtn1.addEventListener("click", function () {
    const isVisible = dropdownContent1.style.display === "block";
    dropdownContent1.style.display = isVisible ? "none" : "block";
  });


  
//   document.addEventListener("click", function (event) {
//     if (!dropdownBtn1.contains(event.target)) {
//       dropdownContent1.style.display = "none";
//     }
//   });
  
//   const searchBarContainerEl = document.querySelector(".search-bar-container");

// const magnifierEl = document.querySelector(".magnifier");

// magnifierEl.addEventListener("click", () => {
//   searchBarContainerEl.classList.toggle("active");
// });
//////
// $(".hover").mouseleave(
//   function () {
//     $(this).removeClass("hover");
//   }
// );
// ====
  ///
  document.addEventListener("click", function (event) {
    const sidebarCheckbox = document.getElementById("toogle-menu");
    const sidebarNav = document.querySelector("nav");
    const toggleOpen = document.querySelector(".toogle-open");
    const toggleClose = document.querySelector(".toogle-close");
  
   
    if (
      sidebarCheckbox.checked &&
      event.target !== sidebarCheckbox &&
      event.target !== toggleOpen &&
      event.target !== toggleClose
    ) {
      sidebarCheckbox.checked = false;
    }
  });



