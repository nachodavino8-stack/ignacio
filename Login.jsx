
import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch(err){ alert('Credenciales inválidas'); }
  };

  return (
    <form onSubmit={login} className="space-y-4 bg-white p-4 rounded shadow">
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" className="w-full p-2 border rounded" />
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Entrar</button>
    </form>
  );
}
