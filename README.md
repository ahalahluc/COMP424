# Week 1 Site — Client-side Web Development (CS 424)

## 1) Task + intended audience
This page is a simple “Sign up” landing page for a CS 424 Week 1 exercise. It’s intended for instructor reviewing basic semantic HTML, accessibility, CSS layout, and a small JavaScript interaction.

## 2) Semantic structure used (main tags)
- `<!doctype html>` + `<html lang="en">`
- `<head>` (metadata + CSS link)
- `<body>`
- Skip link: `<a href="#main">Skip to content</a>`
- `<header>` (site title + primary navigation)
- `<nav aria-label="Primary">` (main links)
- `<main id="main">` (primary page content)
- Headings: `<h1>` (page topic), `<h2>` (section title)
- `<section aria-labelledby="signup-title">` (signup section)
- `<form id="signup-form">` with `<label>`, `<input type="email">`, `<button>`
- `<p id="form-message" role="status">` (dynamic feedback message)
- `<footer>` (small course note)
- `<script src="app.js"></script>`

## 3) One accessibility choice
I included a **skip link** (`Skip to content`) that jumps directly to `<main id="main">`, and I used `role="status"` on the message element so updates are announced to assistive technologies without interrupting the user.

## 4) One layout/responsive choice
The layout uses a flexible header with **Flexbox** (`display: flex; justify-content: space-between; gap: 1rem;`) so it adapts to different screen widths, and the main content is constrained for readability with `max-width: 60ch` and centered using `margin: 0 auto`.

## 5) JS interaction (what it does + where state lives)
When the user submits the form, JavaScript prevents the page reload, reads the email input, and displays a confirmation message like: `Thanks! We will contact <email>.` If the input is empty, it shows an error message.
**State** lives in the DOM: the current email is in the `<input>` value, and the feedback state is stored as `textContent` inside `#form-message` (there’s no external storage or global app state).
