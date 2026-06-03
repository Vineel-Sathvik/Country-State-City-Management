# Country State City Management App

A React application for managing hierarchical country, state, and city data using only plain JavaScript and React hooks.

## Features

- Add, edit, and delete countries
- Add, edit, and delete states within a country
- Add and delete cities within a state
- Confirmation dialogs for edit and delete actions
- Cascade deletion for countries and states
- Clean component separation with `App`, `CountryList`, `StateList`, and `CityList`

## Tech stack

- ReactJS
- Functional components only
- `useState` for state management
- Plain JavaScript (ES6)
- No external libraries or npm packages beyond Vite / React
- No backend or API

## Run locally

1. Open the project folder in VS Code.
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal.

## Project structure

- `src/App.jsx` — root state management and CRUD handlers
- `src/components/CountryList.jsx` — list of countries and top-level actions
- `src/components/StateList.jsx` — state management inside each country
- `src/components/CityList.jsx` — city list and delete actions
- `src/App.css` — application styles

## Notes

- Country deletion removes all nested states and cities.
- State deletion removes all nested cities.
- All name inputs use `prompt()` and confirm dialogs use `confirm()`.
