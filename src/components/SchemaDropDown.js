import React from 'react'

export default function SchemaDropdown({ id, value, allOptions, otherSelectedValues, onChange, onRemove }){
  const available = allOptions.filter(o => !otherSelectedValues.includes(o.value) || o.value === value)

  return (
    <div className="schema-row">
      <select value={value} onChange={e => onChange(id, e.target.value)}>
        <option value="">-- Select --</option>
        {available.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <button className="remove" onClick={onRemove}>Remove</button>
    </div>
  )
}
