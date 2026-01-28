import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MessageInput = ({ 
  onSendMessage, 
  onAttachmentClick,
  onEmojiClick,
  disabled = false 
}) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const textareaRef = useRef(null);
  const recordingIntervalRef = useRef(null);

  const handleMessageChange = (e) => {
    setMessage(e?.target?.value);
    adjustTextareaHeight();
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef?.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea?.scrollHeight, 120)}px`;
    }
  };

  const handleSend = () => {
    if (message?.trim() && !disabled) {
      onSendMessage({ type: 'text', content: message?.trim() });
      setMessage('');
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSend();
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    setRecordingDuration(0);
    recordingIntervalRef.current = setInterval(() => {
      setRecordingDuration(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (recordingIntervalRef?.current) {
      clearInterval(recordingIntervalRef?.current);
    }
    if (recordingDuration > 0) {
      onSendMessage({ 
        type: 'audio', 
        duration: recordingDuration,
        content: `Voice message (${recordingDuration}s)` 
      });
    }
    setRecordingDuration(0);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card border-t border-border p-3 md:p-4">
      {isRecording ? (
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={stopRecording}
            className="p-2 md:p-3 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-smooth touch-target flex-shrink-0"
            aria-label="Stop recording"
          >
            <Icon name="Square" size={20} />
          </button>

          <div className="flex-1 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 md:w-3 md:h-3 bg-destructive rounded-full animate-pulse"></div>
              <span className="text-sm md:text-base font-medium text-destructive data-text">
                {formatDuration(recordingDuration)}
              </span>
            </div>
            
            <div className="flex-1 h-8 md:h-10 bg-muted rounded-lg flex items-center px-3 overflow-hidden">
              <div className="flex items-end gap-0.5 h-full">
                {Array.from({ length: 30 })?.map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-primary rounded-full animate-pulse"
                    style={{
                      height: `${Math.random() * 60 + 40}%`,
                      animationDelay: `${i * 50}ms`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <span className="text-xs md:text-sm text-muted-foreground caption hidden sm:block">
            Slide to cancel
          </span>
        </div>
      ) : (
        <div className="flex items-end gap-2 md:gap-3">
          <button
            onClick={onEmojiClick}
            disabled={disabled}
            className="p-2 rounded-md hover:bg-muted transition-smooth touch-target flex-shrink-0 disabled:opacity-50"
            aria-label="Add emoji"
          >
            <Icon name="Smile" size={20} />
          </button>

          <button
            onClick={onAttachmentClick}
            disabled={disabled}
            className="p-2 rounded-md hover:bg-muted transition-smooth touch-target flex-shrink-0 disabled:opacity-50"
            aria-label="Attach file"
          >
            <Icon name="Paperclip" size={20} />
          </button>

          <div className="flex-1 min-w-0">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleMessageChange}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              disabled={disabled}
              rows={1}
              className="w-full px-4 py-2 md:py-3 bg-muted text-foreground rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring text-sm md:text-base disabled:opacity-50"
              style={{ maxHeight: '120px' }}
            />
          </div>

          {message?.trim() ? (
            <Button
              onClick={handleSend}
              disabled={disabled}
              size="icon"
              className="flex-shrink-0"
              aria-label="Send message"
            >
              <Icon name="Send" size={20} />
            </Button>
          ) : (
            <button
              onMouseDown={startRecording}
              onMouseUp={stopRecording}
              onMouseLeave={stopRecording}
              onTouchStart={startRecording}
              onTouchEnd={stopRecording}
              disabled={disabled}
              className="p-2 md:p-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth touch-target flex-shrink-0 disabled:opacity-50"
              aria-label="Record voice message"
            >
              <Icon name="Mic" size={20} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default MessageInput;