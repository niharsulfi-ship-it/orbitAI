import React, { useState } from 'react'
import SegmentModal from './components/SegmentModal';

export default function App(){
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="app-root">
      <h1>Customerlabs — Save Segment Demo</h1>
      <button className="primary" onClick={()=>setShowModal(true)}>Save segment</button>

      {showModal && (
        <SegmentModal onClose={()=>setShowModal(false)} />
      )}
    </div>
  )
}
