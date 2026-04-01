import React, { useState, useRef, useEffect, useCallback } from 'react';
// FIX: Import Message type.
import type { Message, JewelryDesign } from '../types';
import MessageComponent from './Message';
// FIX: Import getChatResponse.
import { generateDesign, editImage, getChatResponse } from '../services/geminiService';

const FileIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.122 2.122l7.81-7.81" />
    </svg>
);
const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M3.105 2.289a.75.75 0 0 0-.826.95l1.414 4.925A1.5 1.5 0 0 0 5.135 9.25h6.115a.75.75 0 0 1 0 1.5H5.135a1.5 1.5 0 0 0-1.442 1.086L1.უდ28 16.761a.75.75 0 0 0 .826.95l14.433-5.313a.75.75 0 0 0 0-1.392L3.105 2.289Z" />
    </svg>
);


const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'init', sender: 'ai', text: "Welcome to Eterna ✨ — Tell me what kind of jewelry you’re dreaming of today! You can also upload an image for inspiration." }
  ]);
  const [input, setInput] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeJewelryForEdit, setActiveJewelryForEdit] = useState<{ id: string, image: string } | null>(null);
  const [favourites, setFavourites] = useState<JewelryDesign[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedFavourites = localStorage.getItem('eternaFavourites');
      if (savedFavourites) {
        setFavourites(JSON.parse(savedFavourites));
      }
    } catch (error) {
      console.error("Failed to load favourites from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('eternaFavourites', JSON.stringify(favourites));
    } catch (error) {
      console.error("Failed to save favourites to localStorage", error);
    }
  }, [favourites]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleToggleFavourite = (item: JewelryDesign) => {
    setFavourites(prev => {
      const isFavourited = prev.some(fav => fav.id === item.id);
      if (isFavourited) {
        return prev.filter(fav => fav.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const handleEditJewelry = (id: string, view: keyof JewelryDesign['images'], prompt: string) => {
    const jewelryMessage = messages.find(m => m.jewelry?.id === id);
    if (jewelryMessage && jewelryMessage.jewelry) {
        setActiveJewelryForEdit({id: id, image: jewelryMessage.jewelry.images[view]});
        setInput(prompt);
    }
  };

  const handleCustomizeJewelry = async (id: string, change: { material?: string }) => {
    const originalMessage = messages.find(m => m.jewelry?.id === id);
    if (!originalMessage || !originalMessage.jewelry) return;
    
    setInput('');
    setIsLoading(true);

    const userMessage: Message = { id: Date.now().toString(), sender: 'user', text: `Can I see this in ${change.material}?` };
    const loadingMessage: Message = { id: (Date.now() + 1).toString(), sender: 'ai', isLoading: true };

    setMessages(prev => [...prev, userMessage, loadingMessage]);

    try {
        // FIX: Call generateDesign with a single options object.
        const newDesign = await generateDesign({
            prompt: `A ${change.material || originalMessage.jewelry.material} version of: ${originalMessage.jewelry.baseDescription}`,
            imageFile: null,
            jewelryType: originalMessage.jewelry.jewelryType,
            material: change.material || originalMessage.jewelry.material,
            size: originalMessage.jewelry.size
        });
        const aiMessage: Message = { id: (Date.now() + 2).toString(), sender: 'ai', jewelry: newDesign };
        setMessages(prev => [...prev.slice(0, -1), aiMessage]);
    } catch (error) {
        console.error("Customization failed:", error);
        const errorMessage: Message = { id: (Date.now() + 2).toString(), sender: 'ai', text: 'Sorry, I encountered an error trying to customize this design. Please try again.' };
        setMessages(prev => [...prev.slice(0, -1), errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };


  const handleSendMessage = useCallback(async (currentInput: string, currentFile: File | null) => {
    if ((!currentInput.trim() && !currentFile) || isLoading) return;

    const isEditing = !!activeJewelryForEdit;
    const userMessageText = currentInput + (currentFile ? ` [${currentFile.name}]` : '');
    const userMessage: Message = { id: Date.now().toString(), sender: 'user', text: userMessageText };
    const loadingMessage: Message = { id: (Date.now() + 1).toString(), sender: 'ai', isLoading: true };

    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setIsLoading(true);
    setInput('');
    setImageFile(null);
    if(fileInputRef.current) fileInputRef.current.value = "";
    
    try {
        let aiMessage: Message;

        if (isEditing) {
            const editedImage = await editImage(activeJewelryForEdit.image, currentInput);
            aiMessage = { id: (Date.now() + 2).toString(), sender: 'ai', editedImage: editedImage };
        } else if (currentInput.toLowerCase().startsWith('/ask') || currentInput.toLowerCase().startsWith('/search')) {
            const useGrounding = currentInput.toLowerCase().startsWith('/search');
            const query = currentInput.substring(currentInput.indexOf(' ')).trim();
            const response = await getChatResponse(query, useGrounding);
            aiMessage = { id: (Date.now() + 2).toString(), sender: 'ai', text: response.text, sources: response.sources };
        } else {
            // FIX: Call generateDesign with a single options object.
            const newDesign = await generateDesign({
                prompt: currentInput,
                imageFile: currentFile,
                jewelryType: 'Ring',
                material: 'Silver-plated',
                size: '7'
            });
            aiMessage = { id: (Date.now() + 2).toString(), sender: 'ai', jewelry: newDesign };
        }

        setMessages(prev => [...prev.slice(0, -1), aiMessage]);
    } catch (error) {
        console.error("API Call failed:", error);
        const errorMessage: Message = { id: (Date.now() + 2).toString(), sender: 'ai', text: 'I seem to be having trouble creating right now. Please check the console for errors and try again.' };
        setMessages(prev => [...prev.slice(0, -1), errorMessage]);
    } finally {
        setIsLoading(false);
        setActiveJewelryForEdit(null);
    }
  }, [isLoading, activeJewelryForEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input, imageFile);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
            {messages.map(msg => <MessageComponent 
              key={msg.id} 
              message={msg} 
              onEditJewelry={handleEditJewelry} 
              onCustomizeJewelry={handleCustomizeJewelry}
              isFavourite={!!msg.jewelry && favourites.some(fav => fav.id === msg.jewelry!.id)}
              onToggleFavourite={handleToggleFavourite}
            />)}
            <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="p-4 md:p-6 bg-white/50 backdrop-blur-sm border-t border-stone-200">
        <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="flex items-center gap-2 p-2 bg-white rounded-full border border-stone-200 shadow-sm focus-within:ring-2 focus-within:ring-rose-300 transition-shadow">
                <input type="file" ref={fileInputRef} onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)} className="hidden" accept="image/*"/>
                <button type="button" onClick={() => fileInputRef.current?.click()} className={`p-2 rounded-full transition-colors ${imageFile ? 'bg-rose-100 text-rose-600' : 'text-stone-500 hover:bg-stone-100'}`}>
                    <FileIcon className="w-6 h-6"/>
                </button>
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder={activeJewelryForEdit ? "Describe your edit..." : "Describe your jewelry design..."}
                    className="w-full bg-transparent outline-none text-stone-700 placeholder:text-stone-400"
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || (!input.trim() && !imageFile)} className="bg-rose-500 text-white rounded-full p-2.5 hover:bg-rose-600 transition-all disabled:bg-stone-300 disabled:cursor-not-allowed transform hover:scale-110">
                    <SendIcon className="w-5 h-5"/>
                </button>
            </form>
            <p className="text-xs text-stone-400 mt-2 text-center">
                Start with a description or use <code className="bg-stone-100 px-1 rounded">/ask</code> for questions and <code className="bg-stone-100 px-1 rounded">/search</code> for up-to-date info.
            </p>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;