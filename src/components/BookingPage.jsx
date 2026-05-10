import BookingForm from "./BookingForm.jsx";

export default function BookingPage({
  availableTimes,
  dispatchAvailableTimes,
  submitForm,
}) {
  return (
    <section className="booking-section" aria-labelledby="booking-title">
      <div className="container booking-layout">
        <div className="booking-intro">
          <p className="eyebrow">Reservations</p>
          <h1 id="booking-title">Book a table</h1>
          <p>
            Select your preferred date, time and party size. We will confirm your
            reservation instantly when the form is submitted successfully.
          </p>
        </div>

        <BookingForm
          availableTimes={availableTimes}
          dispatchAvailableTimes={dispatchAvailableTimes}
          submitForm={submitForm}
        />
      </div>
    </section>
  );
}
