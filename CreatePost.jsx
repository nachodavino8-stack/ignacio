
import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreatePost(){
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append('title', title);
    form.append('text', text);
    if(file) form.append('image', file);
    try{
      await api.post('/posts', form);
      navigate('/');
    } catch(err){ console.error(err); alert('Error al crear post'); }
  };

  return (
    <form onSubmit={submit} className="space-y-4 bg-white p-4 rounded shadow">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Título" className="w-full p-2 border rounded" />
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Texto..." className="w-full p-2 border rounded" />
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button className="px-4 py-2 bg-blue-600 text-white rounded">Publicar</button>
    </form>
  );
}
