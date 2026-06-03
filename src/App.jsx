import { useState } from 'react'
import CountryList from './components/CountryList'
import './App.css'

function App() {
  const [countries, setCountries] = useState([
    {
      id: 1,
      name: 'India',
      states: [
        {
          id: 1,
          name: 'Karnataka',
          cities: ['Bengaluru', 'Mysuru'],
        },
      ],
    },
  ])

  const [nextCountryId, setNextCountryId] = useState(2)
  const [nextStateId, setNextStateId] = useState(2)

  const handleAddCountry = () => {
    const name = prompt('Enter country name:')?.trim()
    if (!name) {
      return
    }

    setCountries((current) => [
      ...current,
      { id: nextCountryId, name, states: [] },
    ])
    setNextCountryId((id) => id + 1)
  }

  const handleEditCountry = (countryId) => {
    const country = countries.find((item) => item.id === countryId)
    if (!country) {
      return
    }

    const name = prompt('Edit country name:', country.name)?.trim()
    if (!name) {
      return
    }

    if (!confirm(`Update country name from "${country.name}" to "${name}"?`)) {
      return
    }

    setCountries((current) =>
      current.map((item) =>
        item.id === countryId ? { ...item, name } : item,
      ),
    )
  }

  const handleDeleteCountry = (countryId) => {
    const country = countries.find((item) => item.id === countryId)
    if (!country) {
      return
    }

    if (
      !confirm(
        `Delete country "${country.name}" and all of its states and cities?`,
      )
    ) {
      return
    }

    setCountries((current) => current.filter((item) => item.id !== countryId))
  }

  const handleAddState = (countryId) => {
    const name = prompt('Enter state name:')?.trim()
    if (!name) {
      return
    }

    setCountries((current) =>
      current.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: [
                ...country.states,
                { id: nextStateId, name, cities: [] },
              ],
            }
          : country,
      ),
    )
    setNextStateId((id) => id + 1)
  }

  const handleEditState = (countryId, stateId) => {
    const country = countries.find((item) => item.id === countryId)
    const state = country?.states.find((item) => item.id === stateId)
    if (!state) {
      return
    }

    const name = prompt('Edit state name:', state.name)?.trim()
    if (!name) {
      return
    }

    if (!confirm(`Update state name from "${state.name}" to "${name}"?`)) {
      return
    }

    setCountries((current) =>
      current.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((item) =>
                item.id === stateId ? { ...item, name } : item,
              ),
            }
          : country,
      ),
    )
  }

  const handleDeleteState = (countryId, stateId) => {
    const country = countries.find((item) => item.id === countryId)
    const state = country?.states.find((item) => item.id === stateId)
    if (!state) {
      return
    }

    if (
      !confirm(
        `Delete state "${state.name}" and all of its cities?`,
      )
    ) {
      return
    }

    setCountries((current) =>
      current.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.filter((item) => item.id !== stateId),
            }
          : country,
      ),
    )
  }

  const handleAddCity = (countryId, stateId) => {
    const name = prompt('Enter city name:')?.trim()
    if (!name) {
      return
    }

    setCountries((current) =>
      current.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId
                  ? { ...state, cities: [...state.cities, name] }
                  : state,
              ),
            }
          : country,
      ),
    )
  }

  const handleDeleteCity = (countryId, stateId, cityIndex) => {
    const country = countries.find((item) => item.id === countryId)
    const state = country?.states.find((item) => item.id === stateId)
    const city = state?.cities[cityIndex]
    if (!city) {
      return
    }

    if (!confirm(`Delete city "${city}"?`)) {
      return
    }

    setCountries((current) =>
      current.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId
                  ? {
                      ...state,
                      cities: state.cities.filter((_, index) => index !== cityIndex),
                    }
                  : state,
              ),
            }
          : country,
      ),
    )
  }

  return (
    <main className="app-shell">
      <CountryList
        countries={countries}
        onAddCountry={handleAddCountry}
        onEditCountry={handleEditCountry}
        onDeleteCountry={handleDeleteCountry}
        onAddState={handleAddState}
        onEditState={handleEditState}
        onDeleteState={handleDeleteState}
        onAddCity={handleAddCity}
        onDeleteCity={handleDeleteCity}
      />
    </main>
  )
}

export default App
