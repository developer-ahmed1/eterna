import React from 'react';
// FIX: Import Message type from types.ts
import type { Message as MessageType, JewelryDesign } from '../types';
import LoadingSpinner from './LoadingSpinner';
import GeneratedJewelry from './GeneratedJewelry';

interface MessageProps {
  message: MessageType;
  onEditJewelry: (id: string, view: keyof JewelryDesign['images'], prompt: string) => void;
  onCustomizeJewelry: (id: string, change: { material?: string }) => void;
  isFavourite: boolean;
  onToggleFavourite: (item: JewelryDesign) => void;
}

const Message: React.FC<MessageProps> = ({ message, onEditJewelry, onCustomizeJewelry, isFavourite, onToggleFavourite }) => {
  const isUser = message.sender === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-xl px-4 py-3 rounded-2xl shadow-sm ${isUser ? 'bg-rose-500 text-white' : 'bg-white text-stone-800 border border-stone-200/80'}`}>
        {message.isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            {message.text && <p className="text-base">{message.text}</p>}
            {/* FIX: Correctly pass props to GeneratedJewelry with adapter functions to match signatures. */}
            {message.jewelry && (
              <GeneratedJewelry
                jewelry={message.jewelry}
                onEdit={(view, prompt) => onEditJewelry(message.jewelry!.id, view, prompt)}
                onCustomize={(change) => onCustomizeJewelry(message.jewelry!.id, change)}
                isFavourite={isFavourite}
                onToggleFavourite={() => onToggleFavourite(message.jewelry!)}
              />
            )}
            {message.editedImage && (
              <div className="mt-2">
                <p className="text-stone-600 mb-2 font-serif">Here is the edited image:</p>
                <img src={message.editedImage} alt="Edited result" className="rounded-lg border border-stone-200" />
              </div>
            )}
            {message.sources && message.sources.length > 0 && (
                <div className="mt-3 pt-3 border-t border-stone-200">
                    <h4 className="text-xs font-semibold text-stone-500 mb-1">Sources:</h4>
                    <ul className="text-xs list-disc pl-4">
                        {message.sources.map((source, index) => (
                            <li key={index}>
                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-rose-600 hover:underline">
                                    {source.title || source.uri}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Message;