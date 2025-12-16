import React, { useState, useEffect } from 'react';
import { PostCard } from '../components/PostList';
import { store } from '../services/store';
import { Post } from '../types';

const Home = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = () => {
    setPosts(store.getPosts());
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
         <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Your Feed</h1>
         <button onClick={fetchPosts} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            Refresh
         </button>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-rose-500"></div>
        </div>
      ) : posts.length > 0 ? (
        posts.map(post => (
          <PostCard key={post.id} post={post} onUpdate={fetchPosts} />
        ))
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
          <div className="text-4xl mb-4">📭</div>
          <h3 className="text-lg font-bold text-gray-900">It's quiet here</h3>
          <p className="text-gray-500 mt-2">Follow more people or create the first post!</p>
        </div>
      )}
    </div>
  );
};

export default Home;