# BMI Calculator

A simple BMI (Body Mass Index) calculator built with React and Vite. Enter your weight in kilograms and height in centimeters to calculate your BMI and see your weight category.

## Features

- Calculate BMI from weight and height
- Display the result rounded to two decimal places
- Categorize the result as underweight, normal weight, overweight, or obese
- Show a circular color indicator for the current BMI category
- Display the healthy BMI range and healthy weight range for the entered height
- Show BMI Prime and Ponderal Index values
- Display the calculator and results side by side on larger screens
- Automatically stack the calculator and results on smaller screens
- Reset the entered values and result
- Validate that weight and height are positive values

## BMI Categories

| BMI | Category |
| --- | --- |
| Below 18.5 | Under Weight |
| 18.5 to 24.9 | Normal Weight |
| 25.0 to 29.9 | Over Weight |
| 30.0 or above | Obese |

## BMI Formula

```text
BMI = weight (kg) / height (m) squared
```

For example, a person weighing 70 kg with a height of 175 cm has a BMI of approximately 22.86.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository or download the project.
2. Open a terminal in the project directory.
3. Install the dependencies:

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local address shown by Vite in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run the Oxlint linter |
| `npm run preview` | Preview the production build locally |

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Oxlint

## Project Structure

```text
bmi_cal/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## License

This project is available for personal and educational use.
