import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Image from '../AppImage';
import Input from './Input';

const ChatSidebar = ({ isOpen = false, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  const conversations = [
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: '/assets/images/avatar-placeholder.png',
      lastMessage: 'Hey! How are you doing?',
      timestamp: '2:30 PM',
      unreadCount: 3,
      online: true,
      typing: false
    },
    {
      id: 2,
      name: 'Tech Team',
      avatar: '/assets/images/avatar-placeholder.png',
      lastMessage: 'Meeting at 3 PM today',
      timestamp: '1:45 PM',
      unreadCount: 0,
      online: false,
      typing: false,
      isGroup: true
    },
    {
      id: 3,
      name: 'Mike Chen',
      avatar: '/assets/images/avatar-placeholder.png',
      lastMessage: 'Thanks for the help!',
      timestamp: '12:20 PM',
      unreadCount: 0,
      online: true,
      typing: false
    },
    {
      id: 4,
      name: 'Design Squad',
      avatar: '/assets/images/avatar-placeholder.png',
      lastMessage: 'New mockups are ready',
      timestamp: '11:30 AM',
      unreadCount: 5,
      online: false,
      typing: false,
      isGroup: true
    },
    {
      id: 5,
      name: 'Emma Wilson',
      avatar: '/assets/images/avatar-placeholder.png',
      lastMessage: 'See you tomorrow!',
      timestamp: 'Yesterday',
      unreadCount: 0,
      online: false,
      typing: true
    }
  ];

  const filteredConversations = conversations?.filter(conv =>
    conv?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const handleConversationClick = (conversationId) => {
    navigate('/main-chat-interface', { state: { conversationId } });
    if (onClose) onClose();
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e?.target?.value);
  };

  const handleNewChat = () => {
    navigate('/contact-management');
    if (onClose) onClose();
  };

  return (
    <>
      <aside
        className={`fixed lg:fixed top-16 left-0 h-[calc(100vh-4rem)] w-80 bg-card border-r border-border z-90 transition-smooth ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-heading font-semibold text-card-foreground">
                Chats
              </h2>
              <button
                onClick={handleNewChat}
                className="p-2 rounded-md hover:bg-muted transition-smooth touch-target"
                aria-label="New chat"
              >
                <Icon name="Plus" size={20} color="var(--color-primary)" />
              </button>
            </div>

            <div className="relative">
              <Input
                type="search"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="pl-10"
              />
              <Icon
                name="Search"
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto chat-container">
            {filteredConversations?.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                <Icon name="MessageSquareOff" size={48} className="text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No conversations found</p>
              </div>
            ) : (
              <div className="py-2">
                {filteredConversations?.map((conversation) => (
                  <button
                    key={conversation?.id}
                    onClick={() => handleConversationClick(conversation?.id)}
                    className="w-full px-4 py-3 hover:bg-muted transition-smooth flex items-center gap-3 touch-target"
                  >
                    <div className="relative flex-shrink-0">
                      <Image
                        src={conversation?.avatar}
                        alt={conversation?.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {conversation?.online && (
                        <span className="status-indicator absolute bottom-0 right-0 bg-success border-2 border-card"></span>
                      )}
                      {conversation?.isGroup && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                          <Icon name="Users" size={12} color="var(--color-primary-foreground)" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-card-foreground truncate">
                          {conversation?.name}
                        </h3>
                        <span className="caption text-muted-foreground flex-shrink-0 ml-2">
                          {conversation?.timestamp}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation?.typing ? (
                            <span className="flex items-center gap-1">
                              <span className="animate-pulse">typing</span>
                              <span className="flex gap-1">
                                <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                              </span>
                            </span>
                          ) : (
                            conversation?.lastMessage
                          )}
                        </p>
                        {conversation?.unreadCount > 0 && (
                          <span className="flex-shrink-0 ml-2 min-w-[20px] h-5 px-1.5 bg-primary text-primary-foreground rounded-full text-xs font-medium flex items-center justify-center">
                            {conversation?.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
      {isOpen && (
        <div
          className="fixed inset-0 bg-background z-40 lg:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
};

export default ChatSidebar;