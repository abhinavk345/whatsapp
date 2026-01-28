import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MessageBubble = ({ 
  message, 
  isOwn = false, 
  showAvatar = true,
  isGrouped = false,
  onImageClick,
  onDocumentClick 
}) => {
  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getStatusIcon = () => {
    switch (message?.status) {
      case 'sent':
        return <Icon name="Check" size={14} color="var(--color-muted-foreground)" />;
      case 'delivered':
        return (
          <div className="flex -space-x-1">
            <Icon name="Check" size={14} color="var(--color-muted-foreground)" />
            <Icon name="Check" size={14} color="var(--color-muted-foreground)" />
          </div>
        );
      case 'read':
        return (
          <div className="flex -space-x-1">
            <Icon name="Check" size={14} color="var(--color-primary)" />
            <Icon name="Check" size={14} color="var(--color-primary)" />
          </div>
        );
      default:
        return <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />;
    }
  };

  const renderMessageContent = () => {
    if (message?.type === 'text') {
      return (
        <p className="text-sm md:text-base text-foreground whitespace-pre-wrap break-words">
          {message?.content}
        </p>
      );
    }

    if (message?.type === 'image') {
      return (
        <div className="space-y-2">
          <div 
            className="relative rounded-lg overflow-hidden cursor-pointer group"
            onClick={() => onImageClick && onImageClick(message?.media)}
          >
            <Image
              src={message?.media?.url}
              alt={message?.media?.alt}
              className="w-full h-48 md:h-56 lg:h-64 object-cover transition-smooth group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-background opacity-0 group-hover:opacity-10 transition-smooth" />
          </div>
          {message?.content && (
            <p className="text-sm md:text-base text-foreground whitespace-pre-wrap break-words">
              {message?.content}
            </p>
          )}
        </div>
      );
    }

    if (message?.type === 'video') {
      return (
        <div className="space-y-2">
          <div className="relative rounded-lg overflow-hidden bg-muted">
            <video 
              src={message?.media?.url}
              controls
              className="w-full h-48 md:h-56 lg:h-64 object-cover"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          {message?.content && (
            <p className="text-sm md:text-base text-foreground whitespace-pre-wrap break-words">
              {message?.content}
            </p>
          )}
        </div>
      );
    }

    if (message?.type === 'audio') {
      return (
        <div className="space-y-2">
          <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
            <Icon name="Mic" size={20} color="var(--color-primary)" />
            <audio 
              src={message?.media?.url}
              controls
              className="flex-1 h-8"
            >
              Your browser does not support the audio tag.
            </audio>
          </div>
          {message?.content && (
            <p className="text-sm md:text-base text-foreground whitespace-pre-wrap break-words">
              {message?.content}
            </p>
          )}
        </div>
      );
    }

    if (message?.type === 'document') {
      return (
        <div className="space-y-2">
          <button
            onClick={() => onDocumentClick && onDocumentClick(message?.media)}
            className="flex items-center gap-3 p-3 bg-muted rounded-lg hover:bg-muted/80 transition-smooth w-full"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="FileText" size={20} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-medium text-foreground truncate">
                {message?.media?.name}
              </p>
              <p className="text-xs text-muted-foreground caption">
                {message?.media?.size}
              </p>
            </div>
            <Icon name="Download" size={18} color="var(--color-muted-foreground)" />
          </button>
          {message?.content && (
            <p className="text-sm md:text-base text-foreground whitespace-pre-wrap break-words">
              {message?.content}
            </p>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className={`flex gap-2 md:gap-3 ${isOwn ? 'flex-row-reverse' : 'flex-row'} ${isGrouped ? 'mt-1' : 'mt-4'}`}>
      {showAvatar && !isOwn && (
        <div className="flex-shrink-0">
          <Image
            src={message?.senderAvatar}
            alt={message?.senderAvatarAlt}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
          />
        </div>
      )}
      {!showAvatar && !isOwn && <div className="w-8 md:w-10 flex-shrink-0" />}
      <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} max-w-[75%] md:max-w-[65%]`}>
        {!isGrouped && !isOwn && message?.senderName && (
          <span className="text-xs md:text-sm font-medium text-primary mb-1 px-1">
            {message?.senderName}
          </span>
        )}
        
        <div
          className={`message-bubble ${isGrouped ? 'message-bubble-grouped' : ''} ${
            isOwn 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-card text-card-foreground'
          }`}
        >
          {renderMessageContent()}
          
          <div className={`flex items-center gap-1 mt-2 justify-end ${
            isOwn ? 'text-primary-foreground/70' : 'text-muted-foreground'
          }`}>
            <span className="text-xs caption">
              {formatTime(message?.timestamp)}
            </span>
            {isOwn && (
              <div className="flex items-center">
                {getStatusIcon()}
              </div>
            )}
          </div>
        </div>

        {message?.isForwarded && (
          <div className={`flex items-center gap-1 mt-1 px-1 ${
            isOwn ? 'text-primary-foreground/70' : 'text-muted-foreground'
          }`}>
            <Icon name="CornerUpRight" size={12} />
            <span className="text-xs caption">Forwarded</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;