import React from 'react';
import Icon from '../../../components/AppIcon';

const AttachmentMenu = ({ onSelect, onClose }) => {
  const attachmentOptions = [
    {
      id: 'image',
      label: 'Photos & Videos',
      icon: 'Image',
      color: 'var(--color-primary)',
      accept: 'image/*,video/*'
    },
    {
      id: 'document',
      label: 'Document',
      icon: 'FileText',
      color: 'var(--color-secondary)',
      accept: '.pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx'
    },
    {
      id: 'audio',
      label: 'Audio',
      icon: 'Music',
      color: 'var(--color-accent)',
      accept: 'audio/*'
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: 'User',
      color: 'var(--color-success)',
      accept: null
    }
  ];

  const handleFileSelect = (option) => {
    if (option?.accept) {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = option?.accept;
      input.multiple = option?.id === 'image';
      input.onchange = (e) => {
        const files = Array.from(e?.target?.files);
        onSelect(option?.id, files);
      };
      input?.click();
    } else {
      onSelect(option?.id, null);
    }
    onClose();
  };

  return (
    <div className="absolute bottom-full left-0 mb-2 bg-popover rounded-xl shadow-lg border border-border overflow-hidden z-50 min-w-[240px] md:min-w-[280px]">
      <div className="p-2">
        {attachmentOptions?.map((option) => (
          <button
            key={option?.id}
            onClick={() => handleFileSelect(option)}
            className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-smooth touch-target"
          >
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${option?.color}15` }}
            >
              <Icon name={option?.icon} size={20} color={option?.color} />
            </div>
            <span className="text-sm md:text-base font-medium text-popover-foreground">
              {option?.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AttachmentMenu;