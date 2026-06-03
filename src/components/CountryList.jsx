import StateList from './StateList'

function CountryList({
  countries,
  onAddCountry,
  onEditCountry,
  onDeleteCountry,
  onAddState,
  onEditState,
  onDeleteState,
  onAddCity,
  onDeleteCity,
}) {
  return (
    <section className="country-list">
      <div className="toolbar">
        <div>
          <p className="subtitle">Country → State → City</p>
          <h1>Geo ledger</h1>
        </div>
        <button className="primary" onClick={onAddCountry}>
          + Add country
        </button>
      </div>

      {countries.length === 0 ? (
        <div className="empty-state">
          <p>No countries yet. Start by adding a country.</p>
        </div>
      ) : (
        countries.map((country) => (
          <article key={country.id} className="country-card">
            <div className="entity-header">
              <div>
                <h2>{country.name}</h2>
              </div>
              <div className="entity-actions">
                <button onClick={() => onEditCountry(country.id)}>Edit</button>
                <button className="danger" onClick={() => onDeleteCountry(country.id)}>
                  Delete
                </button>
                <button onClick={() => onAddState(country.id)}>+ State</button>
              </div>
            </div>

            <StateList
              states={country.states}
              countryId={country.id}
              onAddState={onAddState}
              onEditState={onEditState}
              onDeleteState={onDeleteState}
              onAddCity={onAddCity}
              onDeleteCity={onDeleteCity}
            />
          </article>
        ))
      )}
    </section>
  )
}

export default CountryList
