# Assignment 1: BMI Calculator with Routing in Node.js

**Student Name:** Khantore Orynbassar  
**Group:** SE-2510

---

## Objective
The objective of this project is to build a simple Body Mass Index (BMI) calculator web service using Node.js and Express that handles GET and POST HTTP requests, validates user input on the server side, and displays color-coded results.

---

## Step-by-Step Implementation & Screenshots

### Step 1: Project Setup & Server Configuration
Initialized a Node.js project (`npm init -y`), installed Express (`npm install express`), and configured the server on port 3000.

![Project Setup](screenshoots/VS%20code%20+%20terminal.png)

### Step 2: Initial Form (`GET /`)
Created a clean HTML form where users can enter their weight (kg) and height (m).

![Home Page](screenshoots/free%20calculator.png)

### Step 3: BMI Calculation & Testing (`POST /calculate-bmi`)

**1. Normal Weight (Green):**
![Normal BMI](screenshoots/green%20result.png)

**2. Overweight (Yellow):**
![Overweight BMI](screenshoots/yellow%20resut.png)

**3. Server-Side Validation Error (Red):**
![Validation Error](screenshoots/red%20result.png)

---

## Summary / Reflection
During this assignment, I learned how to set up an Express server, handle GET and POST routes, parse form data using middleware, and implement server-side input validation.