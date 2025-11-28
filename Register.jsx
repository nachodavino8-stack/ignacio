
import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post('/auth/register', { email, username, password });
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch(err){ alert('Error al registrar'); }
  };

  return (
    <form onSubmit={register} className="space-y-4 bg-white p-4 rounded shadow">
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Usuario" className="w-full p-2 border rounded" />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" className="w-full p-2 border rounded" />
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Registrar</button>
    </form>
  );
}
