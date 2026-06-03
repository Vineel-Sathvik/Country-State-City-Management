import CityList from './CityList'

function StateList({
  states,
  countryId,
  onEditState,
  onDeleteState,
  onAddCity,
  onDeleteCity,
}) {
  return (
    <div className="state-section">
      {states.length === 0 ? (
        <div className="no-items">
          <p>No states — add a state under this country.</p>
        </div>
      ) : (
        states.map((state) => (
          <div key={state.id} className="state-card">
            <div className="entity-header state-header">
              <div>
                <h3>{state.name}</h3>
              </div>
              <div className="entity-actions">
                <button onClick={() => onEditState(countryId, state.id)}>Edit</button>
                <button className="danger" onClick={() => onDeleteState(countryId, state.id)}>
                  Delete
                </button>
                <button onClick={() => onAddCity(countryId, state.id)}>+ City</button>
              </div>
            </div>

            <CityList
              cities={state.cities}
              countryId={countryId}
              stateId={state.id}
              onDeleteCity={onDeleteCity}
            />
          </div>
        ))
      )}
    </div>
  )
}

export default StateList
