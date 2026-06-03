function CityList({ cities, countryId, stateId, onDeleteCity }) {
  return (
    <div className="city-section">
      {cities.length === 0 ? (
        <div className="no-items">
          <p>No cities in this state.</p>
        </div>
      ) : (
        <ul className="city-list">
          {cities.map((city, index) => (
            <li key={`${city}-${index}`} className="city-row">
              <span>{city}</span>
              <button className="danger small" onClick={() => onDeleteCity(countryId, stateId, index)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CityList
