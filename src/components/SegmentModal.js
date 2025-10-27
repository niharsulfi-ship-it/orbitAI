import React, { useState, useMemo } from 'react'
import SchemaDropdown from './SchemaDropDown';
import './SegmentModal.css'

const ALL_OPTIONS = [
  { label: 'First Name', value: 'first_name' },
  { label: 'Last Name', value: 'last_name' },
  { label: 'Gender', value: 'gender' },
  { label: 'Age', value: 'age' },
  { label: 'Account Name', value: 'account_name' },
  { label: 'City', value: 'city' },
  { label: 'State', value: 'state' }
]

export default function SegmentModal({ onClose }){
  const [segmentName, setSegmentName] = useState('')
  const [mainSelected, setMainSelected] = useState('')
  const [dropdowns, setDropdowns] = useState([])

  const selectedValues = useMemo(()=> dropdowns.map(d => d.value).filter(Boolean), [dropdowns])
  const availableForMain = ALL_OPTIONS.filter(o => !selectedValues.includes(o.value))

  function handleAddSchema(){
    if(!mainSelected) return
    const newId = Date.now().toString()
    setDropdowns(prev => [...prev, { id: newId, value: mainSelected }])
    setMainSelected('')
  }

  function handleDropChange(id, newValue){
    setDropdowns(prev => prev.map(d => d.id === id ? { ...d, value: newValue } : d))
  }

  function handleRemove(id){
    setDropdowns(prev => prev.filter(d => d.id !== id))
  }

  function buildPayload(){
    const schema = dropdowns
      .map(d => {
        const opt = ALL_OPTIONS.find(o => o.value === d.value)
        if(!opt) return null
        return { [opt.value]: opt.label }
      })
      .filter(Boolean)

    return {
      segment_name: segmentName || '',
      schema
    }
  }

async function handleSave() {
  const payload = buildPayload();
  console.log('payload', payload);

  const WEBHOOK_URL = 'https://webhook.site/07801d4f-d9fa-4e57-bbb5-0a5551263790';

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      alert('Segment saved (sent to webhook)');
      onClose();
    } else {
      alert('Failed to send to webhook: ' + res.status);
    }
  } catch (err) {
    console.error(err);
    alert('Error sending to webhook. See console for details');
  }
}


  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h2>Save segment</h2>
          <button className="close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <label className="field">
            <div className="label">Segment name</div>
            <input value={segmentName} onChange={e => setSegmentName(e.target.value)} placeholder="e.g. last_10_days_blog_visits" />
          </label>

          <div className="field">
            <div className="label">Add schema to segment</div>
            <select value={mainSelected} onChange={e => setMainSelected(e.target.value)}>
              <option value="">-- Select --</option>
              {availableForMain.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <a href="#!" className="add-link" onClick={handleAddSchema}>+Add new schema</a>
          </div>

          <div className="blue-box">
            {dropdowns.length === 0 && <div className="hint">No schema added yet</div>}

            {dropdowns.map((d, idx) => (
              <SchemaDropdown
                key={d.id}
                id={d.id}
                value={d.value}
                allOptions={ALL_OPTIONS}
                otherSelectedValues={selectedValues.filter(v => v !== d.value)}
                onChange={(id, value)=>handleDropChange(id, value)}
                onRemove={()=>handleRemove(d.id)}
              />
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSave}>Save the segment</button>
        </div>
      </div>
    </div>
  )
}
