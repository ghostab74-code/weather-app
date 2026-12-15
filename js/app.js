
// دریافت تاریخ امروز به فارسی
function getTodayPersian() {
  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

// تبدیل تاریخ API به نام روز هفته
function getForecastDay(dateString) {
  const date = new Date(`${dateString}T00:00:00`);

  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
  }).format(date);
}

// اطلاعات ثابت شهرها
const cities = [
  {
    name: "تهران",
    province: "تهران",
    latitude: 35.6892,
    longitude: 51.389,
  },
  {
    name: "شیراز",
    province: "فارس",
    latitude: 29.5918,
    longitude: 52.5837,
  },
];

// وضعیت شهر انتخاب‌شده
let selectedCityIndex = 0;
let selectedCity = cities[selectedCityIndex];
let weatherData = null;

// انتخاب‌گر شهر
const citySelector = document.getElementById("citySelector");

// عناصر مربوط به آب‌وهوای فعلی
const date = document.getElementById("date");
const currentIcon = document.getElementById("currentIcon");
const currentTemp = document.getElementById("currentTemp");
const currentDesc = document.getElementById("currentDesc");
const currentHumidity = document.getElementById("currentHumidity");
const currentWind = document.getElementById("currentWind");

// عنصر مربوط به پیش‌بینی روزهای آینده
const forecastList = document.getElementById("forecastList");

// تبدیل کد آب‌وهوا به آیکون و توضیحات
function getWeatherInfo(code) {
  if (code === 0) {
    return { icon: "☀️", description: "آفتابی" };
  } else if (code === 1) {
    return { icon: "🌤️", description: "عمدتاً صاف" };
  } else if (code === 2) {
    return { icon: "⛅", description: "نیمه‌ابری" };
  } else if (code === 3) {
    return { icon: "☁️", description: "ابری" };
  } else if (code === 45 || code === 48) {
    return { icon: "🌫️", description: "مه" };
  } else if (code === 51 || code === 53 || code === 55) {
    return { icon: "🌦️", description: "نم‌نم باران" };
  } else if (code === 66 || code === 67) {
    return { icon: "🌧️", description: "باران یخ‌زن" };
  } else if (code === 61 || code === 63 || code === 65) {
    return { icon: "🌧️", description: "بارانی" };
  } else if (code === 71 || code === 73 || code === 75) {
    return { icon: "🌨️", description: "بارش برف" };
  } else if (code === 80 || code === 81 || code === 82) {
    return { icon: "🌦️", description: "رگبار باران" };
  } else if (code === 85 || code === 86) {
    return { icon: "🌨️", description: "رگبار برف" };
  } else if (code === 95 || code === 96 || code === 99) {
    return { icon: "⛈️", description: "طوفان تندری" };
  }

  return {
    icon: "🌡️",
    description: "نامشخص",
  };
}

// دریافت اطلاعات آب‌وهوا از API
function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Weather request failed");
      }

      return response.json();
    })
    .then((data) => {
      weatherData = data.current;

      console.log(weatherData);

      renderCurrent(weatherData);
      renderForecast(data.daily);
    })
    .catch((error) => {
      console.log(error.message);
    });
}

// نمایش اطلاعات آب‌وهوای فعلی
function renderCurrent(weatherData) {
  date.textContent = getTodayPersian();

  currentTemp.textContent = weatherData.temperature_2m + "°";

  currentHumidity.textContent =
    weatherData.relative_humidity_2m + "%";

  currentWind.textContent =
    weatherData.wind_speed_10m + " km/h";

  const weatherInfo = getWeatherInfo(weatherData.weather_code);

  currentIcon.textContent = weatherInfo.icon;
  currentDesc.textContent = weatherInfo.description;
}

// نمایش پیش‌بینی روزهای آینده
function renderForecast(dailyData) {
  forecastList.innerHTML = "";

  for (let i = 0; i < dailyData.time.length; i++) {
    // ساخت عنصر اصلی کارت
    const forecastItem = document.createElement("li");
    forecastItem.className = "forecast__item";

    // دریافت نام روز هفته
    const dayName = getForecastDay(dailyData.time[i]);

    const dayElement = document.createElement("span");
    dayElement.className = "forecast__day";
    dayElement.textContent = dayName;

    // دریافت وضعیت آب‌وهوا
    const weatherInfo = getWeatherInfo(dailyData.weather_code[i]);

    const iconElement = document.createElement("span");
    iconElement.className = "forecast__icon";
    iconElement.textContent = weatherInfo.icon;
    iconElement.title = weatherInfo.description;

    // دریافت دمای بیشینه و کمینه
    const maxTemp = dailyData.temperature_2m_max[i];
    const minTemp = dailyData.temperature_2m_min[i];

    // ساخت محفظه دماها
    const tempElement = document.createElement("div");
    tempElement.className = "forecast__temps";

    // ساخت عنصر دمای بیشینه
    const maxTempElement = document.createElement("span");
    maxTempElement.className = "forecast__max";
    maxTempElement.textContent = `${maxTemp}°`;

    // ساخت عنصر دمای کمینه
    const minTempElement = document.createElement("span");
    minTempElement.className = "forecast__min";
    minTempElement.textContent = `${minTemp}°`;

    // اضافه کردن دماها به محفظه
    tempElement.append(maxTempElement, minTempElement);

    // اضافه کردن عناصر به کارت
    forecastItem.append(dayElement);
    forecastItem.append(iconElement);
    forecastItem.append(tempElement);

    // اضافه کردن کارت به لیست
    forecastList.append(forecastItem);
  }
}

// مدیریت کلیک روی انتخاب‌گر شهر
citySelector.addEventListener("click", (event) => {
  const clickedButton = event.target.closest(".city-switch__option");

  if (!clickedButton) return;

  selectedCityIndex = Number(clickedButton.dataset.cityIndex);
  selectedCity = cities[selectedCityIndex];

  citySelector.dataset.active = selectedCityIndex;

  citySelector.querySelectorAll(".city-switch__option").forEach((button) => {
    const isActive =
      Number(button.dataset.cityIndex) === selectedCityIndex;

    button.setAttribute("aria-pressed", isActive);
  });

  getWeather(selectedCity.latitude, selectedCity.longitude);
});

// دریافت اطلاعات اولیه شهر انتخاب‌شده
getWeather(selectedCity.latitude, selectedCity.longitude);
