import { useReducer, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import BookingPage from "./components/BookingPage.jsx";
import ConfirmedBooking from "./components/ConfirmedBooking.jsx";
import About from "./components/About.jsx";
import { fetchAPI, submitAPI } from "./api.js";

function todayDate() {
  return new Date().toISOString().split("T")[0];
}

export function initializeTimes() {
  return fetchAPI(todayDate());
}

export function updateTimes(state, action) {
  if (action.type === "date_changed") {
    return fetchAPI(action.date);
  }

  return state;
}

export default function App() {
  const [page, setPage] = useState("home");
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [availableTimes, dispatchAvailableTimes] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );

  function goToBooking() {
    setPage("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goHome() {
    setPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitForm(formData) {
    const success = submitAPI(formData);

    if (success) {
      setConfirmedBooking(formData);
      setPage("confirmed");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return success;
  }

  return (
    <>
      <Header onHome={goHome} onBooking={goToBooking} />

      <main>
        {page === "home" && (
          <>
            <Hero onBooking={goToBooking} />
            <About />
          </>
        )}

        {page === "booking" && (
          <BookingPage
            availableTimes={availableTimes}
            dispatchAvailableTimes={dispatchAvailableTimes}
            submitForm={submitForm}
          />
        )}

        {page === "confirmed" && (
          <ConfirmedBooking booking={confirmedBooking} onHome={goHome} />
        )}
      </main>

      <Footer onHome={goHome} onBooking={goToBooking} />
    </>
  );
}
