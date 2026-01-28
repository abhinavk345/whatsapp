import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import ChatSidebar from '../../components/ui/ChatSidebar';
import ModalManager from '../../components/ui/ModalManager';
import ChatHeader from './components/ChatHeader';
import MessageBubble from './components/MessageBubble';
import MessageInput from './components/MessageInput';
import EmojiPicker from './components/EmojiPicker';
import AttachmentMenu from './components/AttachmentMenu';
import MessageContextMenu from './components/MessageContextMenu';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';
import Button from '../../components/ui/Button';

const MainChatInterface = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeConversationId, setActiveConversationId] = useState(location?.state?.conversationId || 1);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [showContextMenu, setShowContextMenu] = useState(null);
  const [showImageModal, setShowImageModal] = useState(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  const contacts = [
  {
    id: 1,
    name: 'Sarah Johnson',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
    avatarAlt: 'Professional woman with blonde hair in business attire smiling at camera',
    online: true,
    typing: false,
    lastSeen: new Date(Date.now() - 300000)
  },
  {
    id: 2,
    name: 'Mike Chen',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_144f5236b-1763295524542.png",
    avatarAlt: 'Asian man with black hair wearing casual blue shirt outdoors',
    online: true,
    typing: false,
    lastSeen: new Date(Date.now() - 120000)
  },
  {
    id: 3,
    name: 'Emma Wilson',
    avatar: "https://images.unsplash.com/photo-1725497911748-b5d7e71d3a21",
    avatarAlt: 'Young woman with brown hair in red sweater smiling warmly',
    online: false,
    typing: false,
    lastSeen: new Date(Date.now() - 7200000)
  }];


  const [messages, setMessages] = useState([
  {
    id: 1,
    senderId: 1,
    senderName: 'Sarah Johnson',
    senderAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
    senderAvatarAlt: 'Professional woman with blonde hair in business attire smiling at camera',
    type: 'text',
    content: 'Hey! How are you doing today?',
    timestamp: new Date(Date.now() - 3600000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 2,
    senderId: 'me',
    type: 'text',
    content: "I'm doing great! Just finished a big project. How about you?",
    timestamp: new Date(Date.now() - 3540000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 3,
    senderId: 1,
    senderName: 'Sarah Johnson',
    senderAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
    senderAvatarAlt: 'Professional woman with blonde hair in business attire smiling at camera',
    type: 'text',
    content: "That's awesome! Congratulations! 🎉",
    timestamp: new Date(Date.now() - 3480000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 4,
    senderId: 'me',
    type: 'image',
    content: 'Check out this amazing sunset I captured!',
    media: {
      url: "https://images.unsplash.com/photo-1709814395576-f2ff7f60fbf3",
      alt: 'Vibrant orange and pink sunset over calm ocean waters with silhouetted palm trees in foreground'
    },
    timestamp: new Date(Date.now() - 3420000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 5,
    senderId: 1,
    senderName: 'Sarah Johnson',
    senderAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
    senderAvatarAlt: 'Professional woman with blonde hair in business attire smiling at camera',
    type: 'text',
    content: 'Wow! That is absolutely stunning! Where did you take this?',
    timestamp: new Date(Date.now() - 3360000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 6,
    senderId: 'me',
    type: 'text',
    content: 'At the beach near my place. The weather was perfect!',
    timestamp: new Date(Date.now() - 3300000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 7,
    senderId: 1,
    senderName: 'Sarah Johnson',
    senderAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
    senderAvatarAlt: 'Professional woman with blonde hair in business attire smiling at camera',
    type: 'document',
    content: 'Here is the presentation we discussed',
    media: {
      name: 'Q4_Marketing_Strategy.pdf',
      size: '2.4 MB',
      url: '#'
    },
    timestamp: new Date(Date.now() - 1800000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 8,
    senderId: 'me',
    type: 'text',
    content: 'Thanks! I will review it and get back to you.',
    timestamp: new Date(Date.now() - 1740000),
    status: 'delivered',
    isForwarded: false
  },
  {
    id: 9,
    senderId: 1,
    senderName: 'Sarah Johnson',
    senderAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18811c304-1763296452128.png",
    senderAvatarAlt: 'Professional woman with blonde hair in business attire smiling at camera',
    type: 'audio',
    content: '',
    media: {
      url: '#',
      duration: 45
    },
    timestamp: new Date(Date.now() - 900000),
    status: 'read',
    isForwarded: false
  },
  {
    id: 10,
    senderId: 'me',
    type: 'text',
    content: 'Perfect! Let me know if you need anything else.',
    timestamp: new Date(Date.now() - 300000),
    status: 'sent',
    isForwarded: false
  }]
  );

  const activeContact = contacts?.find((c) => c?.id === activeConversationId);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (location?.state?.conversationId) {
      setActiveConversationId(location?.state?.conversationId);
    }
  }, [location?.state]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (messageData) => {
    const newMessage = {
      id: messages?.length + 1,
      senderId: 'me',
      type: messageData?.type,
      content: messageData?.content,
      media: messageData?.media,
      timestamp: new Date(),
      status: 'sent',
      isForwarded: false
    };

    setMessages((prev) => [...prev, newMessage]);
    setShowEmojiPicker(false);

    setTimeout(() => {
      setMessages((prev) =>
      prev?.map((msg) =>
      msg?.id === newMessage?.id ? { ...msg, status: 'delivered' } : msg
      )
      );
    }, 1000);

    setTimeout(() => {
      setMessages((prev) =>
      prev?.map((msg) =>
      msg?.id === newMessage?.id ? { ...msg, status: 'read' } : msg
      )
      );
    }, 2000);
  };

  const handleEmojiSelect = (emoji) => {
    const messageInput = document.querySelector('textarea');
    if (messageInput) {
      const start = messageInput?.selectionStart;
      const end = messageInput?.selectionEnd;
      const text = messageInput?.value;
      const newText = text?.substring(0, start) + emoji + text?.substring(end);
      messageInput.value = newText;
      messageInput?.focus();
      messageInput?.setSelectionRange(start + emoji?.length, start + emoji?.length);
      messageInput?.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  const handleAttachmentSelect = (type, files) => {
    if (type === 'image' && files && files?.length > 0) {
      files?.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          handleSendMessage({
            type: 'image',
            content: '',
            media: {
              url: e?.target?.result,
              alt: `User uploaded image showing ${file?.name}`
            }
          });
        };
        reader?.readAsDataURL(file);
      });
    } else if (type === 'document' && files && files?.length > 0) {
      const file = files?.[0];
      handleSendMessage({
        type: 'document',
        content: '',
        media: {
          name: file?.name,
          size: `${(file?.size / 1024 / 1024)?.toFixed(2)} MB`,
          url: '#'
        }
      });
    } else if (type === 'audio' && files && files?.length > 0) {
      handleSendMessage({
        type: 'audio',
        content: '',
        media: {
          url: '#',
          duration: 0
        }
      });
    } else if (type === 'contact') {
      handleSendMessage({
        type: 'text',
        content: '📇 Contact: John Doe\n📱 +1 234 567 8900'
      });
    }
  };

  const handleMessageContextMenu = (e, message) => {
    e?.preventDefault();
    setShowContextMenu({
      message,
      position: { x: e?.clientX, y: e?.clientY }
    });
  };

  const handleReply = (message) => {
    console.log('Reply to:', message);
  };

  const handleForward = (message) => {
    console.log('Forward:', message);
  };

  const handleCopy = (message) => {
    if (message?.type === 'text') {
      navigator.clipboard?.writeText(message?.content);
    }
  };

  const handleDelete = (message) => {
    setMessages((prev) => prev?.filter((m) => m?.id !== message?.id));
  };

  const handleSearch = () => {
    setShowSearchModal(true);
  };

  const filteredMessages = searchQuery ?
  messages?.filter((msg) =>
  msg?.type === 'text' && msg?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  ) :
  [];

  const groupMessages = () => {
    const grouped = [];
    let currentGroup = null;

    messages?.forEach((message, index) => {
      const isOwn = message?.senderId === 'me';
      const prevMessage = messages?.[index - 1];
      const nextMessage = messages?.[index + 1];

      const isSameSender = prevMessage && prevMessage?.senderId === message?.senderId;
      const isNextSameSender = nextMessage && nextMessage?.senderId === message?.senderId;

      const timeDiff = prevMessage ?
      (new Date(message.timestamp) - new Date(prevMessage.timestamp)) / 1000 / 60 :
      999;

      const shouldGroup = isSameSender && timeDiff < 5;

      if (!shouldGroup) {
        currentGroup = {
          senderId: message?.senderId,
          messages: [message],
          showAvatar: !isOwn
        };
        grouped?.push(currentGroup);
      } else {
        currentGroup?.messages?.push(message);
      }
    });

    return grouped;
  };

  if (!activeContact) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader />
        <div className="pt-16 flex h-[calc(100vh-4rem)]">
          <ChatSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
          <div className="flex-1 flex items-center justify-center lg:ml-80">
            <div className="text-center p-6">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="MessageCircle" size={48} color="var(--color-primary)" />
              </div>
              <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-2">
                Welcome to WhatsApp Clone
              </h2>
              <p className="text-muted-foreground mb-6">
                Select a conversation to start messaging
              </p>
              <Button
                onClick={() => setIsSidebarOpen(true)}
                iconName="MessageSquare"
                iconPosition="left"
                className="lg:hidden">

                View Conversations
              </Button>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      <div className="pt-16 flex h-[calc(100vh-4rem)]">
        <ChatSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <div className="flex-1 flex flex-col lg:ml-80">
          <ChatHeader
            contact={activeContact}
            onMenuClick={() => {}}
            onSearchClick={handleSearch}
            onCallClick={() => {}}
            onVideoCallClick={() => {}} />


          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto chat-container bg-background p-4 md:p-6">

            {groupMessages()?.map((group, groupIndex) =>
            <div key={groupIndex}>
                {group?.messages?.map((message, msgIndex) =>
              <div
                key={message?.id}
                onContextMenu={(e) => handleMessageContextMenu(e, message)}>

                    <MessageBubble
                  message={message}
                  isOwn={message?.senderId === 'me'}
                  showAvatar={msgIndex === group?.messages?.length - 1 && group?.showAvatar}
                  isGrouped={msgIndex > 0}
                  onImageClick={(media) => setShowImageModal(media)}
                  onDocumentClick={(media) => console.log('Download:', media)} />

                  </div>
              )}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="relative">
            {showEmojiPicker &&
            <EmojiPicker
              onEmojiSelect={handleEmojiSelect}
              onClose={() => setShowEmojiPicker(false)} />

            }
            {showAttachmentMenu &&
            <AttachmentMenu
              onSelect={handleAttachmentSelect}
              onClose={() => setShowAttachmentMenu(false)} />

            }
            <MessageInput
              onSendMessage={handleSendMessage}
              onAttachmentClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
              onEmojiClick={() => setShowEmojiPicker(!showEmojiPicker)} />

          </div>
        </div>
      </div>
      {showContextMenu &&
      <MessageContextMenu
        message={showContextMenu?.message}
        position={showContextMenu?.position}
        onReply={handleReply}
        onForward={handleForward}
        onCopy={handleCopy}
        onDelete={handleDelete}
        onClose={() => setShowContextMenu(null)} />

      }
      {showImageModal &&
      <ModalManager
        isOpen={true}
        onClose={() => setShowImageModal(null)}
        title="Image Preview"
        size="large"
        showCloseButton={true}>

          <div className="flex items-center justify-center">
            <Image
            src={showImageModal?.url}
            alt={showImageModal?.alt}
            className="max-w-full max-h-[70vh] object-contain rounded-lg" />

          </div>
        </ModalManager>
      }
      {showSearchModal &&
      <ModalManager
        isOpen={true}
        onClose={() => {
          setShowSearchModal(false);
          setSearchQuery('');
        }}
        title="Search Messages"
        size="default">

          <div className="space-y-4">
            <div className="relative">
              <input
              type="search"
              placeholder="Search in conversation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full px-4 py-3 pl-10 bg-muted text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              autoFocus />

              <Icon
              name="Search"
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />

            </div>

            {searchQuery &&
          <div className="space-y-2 max-h-96 overflow-y-auto chat-container">
                {filteredMessages?.length > 0 ?
            filteredMessages?.map((message) =>
            <div
              key={message?.id}
              className="p-3 bg-card rounded-lg hover:bg-muted transition-smooth cursor-pointer"
              onClick={() => {
                setShowSearchModal(false);
                setSearchQuery('');
              }}>

                      <div className="flex items-start gap-3">
                        <Image
                  src={message?.senderId === 'me' ? '/assets/images/avatar-placeholder.png' : message?.senderAvatar}
                  alt={message?.senderId === 'me' ? 'Your avatar' : message?.senderAvatarAlt}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0" />

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-card-foreground mb-1">
                            {message?.senderId === 'me' ? 'You' : message?.senderName}
                          </p>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {message?.content}
                          </p>
                          <p className="text-xs text-muted-foreground caption mt-1">
                            {new Date(message.timestamp)?.toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit'
                    })}
                          </p>
                        </div>
                      </div>
                    </div>
            ) :

            <div className="text-center py-8">
                    <Icon name="SearchX" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No messages found</p>
                  </div>
            }
              </div>
          }
          </div>
        </ModalManager>
      }
    </div>);

};

export default MainChatInterface;