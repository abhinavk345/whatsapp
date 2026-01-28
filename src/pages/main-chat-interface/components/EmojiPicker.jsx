import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const EmojiPicker = ({ onEmojiSelect, onClose }) => {
  const [activeCategory, setActiveCategory] = useState('smileys');

  const emojiCategories = {
    smileys: {
      name: 'Smileys & People',
      icon: 'Smile',
      emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '🥲', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔']
    },
    gestures: {
      name: 'Gestures',
      icon: 'Hand',
      emojis: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏']
    },
    animals: {
      name: 'Animals & Nature',
      icon: 'Leaf',
      emojis: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌']
    },
    food: {
      name: 'Food & Drink',
      icon: 'Coffee',
      emojis: ['🍎', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🫑', '🌽', '🥕', '🫒', '🧄', '🧅', '🥔', '🍠', '🥐']
    },
    activities: {
      name: 'Activities',
      icon: 'Gamepad2',
      emojis: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🪀', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🥅', '⛳', '🪁', '🏹', '🎣', '🤿', '🥊', '🥋', '🎽', '🛹', '🛼', '🛷', '⛸️']
    },
    objects: {
      name: 'Objects',
      icon: 'Lightbulb',
      emojis: ['⌚', '📱', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '🖲️', '🕹️', '🗜️', '💾', '💿', '📀', '📼', '📷', '📸', '📹', '🎥', '📽️', '🎞️', '📞', '☎️', '📟', '📠', '📺', '📻', '🎙️', '🎚️', '🎛️', '🧭', '⏱️']
    },
    symbols: {
      name: 'Symbols',
      icon: 'Heart',
      emojis: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉️', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '🛐', '⛎']
    },
    flags: {
      name: 'Flags',
      icon: 'Flag',
      emojis: ['🏁', '🚩', '🎌', '🏴', '🏳️', '🏳️‍🌈', '🏳️‍⚧️', '🏴‍☠️', '🇺🇸', '🇬🇧', '🇨🇦', '🇦🇺', '🇮🇳', '🇨🇳', '🇯🇵', '🇰🇷', '🇧🇷', '🇲🇽', '🇪🇸', '🇫🇷', '🇩🇪', '🇮🇹', '🇷🇺', '🇿🇦', '🇸🇦', '🇦🇪', '🇪🇬', '🇳🇬', '🇰🇪', '🇪🇹']
    }
  };

  const handleEmojiClick = (emoji) => {
    onEmojiSelect(emoji);
  };

  return (
    <div className="absolute bottom-full left-0 right-0 mb-2 bg-popover rounded-xl shadow-lg border border-border overflow-hidden z-50">
      <div className="flex items-center gap-2 p-3 border-b border-border overflow-x-auto scrollbar-hide">
        {Object.entries(emojiCategories)?.map(([key, category]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`p-2 rounded-md transition-smooth flex-shrink-0 touch-target ${
              activeCategory === key
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted'
            }`}
            aria-label={category?.name}
          >
            <Icon name={category?.icon} size={18} />
          </button>
        ))}
      </div>
      <div className="p-3 h-64 overflow-y-auto chat-container">
        <div className="grid grid-cols-8 md:grid-cols-10 gap-1">
          {emojiCategories?.[activeCategory]?.emojis?.map((emoji, index) => (
            <button
              key={index}
              onClick={() => handleEmojiClick(emoji)}
              className="text-2xl md:text-3xl p-2 rounded-md hover:bg-muted transition-smooth touch-target"
              aria-label={`Emoji ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
      <div className="p-3 border-t border-border flex items-center justify-between">
        <span className="text-sm text-muted-foreground caption">
          {emojiCategories?.[activeCategory]?.name}
        </span>
        <button
          onClick={onClose}
          className="text-sm text-primary hover:underline"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default EmojiPicker;