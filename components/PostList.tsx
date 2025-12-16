import React, { useState } from 'react';
import { Post, Comment } from '../types';
import { store } from '../services/store';

interface PostCardProps {
  post: Post;
  onUpdate: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onUpdate }) => {
  const currentUser = store.getCurrentUser();
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const isLiked = currentUser && post.likes.includes(currentUser.id);

  const handleLike = () => {
    if (!currentUser) return;
    const newLikes = isLiked
      ? post.likes.filter(id => id !== currentUser.id)
      : [...post.likes, currentUser.id];
    
    store.updatePost({ ...post, likes: newLikes });
    onUpdate();
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !commentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      text: commentText,
      timestamp: Date.now()
    };

    store.updatePost({ ...post, comments: [...post.comments, newComment] });
    setCommentText('');
    onUpdate();
  };

  const formatDate = (ts: number) => {
    const date = new Date(ts);
    const now = new Date();
    const diff = (now.getTime() - date.getTime()) / 1000;
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8 transition-all hover:shadow-xl hover:shadow-gray-100/50">
      <div className="p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <img src={post.userAvatar} alt={post.userName} className="w-12 h-12 rounded-full object-cover border border-gray-100 p-0.5" />
            <div>
            <h3 className="font-bold text-gray-900 leading-tight">{post.userName}</h3>
            <p className="text-xs font-medium text-gray-400">{formatDate(post.timestamp)}</p>
            </div>
        </div>
        <button className="text-gray-300 hover:text-gray-600">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" /></svg>
        </button>
      </div>
      
      <div className="px-5 pb-3">
        <p className="text-gray-700 leading-relaxed text-[15px] whitespace-pre-wrap">{post.content}</p>
      </div>

      {post.imageUrl && (
        <div className="w-full mt-3">
            <img src={post.imageUrl} alt="Post content" className="w-full h-auto object-cover max-h-[500px]" loading="lazy" />
        </div>
      )}

      <div className="px-5 py-4 flex items-center gap-6">
          <button 
            onClick={handleLike}
            className={`flex items-center gap-2 transition-all duration-300 group ${isLiked ? 'text-rose-500' : 'text-gray-500 hover:text-rose-500'}`}
          >
            <div className={`p-2 rounded-full ${isLiked ? 'bg-rose-50' : 'bg-gray-50 group-hover:bg-rose-50'}`}>
                <svg className={`w-5 h-5 ${isLiked ? 'fill-current' : 'fill-none stroke-current'}`} viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </div>
            <span className="font-semibold text-sm">{post.likes.length}</span>
          </button>
          
          <button 
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-all duration-300 group"
          >
             <div className="p-2 rounded-full bg-gray-50 group-hover:bg-blue-50">
                <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </div>
            <span className="font-semibold text-sm">{post.comments.length}</span>
          </button>
      </div>

      {showComments && (
        <div className="bg-gray-50/50 border-t border-gray-100 p-5">
          <div className="space-y-4 mb-5 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
            {post.comments.map(comment => (
              <div key={comment.id} className="flex gap-3 text-sm">
                <img src={comment.userAvatar} alt="" className="w-8 h-8 rounded-full" />
                <div className="bg-white px-4 py-2 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                    <span className="font-bold text-gray-900 block text-xs mb-0.5">{comment.userName}</span>
                    <span className="text-gray-700">{comment.text}</span>
                </div>
              </div>
            ))}
            {post.comments.length === 0 && <p className="text-gray-400 text-sm text-center py-2">No comments yet. Be the first!</p>}
          </div>
          <form onSubmit={handleComment} className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-grow bg-white border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all"
            />
            <button type="submit" className="bg-gray-900 text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 text-sm font-semibold transition-colors">Post</button>
          </form>
        </div>
      )}
    </div>
  );
};