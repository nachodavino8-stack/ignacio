
import React, { useEffect, useState } from 'react';
import api from '../api';
import PostCard from '../components/PostCard';

export default function Feed(){
  const [posts, setPosts] = useState([]);
  useEffect(() => { api.get('/posts').then(res => setPosts(res.data)).catch(console.error); }, []);
  return (
    <div className="space-y-4">
      {posts.map(p => <PostCard key={p._id} post={p} />)}
    </div>
  );
}
