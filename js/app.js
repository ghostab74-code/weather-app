
// دریافت تاریخ امروز به فارسی
function getTodayPersian() {
  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

// اطلاعات شهرها و پیش‌بینی مخصوص هر شهر
const cities = [
  {
    city: "تهران، تهران",
    date: getTodayPersian(),
    temp: "۱۸",
    description: "باران ملایم",
    max: "۲۱",
    min: "۱۹",
    icon: "🌦️",

    forecast: [
      {
        day: "چهارشنبه",
        icon: "☁️",
        temp: "۱۵",
        description: "ابری",
        max: "۱۸",
        min: "۱۱",
        selected: false,
      },
      {
        day: "پنجشنبه",
        icon: "🌧️",
        temp: "۱۳",
        description: "بارندگی",
        max: "۱۵",
        min: "۱۰",
        selected: false,
      },
      {
        day: "جمعه",
        icon: "⛈️",
        temp: "۱۱",
        description: "رعد و برق",
        max: "۱۳",
        min: "۷",
        selected: false,
      },
      {
        day: "شنبه",
        icon: "🌨️",
        temp: "۷",
        description: "بارش برف",
        max: "۹",
        min: "۵",
        selected: false,
      },
      {
        day: "یکشنبه",
        icon: "🌤️",
        temp: "۱۲",
        description: "نیمه آفتابی",
        max: "۱۴",
        min: "۱۱",
        selected: false,
      },
      {
        day: "دوشنبه",
        icon: "⛅",
        temp: "۲۰",
        description: "نیمه ابری",
        max: "۲۴",
        min: "۱۷",
        selected: false,
      },
    ],
  },

  {
    city: "شیراز، فارس",
    date: getTodayPersian(),
    temp: "۲۵",
    description: "آفتابی",
    max: "۲۸",
    min: "۲۰",
    icon: "☀️",

    forecast: [
      {
        day: "چهارشنبه",
        icon: "☀️",
        temp: "۲۶",
        description: "آفتابی",
        max: "۲۹",
        min: "۱۹",
        selected: false,
      },
      {
        day: "پنجشنبه",
        icon: "🌤️",
        temp: "۲۴",
        description: "کمی ابری",
        max: "۲۷",
        min: "۱۸",
        selected: false,
      },
      {
        day: "جمعه",
        icon: "☁️",
        temp: "۲۲",
        description: "ابری",
        max: "۲۵",
        min: "۱۷",
        selected: false,
      },
      {
        day: "شنبه",
        icon: "🌧️",
        temp: "۱۹",
        description: "بارندگی",
        max: "۲۲",
        min: "۱۵",
        selected: false,
      },
      {
        day: "یکشنبه",
        icon: "🌤️",
        temp: "۲۳",
        description: "نیمه آفتابی",
        max: "۲۶",
        min: "۱۷",
        selected: false,
      },
      {
        day: "دوشنبه",
        icon: "☀️",
        temp: "۲۷",
        description: "آفتابی",
        max: "۳۰",
        min: "۲۰",
        selected: false,
      },
    ],
  },
];

// شهر انتخاب‌شده
let selectedCityIndex = 0;
let selectedCity = cities[selectedCityIndex];

// انتخاب‌گر شهر
const citySelector = document.getElementById("citySelector");

// نمایش اطلاعات آب‌وهوای شهر
function renderCurrent(weatherDate) {
  document.getElementById("date").textContent = weatherDate.date;

  document.getElementById("currentIcon").textContent = weatherDate.icon;

  document.getElementById("currentTemp").textContent =
    weatherDate.temp + "°";

  document.getElementById("currentDesc").textContent =
    weatherDate.description;

  document.getElementById("currentMax").textContent =
    weatherDate.max + "° حداکثر";

  document.getElementById("currentMin").textContent =
    weatherDate.min + "° حداقل";
}

// نمایش لیست پیش‌بینی روزها
function renderForecast(forecast) {
  document.getElementById("forecastTitle").textContent =
    "پیش‌بینی روزهای آینده";

  document.getElementById("forecastList").innerHTML = forecast
    .map(
      (day, index) => `
      <li class="forecast__item ${day.selected ? "active" : ""}" data-index="${index}">
        <span class="forecast__day">${day.day}</span>
        <span class="forecast__icon">${day.icon}</span>
        <span class="forecast__temps">
          <span>${day.max}° حداکثر</span>
          <span>${day.min}° حداقل</span>
        </span>
      </li>`
    )
    .join("");
}

// تغییر وضعیت انتخاب یک روز
function toggleForecastDay(forecast, index) {
  forecast.forEach((day) => {
    day.selected = false;
  });

  const selectedDay = forecast[index];
  selectedDay.selected = true;
}

// نمایش اطلاعات روز انتخاب‌شده
function renderSelectedDay(selectedDay) {
  const currentMax = document.getElementById("currentMax");
  const currentMin = document.getElementById("currentMin");
  const currentIcon = document.getElementById("currentIcon");
  const currentTemp = document.getElementById("currentTemp");
  const currentDesc = document.getElementById("currentDesc");

  currentMax.textContent = selectedDay.max + "° حداکثر";
  currentMin.textContent = selectedDay.min + "° حداقل";
  currentIcon.textContent = selectedDay.icon;
  currentTemp.textContent = selectedDay.temp + "°";
  currentDesc.textContent = selectedDay.description;
}

// پاک کردن انتخاب روزهای پیش‌بینی
function resetForecastSelection(forecast) {
  forecast.forEach((day) => {
    day.selected = false;
  });
}

// نمایش اولیه اطلاعات
renderCurrent(selectedCity);
renderForecast(selectedCity.forecast);

// مدیریت کلیک روی روزهای پیش‌بینی
const forecastList = document.getElementById("forecastList");

forecastList.addEventListener("click", (event) => {
  const clickedItem = event.target.closest(".forecast__item");

  if (clickedItem) {
    const index = Number(clickedItem.dataset.index);
    const forecast = selectedCity.forecast;
    const selectedDay = forecast[index];

    toggleForecastDay(forecast, index);
    renderForecast(forecast);
    renderSelectedDay(selectedDay);
  }
});

// تغییر شهر با اسلایدر
citySelector.addEventListener("click", (event) => {
  const clickedButton = event.target.closest(".city-switch__option");

  if (!clickedButton) return;

  // دریافت ایندکس شهر انتخاب‌شده
  selectedCityIndex = Number(clickedButton.dataset.cityIndex);

  // دریافت اطلاعات شهر
  selectedCity = cities[selectedCityIndex];

  // تغییر موقعیت اسلایدر
  citySelector.dataset.active = selectedCityIndex;

  // به‌روزرسانی وضعیت دکمه‌ها
  citySelector.querySelectorAll(".city-switch__option").forEach((button) => {
    const isActive =
      Number(button.dataset.cityIndex) === selectedCityIndex;

    button.setAttribute("aria-pressed", isActive);
  });

  // پاک کردن انتخاب روزهای قبلی
  resetForecastSelection(selectedCity.forecast);

  // نمایش اطلاعات شهر جدید
  renderCurrent(selectedCity);
  renderForecast(selectedCity.forecast);
});
