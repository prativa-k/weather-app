export const ctoF = (c) => (c * 9) / 5 + 32;

export const mpsToMph = (mps) => (mps * 2.236936).toFixed(2);

export const kmToMiles = (km) => (km / 1.609).toFixed(1);

export const timeTo12HourFormat = (time) => {
  let [hours, minutes] = time.split(":");
  return `${(hours %= 12) ? hours : 12}:${minutes}`;
};

export const degToCompass = (num) => {
  var val = Math.round(num / 22.5);
  var arr = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  return arr[val % 16];
};

export const unixToLocalTime = (unixSeconds, timezoneAdustment = 0) => {
  // 1. Check if we actually have a number to work with
  if (unixSeconds === undefined || unixSeconds === null || isNaN(unixSeconds)) {
    return "00:00";
  }

  // 2. Create the date object
  const date = new Date((unixSeconds + timezoneAdustment) * 1000);

  // 3. Final safety check: if the date is still invalid, don't crash the app
  if (isNaN(date.getTime())) {
    return "00:00";
  }

  // 4. Extract the time (HH:MM)
  let time = date.toISOString().match(/(\d{2}:\d{2})/)[0];

  // 5. Remove leading zero if necessary (e.g., 08:30 -> 8:30)
  return time.startsWith("0") ? time.substring(1) : time;
};
