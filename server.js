const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (like CSS) from the 'public' directory
app.use(express.static('public'));

// Helper function to render the HTML page
function renderPage(resultHtml = '') {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Calculator</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h1>BMI Calculator</h1>
            <form action="/calculate-bmi" method="POST">
                <div class="input-group">
                    <label for="weight">Weight (kg):</label>
                    <input type="number" step="0.1" id="weight" name="weight" placeholder="e.g., 70" required>
                </div>
                <div class="input-group">
                    <label for="height">Height (m):</label>
                    <input type="number" step="0.01" id="height" name="height" placeholder="e.g., 1.75" required>
                </div>
                <button type="submit">Calculate BMI</button>
            </form>
            ${resultHtml}
        </div>
    </body>
    </html>
    `;
}

// GET / route - Renders the initial BMI form
app.get('/', (req, res) => {
    res.send(renderPage());
});

// POST /calculate-bmi route - Processes form input and calculates BMI
app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    // Server-side validation: check if inputs are finite positive numbers
    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        const errorHtml = `<div class="result error">Error! Please enter valid positive numbers for both weight and height.</div>`;
        return res.send(renderPage(errorHtml));
    }

    // Calculate BMI using the formula: weight (kg) / height^2 (m)
    const bmi = weight / (height * height);
    const bmiRounded = bmi.toFixed(1);

    let category = '';
    let colorClass = '';

    // Determine BMI category based on the assignment criteria
    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
        colorClass = 'normal';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
        colorClass = 'overweight';
    } else {
        category = 'Obese';
        colorClass = 'obese';
    }

    // Generate result HTML block
    const resultHtml = `
        <div class="result ${colorClass}">
            <h2>Your BMI: ${bmiRounded}</h2>
            <p>Category: <strong>${category}</strong></p>
        </div>
    `;

    res.send(renderPage(resultHtml));
});

// Start the server on port 3000
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});