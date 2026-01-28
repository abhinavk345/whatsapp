import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ContactCard = ({ 
  contact, 
  onMessage, 
  onBlock, 
  onSelect, 
  isSelected = false,
  showCheckbox = false 
}) => {
  const handleCardClick = () => {
    if (showCheckbox && onSelect) {
      onSelect(contact?.id);
    }
  };

  return (
    <div 
      className={`bg-card rounded-lg p-4 transition-smooth hover:shadow-md border ${
        isSelected ? 'border-primary' : 'border-border'
      } ${showCheckbox ? 'cursor-pointer' : ''}`}
      onClick={handleCardClick}
    >
      <div className="flex items-start gap-3 md:gap-4">
        {showCheckbox && (
          <div className="flex-shrink-0 pt-1">
            <div className={`w-5 h-5 rounded border-2 transition-smooth flex items-center justify-center ${
              isSelected ? 'bg-primary border-primary' : 'border-muted-foreground'
            }`}>
              {isSelected && <Icon name="Check" size={14} color="var(--color-primary-foreground)" />}
            </div>
          </div>
        )}

        <div className="relative flex-shrink-0">
          <Image
            src={contact?.avatar}
            alt={contact?.avatarAlt}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
          />
          {contact?.online && (
            <span className="status-indicator absolute bottom-0 right-0 bg-success border-2 border-card"></span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-medium text-card-foreground truncate text-sm md:text-base">
              {contact?.name}
            </h3>
            {contact?.mutualGroups > 0 && (
              <span className="flex-shrink-0 caption text-muted-foreground flex items-center gap-1">
                <Icon name="Users" size={14} />
                <span>{contact?.mutualGroups}</span>
              </span>
            )}
          </div>

          <p className="text-sm text-muted-foreground data-text mb-2">
            {contact?.phoneNumber}
          </p>

          <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
            {contact?.online ? (
              <span className="flex items-center gap-1">
                <Icon name="Circle" size={8} className="text-success fill-success" />
                <span>Online</span>
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Icon name="Clock" size={14} />
                <span>{contact?.lastSeen}</span>
              </span>
            )}
          </div>
        </div>

        {!showCheckbox && (
          <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              iconName="MessageCircle"
              onClick={(e) => {
                e?.stopPropagation();
                onMessage(contact?.id);
              }}
              className="touch-target"
            >
              <span className="hidden sm:inline">Message</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              iconName="MoreVertical"
              onClick={(e) => {
                e?.stopPropagation();
                onBlock(contact?.id);
              }}
              className="touch-target"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactCard;