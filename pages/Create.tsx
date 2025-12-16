import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '../services/store';

const Create = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = store.getCurrentUser();
    if (!user) return;

    if (!content.trim() && !imageUrl.trim()) {
      alert("Please add some text or an image.");
      return;
    }

    setIsLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      store.addPost({
        id: Date.now().toString(),
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        content,
        imageUrl: imageUrl || undefined,
        likes: [],
        comments: [],
        timestamp: Date.now()
      });
      setIsLoading(false);
      navigate('/');
    }, 600);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              setImageUrl(reader.result as string);
          };
          reader.readAsDataURL(file);
      }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-8 border border-white">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Create Post</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <textarea
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-5 h-40 focus:bg-white focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition resize-none text-lg text-gray-800 placeholder-gray-400"
              placeholder="What's happening in your world?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
            <div className="absolute bottom-4 right-4 text-xs text-gray-400 font-medium">
                {content.length} chars
            </div>
          </div>

          <div>
             <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Media</label>
             <div className="flex items-center gap-4">
                <label className={`cursor-pointer flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all ${imageUrl ? 'bg-gray-100 text-gray-600' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    <span>{imageUrl ? 'Change Image' : 'Add Photo'}</span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
                {imageUrl && (
                    <button type="button" onClick={() => setImageUrl('')} className="text-red-500 text-sm hover:underline font-medium">Remove</button>
                )}
             </div>
             {imageUrl && (
                 <div className="mt-4 relative rounded-2xl overflow-hidden border border-gray-100 shadow-md">
                     <img src={imageUrl} alt="Preview" className="w-full h-64 object-cover" />
                 </div>
             )}
          </div>

          <div className="flex justify-end pt-2">
             <button 
                type="submit" 
                disabled={isLoading}
                className={`bg-rose-600 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-rose-200 hover:bg-rose-700 hover:shadow-xl transition transform active:scale-95 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
             >
                {isLoading ? 'Publishing...' : 'Publish to Feed'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;