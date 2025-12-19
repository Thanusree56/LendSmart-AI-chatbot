
import React from 'react';
import { Message } from '../types';
import { BOT_AVATAR } from '../constants';
import ActionButtons from './ActionButtons';

interface ChatMessageProps {
  message: Message;
  onActionClick: (payload: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onActionClick }) => {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex w-full mb-6 ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 
          ${isBot ? 'bg-indigo-600 mr-3' : 'bg-slate-200 ml-3'}`}>
          {isBot ? BOT_AVATAR : (
            <span className="text-xs font-bold text-slate-600">You</span>
          )}
        </div>
        
        <div className="flex flex-col">
          <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed
            ${isBot 
              ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-none' 
              : 'bg-indigo-600 text-white rounded-tr-none'
            } ${message.isError ? 'bg-red-50 border-red-100 text-red-600' : ''}`}>
            
            <div className="whitespace-pre-wrap">{message.text}</div>
            
            {message.actions && message.actions.length > 0 && (
              <ActionButtons actions={message.actions} onActionClick={onActionClick} />
            )}
          </div>
          
          <span className={`text-[10px] mt-1 text-slate-400 font-medium px-1
            ${isBot ? 'text-left' : 'text-right'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
