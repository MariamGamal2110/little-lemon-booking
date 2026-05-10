import "@testing-library/jest-dom/vitest";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookingForm from "../components/BookingForm.jsx";
import { initializeTimes, updateTimes } from "../App.jsx";

describe("BookingForm", () => {
  it("renders accessible form fields", () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatchAvailableTimes={vi.fn()}
        submitForm={vi.fn()}
      />
    );

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  it("submits the form when valid values are provided", async () => {
    const user = userEvent.setup();
    const submitForm = vi.fn();

    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatchAvailableTimes={vi.fn()}
        submitForm={submitForm}
      />
    );

    await user.selectOptions(screen.getByLabelText(/choose time/i), "18:00");
    await user.clear(screen.getByLabelText(/number of guests/i));
    await user.type(screen.getByLabelText(/number of guests/i), "4");
    await user.selectOptions(screen.getByLabelText(/occasion/i), "Anniversary");
    await user.click(screen.getByRole("button", { name: /confirm reservation/i }));

    expect(submitForm).toHaveBeenCalledWith(
      expect.objectContaining({
        time: "18:00",
        guests: "4",
        occasion: "Anniversary",
      })
    );
  });

  it("shows an error when the guest number is invalid", async () => {
    const user = userEvent.setup();

    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatchAvailableTimes={vi.fn()}
        submitForm={vi.fn()}
      />
    );

    await user.clear(screen.getByLabelText(/number of guests/i));
    await user.type(screen.getByLabelText(/number of guests/i), "12");
    await user.tab();

    expect(screen.getByText(/guests must be between 1 and 10/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /confirm reservation/i })).toBeDisabled();
  });
});

describe("available times reducer", () => {
  it("initializeTimes returns a list of available booking times", () => {
    const times = initializeTimes();

    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  it("updateTimes returns available times for the selected date", () => {
    const times = updateTimes([], {
      type: "date_changed",
      date: "2026-06-01",
    });

    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });
});
