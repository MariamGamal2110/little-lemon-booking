# Little Lemon Booking Website

This is a React project for the **Meta Front-End Developer Capstone** peer-graded assignment: **Booking a table on the Little Lemon website**.

## Features

- Responsive Little Lemon restaurant website
- Accessible semantic HTML
- Table booking form with validation
- Available times update when the selected date changes
- Confirmation screen after successful booking
- Unit tests using React Testing Library and Vitest
- Clear component structure

## Form Validation

The booking form validates:

- Date is required
- Time is required
- Number of guests must be between 1 and 10
- Occasion is required

The submit button is disabled until the form is valid.

## Install

```bash
npm install
```

## Run

```bash
npm start
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## Accessibility

- Semantic tags: `header`, `nav`, `main`, `section`, `footer`
- Labels are connected to form inputs
- Error messages use `role="alert"`
- Required fields use `aria-required`
- Invalid fields use `aria-invalid`
- The form has an accessible submit button

## Submit to Coursera

1. Upload this project to a GitHub repository.
2. Copy the repository URL.
3. Paste it in the Coursera **My submission** tab.
4. Press **Preview**.
5. Press **Submit**.
