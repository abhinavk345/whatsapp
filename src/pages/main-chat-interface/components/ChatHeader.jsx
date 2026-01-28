import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ChatHeader = ({ 
  contact, 
  onMenuClick,
  onSearchClick,
  onCallClick,
  onVideoCallClick 
}) => {
  const navigate = useNavigate();

  const formatLastSeen = (date) => {
    const now = new Date();
    const lastSeen = new Date(date);
    const diffMs = now - lastSeen;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'online';
    if (diffMins < 60) return `last seen ${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `last seen ${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `last seen ${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return `last seen ${lastSeen?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const handleBackClick = () => {
    navigate('/main-chat-interface');
  };

  return (
    <div className="h-16 bg-card border-b border-border px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          onClick={handleBackClick}
          className="lg:hidden p-2 -ml-2 rounded-md hover:bg-muted transition-smooth touch-target"
          aria-label="Back to conversations"
        >
          <Icon name="ArrowLeft" size={20} />
        </button>

        <div className="relative flex-shrink-0">
          <Image
            src={contact?.avatar}
            alt={contact?.avatarAlt}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
          />
          {contact?.online && (
            <span className="status-indicator absolute bottom-0 right-0 bg-success border-2 border-card"></span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="font-medium text-card-foreground truncate text-sm md:text-base">
            {contact?.name}
          </h2>
          <div className="flex items-center gap-2">
            {contact?.typing ? (
              <div className="flex items-center gap-1">
                <span className="text-xs md:text-sm text-primary caption">typing</span>
                <div className="flex gap-1">
                  <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            ) : (
              <p className="text-xs md:text-sm text-muted-foreground caption truncate">
                {contact?.online ? 'online' : formatLastSeen(contact?.lastSeen)}
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 md:gap-2">
        <button
          onClick={onSearchClick}
          className="p-2 rounded-md hover:bg-muted transition-smooth touch-target hidden md:flex"
          aria-label="Search in conversation"
        >
          <Icon name="Search" size={20} />
        </button>

        <button
          onClick={onCallClick}
          className="p-2 rounded-md hover:bg-muted transition-smooth touch-target"
          aria-label="Voice call"
        >
          <Icon name="Phone" size={20} />
        </button>

        <button
          onClick={onVideoCallClick}
          className="p-2 rounded-md hover:bg-muted transition-smooth touch-target hidden sm:flex"
          aria-label="Video call"
        >
          <Icon name="Video" size={20} />
        </button>

        <button
          onClick={onMenuClick}
          className="p-2 rounded-md hover:bg-muted transition-smooth touch-target"
          aria-label="More options"
        >
          <Icon name="MoreVertical" size={20} />
        </button>
      </div>
    </div>
  );
};

export default ChatHeader;