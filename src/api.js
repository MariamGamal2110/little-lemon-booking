function seededRandom(seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;

  return function random() {
    return (s = (s * a) % m) / m;
  };
}

export function fetchAPI(date) {
  const dateValue = new Date(date);
  const seed = Number(dateValue.getDate()) || 1;
  const random = seededRandom(seed);
  const result = [];

  for (let hour = 17; hour <= 22; hour += 1) {
    if (random() < 0.75) {
      result.push(`${hour}:00`);
    }

    if (random() < 0.5) {
      result.push(`${hour}:30`);
    }
  }

  return result.length > 0 ? result : ["17:00", "18:30", "20:00"];
}

export function submitAPI(formData) {
  return Boolean(
    formData.date &&
      formData.time &&
      Number(formData.guests) >= 1 &&
      Number(formData.guests) <= 10 &&
      formData.occasion
  );
}
