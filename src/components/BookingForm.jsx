import { useMemo, useState } from "react";

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function validateForm(form) {
  const errors = {};

  if (!form.date) {
    errors.date = "Please choose a reservation date.";
  }

  if (!form.time) {
    errors.time = "Please choose an available time.";
  }

  if (!form.guests) {
    errors.guests = "Please enter the number of guests.";
  } else if (Number(form.guests) < 1 || Number(form.guests) > 10) {
    errors.guests = "Guests must be between 1 and 10.";
  }

  if (!form.occasion) {
    errors.occasion = "Please select an occasion.";
  }

  return errors;
}

export default function BookingForm({
  availableTimes,
  dispatchAvailableTimes,
  submitForm,
}) {
  const [form, setForm] = useState({
    date: getTodayDate(),
    time: availableTimes[0] || "",
    guests: "2",
    occasion: "Birthday",
  });

  const [touched, setTouched] = useState({});

  const errors = useMemo(() => validateForm(form), [form]);
  const isValid = Object.keys(errors).length === 0;

  function showError(field) {
    return Boolean(touched[field] && errors[field]);
  }

  function updateField(field, value) {
    const nextForm = {
      ...form,
      [field]: value,
    };

    if (field === "date") {
      dispatchAvailableTimes({ type: "date_changed", date: value });
      nextForm.time = "";
    }

    setForm(nextForm);
  }

  function handleSubmit(event) {
    event.preventDefault();

    setTouched({
      date: true,
      time: true,
      guests: true,
      occasion: true,
    });

    if (Object.keys(validateForm(form)).length === 0) {
      submitForm(form);
    }
  }

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-labelledby="booking-title"
      noValidate
    >
      <div className="form-row">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          value={form.date}
          min={getTodayDate()}
          aria-required="true"
          aria-invalid={showError("date")}
          aria-describedby={showError("date") ? "date-error" : undefined}
          onBlur={() => setTouched({ ...touched, date: true })}
          onChange={(event) => updateField("date", event.target.value)}
        />
        {showError("date") && (
          <p id="date-error" className="form-error" role="alert">
            {errors.date}
          </p>
        )}
      </div>

      <div className="form-row">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={form.time}
          aria-required="true"
          aria-invalid={showError("time")}
          aria-describedby={showError("time") ? "time-error" : undefined}
          onBlur={() => setTouched({ ...touched, time: true })}
          onChange={(event) => updateField("time", event.target.value)}
        >
          <option value="">Select a time</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {showError("time") && (
          <p id="time-error" className="form-error" role="alert">
            {errors.time}
          </p>
        )}
      </div>

      <div className="form-row">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          min="1"
          max="10"
          value={form.guests}
          aria-required="true"
          aria-invalid={showError("guests")}
          aria-describedby={showError("guests") ? "guests-error" : undefined}
          onBlur={() => setTouched({ ...touched, guests: true })}
          onChange={(event) => updateField("guests", event.target.value)}
        />
        {showError("guests") && (
          <p id="guests-error" className="form-error" role="alert">
            {errors.guests}
          </p>
        )}
      </div>

      <div className="form-row">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={form.occasion}
          aria-required="true"
          aria-invalid={showError("occasion")}
          aria-describedby={showError("occasion") ? "occasion-error" : undefined}
          onBlur={() => setTouched({ ...touched, occasion: true })}
          onChange={(event) => updateField("occasion", event.target.value)}
        >
          <option value="">Select an occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
          <option value="Family dinner">Family dinner</option>
          <option value="Business meal">Business meal</option>
        </select>
        {showError("occasion") && (
          <p id="occasion-error" className="form-error" role="alert">
            {errors.occasion}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="primary-button full-width"
        aria-label="Confirm reservation"
        disabled={!isValid}
      >
        Make Your Reservation
      </button>
    </form>
  );
}
