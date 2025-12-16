import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/gemini';
import { ImageSize } from '../types';

const Generate = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>(ImageSize.Size1K);
  const [resultImage, setResultImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [hasKey, setHasKey] = useState(false);
  const [checkingKey, setCheckingKey] = useState(true);

  useEffect(() => {
    checkKeyStatus();
  }, []);

  const checkKeyStatus = async () => {
    setCheckingKey(true);
    try {
      const status = await geminiService.checkApiKey();
      setHasKey(status);
    } catch (e) {
      console.warn("Could not check API key status", e);
    } finally {
      setCheckingKey(false);
    }
  };

  const handleSelectKey = async () => {
    try {
      await geminiService.promptApiKeySelection();
      await checkKeyStatus(); 
    } catch (e) {
      setError("Failed to select API Key. Please try again.");
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError('');
    setResultImage('');

    try {
      const currentKeyStatus = await geminiService.checkApiKey();
      if (!currentKeyStatus) {
         setHasKey(false);
         setLoading(false);
         return; 
      }

      const base64Image = await geminiService.generateImage(prompt, size);
      setResultImage(base64Image);
    } catch (err: any) {
      if (err.message && err.message.includes("Requested entity was not found")) {
         setError("API Key invalid or expired. Please select a key again.");
         setHasKey(false);
      } else {
         setError("Failed to generate image. Please try a different prompt or check your connection.");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `yumi-art-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (checkingKey) {
    return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500"></div>
        </div>
    );
  }

  if (!hasKey) {
      return (
          <div className="max-w-md mx-auto mt-10 text-center bg-white p-8 rounded-3xl shadow-2xl shadow-rose-100/50 border border-white">
              <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">🎨</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Unlock Yumi Studio</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">Connect your account to access the high-fidelity <strong>Gemini 3 Pro</strong> image engine.</p>
              
              <button 
                onClick={handleSelectKey}
                className="w-full bg-rose-600 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-rose-700 transition shadow-lg shadow-rose-200"
              >
                Connect API Key
              </button>
              <div className="mt-4 text-xs text-gray-400">
                 <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-rose-600">Billing Information</a>
              </div>
          </div>
      );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Controls */}
        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-white">
          <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Yumi Studio</h1>
          </div>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 ml-1">Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your imagination... e.g. A cyberpunk cat sitting on a neon rooftop in Tokyo"
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 h-36 focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition resize-none text-gray-800"
              ></textarea>
            </div>

            <div>
               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 ml-1">Resolution</label>
               <div className="grid grid-cols-3 gap-3">
                  {[ImageSize.Size1K, ImageSize.Size2K, ImageSize.Size4K].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`py-3 px-3 rounded-xl border text-sm font-bold transition-all ${
                            size === s 
                            ? 'bg-gray-900 text-white border-gray-900 shadow-lg' 
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                          {s}
                      </button>
                  ))}
               </div>
            </div>

            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 ${
                  loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-purple-200 hover:to-indigo-500'
              }`}
            >
               {loading ? (
                   <span className="flex items-center justify-center space-x-2">
                       <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                       <span>Creating Magic...</span>
                   </span>
               ) : 'Generate Artwork'}
            </button>
          </form>
          
          {error && (
              <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 flex items-start gap-2">
                  <span className="mt-0.5">⚠️</span>
                  <span>{error}</span>
              </div>
          )}
        </div>

        {/* Preview */}
        <div className="bg-gray-900 rounded-3xl shadow-2xl shadow-gray-400/20 overflow-hidden flex flex-col items-center justify-center min-h-[500px] relative border-4 border-white group">
            {resultImage ? (
                <>
                    <img src={resultImage} alt="Generated result" className="w-full h-full object-contain" />
                    <div className="absolute bottom-6 right-6 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={downloadImage} className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition shadow-lg border border-white/20">
                             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                         </button>
                    </div>
                </>
            ) : (
                <div className="text-center p-8">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/10">
                        <span className="text-4xl">✨</span>
                    </div>
                    <p className="text-gray-400 font-bold text-lg">Your masterpiece awaits</p>
                    <p className="text-gray-600 text-sm mt-2">Powered by Gemini 3 Pro</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Generate;