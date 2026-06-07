import { useState } from 'react'
import api from '../services/api'
import Swal from 'sweetalert2';

export function useAuth() {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user'); return u ? JSON.parse(u) : null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function login(email, password) {
    setLoading(true); setError(null)
    try {
      const { data } = await api.post('/auth/login', { email, password })
      if (data?.exito) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        setUser(data.user)
        
        return { ok: true }
      } else {
        setError(data?.mensaje || 'Error de login')
        Swal.fire({
          title: "Error",
          text: data.mensaje,
          icon: "error"
        })
        return { ok: false, error: data?.mensaje }
      }
    } catch (e) {
      Swal.fire({
          title: "Error",
          text: e?.response?.data?.mensaje,
          icon: "error"
        })
      setError(e?.response?.data?.mensaje || e.message)
      return { ok: false, error: e?.response?.data?.mensaje || e.message }
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return { user, loading, error, login, logout }
}
