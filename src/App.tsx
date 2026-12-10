import { useState } from 'react'
import './App.css'

function App() {

  const [query, setQuery] = useState('');

  return (
    <>
      <h1>Debounced Search</h1>

      <section>
        <label htmlFor="search">Search : </label>
        <input type="text" placeholder="Search..." id='search' value={query} onChange={(e) => setQuery(e.target.value)} />
      </section>
    </>
  )
}

export default App
