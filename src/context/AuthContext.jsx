import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [partner, setPartner] = useState(() => {
    const stored = sessionStorage.getItem('bloo_partner')
    return stored ? JSON.parse(stored) : null
  })

  function login(data) {
    sessionStorage.setItem('bloo_partner', JSON.stringify(data))
    setPartner(data)
  }

  function logout() {
    sessionStorage.removeItem('bloo_partner')
    setPartner(null)
  }

  return (
    <AuthContext.Provider value={{ partner, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
