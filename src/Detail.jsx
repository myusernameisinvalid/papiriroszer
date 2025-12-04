import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const API_BASE = 'http://192.168.40.153:3005'

export const Detail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchItem = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`${API_BASE}/items/${id}`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        if (data.status && data.status !== 'ok') {
          throw new Error(`API status: ${data.status}`)
        }
        setItem(data.item || data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchItem()
  }, [id])

  return (
    <div style={{padding:24}}>
      <button 
        onClick={() => navigate(-1)} 
        style={{
          marginBottom:16,
          background:'#1976d2',
          color:'#fff',
          border:'none',
          borderRadius:4,
          padding:'8px 20px',
          cursor:'pointer',
          fontWeight:'bold',
          fontSize:'1rem',
          boxShadow:'0 2px 6px rgba(25, 118, 210, 0.15)'
        }}
      >Vissza</button>
      <h2>Részletek</h2>
      {loading && <p>Töltés...</p>}
      {error && <p style={{color:'red'}}>Hiba: {error}</p>}
      {item && (
        <pre style={{background:'#f6f8fa', padding:12}}>{JSON.stringify(item, null, 2)}</pre>
      )}
    </div>
  )
}
