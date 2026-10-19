'use client'

import React, { useState } from 'react'

function Olo() {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 13)
    setCode(value)
  }

  const handleSubmit = async () => {
    if (!name.trim()) {
      alert('กรุณากรอกชื่อ')
      return
    }
    if (code.length !== 13) {
      alert('รหัสต้องมี 13 หลัก')
      return
    }

    try {
      const res = await fetch('http://localhost:8000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName: name, nationalId: code }),
      })

      const data = await res.json()
      console.log('คำตอบจาก Gateway:', data)
    } catch (error) {
      console.error('เชื่อมต่อ Gateway ไม่ได้', error)
    }
  }

  return (
    <div>
      <div>
        <label>ชื่อ: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="กรอกชื่อ"
        />
      </div>

      <div>
        <label>รหัส 13 หลัก: </label>
        <input type="number"
          inputMode="numeric"
          value={code}
          onChange={handleCodeChange}
          placeholder="กรอกเลข 13 หลัก"
          maxLength={13}
        />
        <small> ({code.length}/13)</small>
      </div>

      <button className=' cursor-pointer bg-amber-300 p-10 h-10'  onClick={handleSubmit}>ส่งข้อมูล</button>
    </div>
  )
}

export default Olo