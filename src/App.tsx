
import React, { useState } from 'react'
import axios from 'axios'

function App() {
  const [name, setName] = useState("")

  async function PostName() {
    try {
      const res = await axios.post("http://localhost:3000/name", {
        name: name
      })

      console.log(res.data)
      alert("Isim Muvafa qiyatli qo'shildi")
      setName("")

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Ismingizni kiriting"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={PostName}>
        Qo'shish
      </button>
    </div>
  )
}

export default App
