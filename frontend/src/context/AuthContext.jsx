import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'

  useEffect(() => {
    if (token) {
      // Fetch user profile if token exists
      fetch('http://localhost:8000/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        if (res.ok) return res.json();
        throw new Error('Token invalide');
      })
      .then(data => setUser(data))
      .catch(() => logout());
    }
  }, [token]);

  const login = async (username, password) => {
    const res = await fetch('http://localhost:8000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    if (res.ok) {
      const data = await res.json();
      setToken(data.access_token);
      localStorage.setItem('token', data.access_token);
      setIsAuthModalOpen(false);
      return { success: true };
    }
    return { success: false, error: 'Identifiants invalides' };
  };

  const register = async (id_user, nom, prenom, password, roleType) => {
    let endpoint = 'http://localhost:8000/api/users';
    let bodyData = {
      id_user: id_user,
      nom: nom,
      prenom: prenom,
      mot_de_passe: password,
      role: 'admin' // Par défaut on les met admin s'ils s'inscrivent comme agence
    };

    if (roleType === 'client') {
      endpoint = 'http://localhost:8000/api/clients';
      bodyData = {
        id_client: id_user,
        nom: nom,
        prenom: prenom,
        mot_de_passe: password,
        adresse: "Adresse par défaut", // Champs requis pour client
        tel: "0000000000",
        cin: `CIN-${Math.floor(Math.random() * 100000)}`,
        num_permis: `PERM-${Math.floor(Math.random() * 100000)}`
      };
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyData)
    });

    if (res.ok) {
      // Si l'inscription réussit, on connecte l'utilisateur
      return await login(id_user, password);
    }
    
    // Pour aider à déboguer, on peut essayer de récupérer le message d'erreur de l'API
    let errorMsg = 'Erreur lors de la création du compte.';
    try {
      const errorData = await res.json();
      if (errorData.detail) errorMsg = errorData.detail;
    } catch (e) {}

    return { success: false, error: errorMsg };
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAuthModalOpen, authMode, openAuthModal, closeAuthModal, setAuthMode }}>
      {children}
    </AuthContext.Provider>
  );
}
