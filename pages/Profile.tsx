import React, { useState } from 'react';
import { store } from '../services/store';
import { PostCard } from '../components/PostList';
import { Post } from '../types';

const Profile = () => {
  const user = store.getCurrentUser();
  const [activeTab, setActiveTab] = useState<'posts' | 'media'>('posts');
  
  if (!user) return null;

  const allPosts = store.getPosts();
  const myPosts = allPosts.filter(p => p.userId === user.id);
  const myMediaPosts = myPosts.filter(p => !!p.imageUrl);

  return (
    <div className="max-w-4xl mx-auto">
       <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="h-48 bg-gradient-to-r from-rose-400 via-orange-300 to-yellow-200"></div>
          <div className="px-8 pb-8">
             <div className="relative flex justify-between items-end -mt-16 mb-6">
                 <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-3xl border-4 border-white shadow-lg bg-white object-cover" />
                 <button className="bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-gray-50 transition shadow-sm mb-2">
                     Edit Profile
                 </button>
             </div>
             <div>
                 <h1 className="text-3xl font-extrabold text-gray-900">{user.name}</h1>
                 <p className="text-gray-500 font-medium">{user.email}</p>
                 <p className="mt-4 text-gray-700 max-w-2xl leading-relaxed">{user.bio}</p>
             </div>
             
             <div className="flex gap-8 mt-8 border-t border-gray-100 pt-6">
                 <div className="flex flex-col">
                     <span className="font-extrabold text-xl text-gray-900">{myPosts.length}</span>
                     <span className="text-gray-500 text-xs uppercase tracking-wide font-bold">Posts</span>
                 </div>
                 <div className="flex flex-col">
                     <span className="font-extrabold text-xl text-gray-900">1.2k</span>
                     <span className="text-gray-500 text-xs uppercase tracking-wide font-bold">Followers</span>
                 </div>
                 <div className="flex flex-col">
                     <span className="font-extrabold text-xl text-gray-900">450</span>
                     <span className="text-gray-500 text-xs uppercase tracking-wide font-bold">Following</span>
                 </div>
             </div>
          </div>
       </div>

       {/* Tabs */}
       <div className="flex gap-8 border-b border-gray-200 mb-8 px-2">
           <button 
             onClick={() => setActiveTab('posts')}
             className={`pb-4 text-sm font-bold transition-all ${activeTab === 'posts' ? 'text-rose-600 border-b-2 border-rose-600' : 'text-gray-400 hover:text-gray-600'}`}
           >
               Posts
           </button>
           <button 
             onClick={() => setActiveTab('media')}
             className={`pb-4 text-sm font-bold transition-all ${activeTab === 'media' ? 'text-rose-600 border-b-2 border-rose-600' : 'text-gray-400 hover:text-gray-600'}`}
           >
               Media
           </button>
       </div>

       {/* Content */}
       {activeTab === 'posts' && (
           <div className="space-y-6">
               {myPosts.length > 0 ? (
                   myPosts.map(post => <PostCard key={post.id} post={post} onUpdate={() => {}} />)
               ) : (
                   <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                       <p className="text-gray-400 font-medium">No posts yet.</p>
                   </div>
               )}
           </div>
       )}

       {activeTab === 'media' && (
           <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
               {myMediaPosts.length > 0 ? (
                   myMediaPosts.map(post => (
                       <div key={post.id} className="aspect-square bg-gray-100 rounded-2xl overflow-hidden cursor-pointer group relative">
                           <img src={post.imageUrl} alt="" className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
                           <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                       </div>
                   ))
               ) : (
                   <div className="col-span-full text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                       <p className="text-gray-400 font-medium">No media uploaded.</p>
                   </div>
               )}
           </div>
       )}
    </div>
  );
};

export default Profile;