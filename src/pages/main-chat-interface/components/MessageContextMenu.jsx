import React from 'react';
import Icon from '../../../components/AppIcon';

const MessageContextMenu = ({ 
  message, 
  position, 
  onReply,
  onForward,
  onCopy,
  onDelete,
  onClose 
}) => {
  const menuOptions = [
    {
      id: 'reply',
      label: 'Reply',
      icon: 'Reply',
      action: onReply,
      show: true
    },
    {
      id: 'forward',
      label: 'Forward',
      icon: 'CornerUpRight',
      action: onForward,
      show: true
    },
    {
      id: 'copy',
      label: 'Copy',
      icon: 'Copy',
      action: onCopy,
      show: message?.type === 'text'
    },
    {
      id: 'delete',
      label: 'Delete',
      icon: 'Trash2',
      action: onDelete,
      show: true,
      destructive: true
    }
  ];

  const handleOptionClick = (action) => {
    action(message);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-150"
        onClick={onClose}
      />
      <div
        className="fixed bg-popover rounded-lg shadow-lg border border-border overflow-hidden z-200 min-w-[180px]"
        style={{
          top: `${position?.y}px`,
          left: `${position?.x}px`,
          transform: 'translate(-50%, -100%)',
          marginTop: '-8px'
        }}
      >
        <div className="py-2">
          {menuOptions?.filter(opt => opt?.show)?.map((option) => (
            <button
              key={option?.id}
              onClick={() => handleOptionClick(option?.action)}
              className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-muted transition-smooth text-left ${
                option?.destructive ? 'text-destructive' : 'text-popover-foreground'
              }`}
            >
              <Icon name={option?.icon} size={18} />
              <span className="text-sm font-medium">{option?.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default MessageContextMenu;