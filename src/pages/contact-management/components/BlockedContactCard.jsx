import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const BlockedContactCard = ({ contact, onUnblock }) => {
  return (
    <div className="bg-card rounded-lg p-4 border border-border transition-smooth hover:shadow-md">
      <div className="flex items-center gap-3 md:gap-4">
        <div className="relative flex-shrink-0">
          <Image
            src={contact?.avatar}
            alt={contact?.avatarAlt}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 bg-destructive rounded-full flex items-center justify-center">
              <Icon name="Ban" size={14} color="var(--color-destructive-foreground)" />
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-card-foreground truncate text-sm md:text-base">
            {contact?.name}
          </h3>
          <p className="text-sm text-muted-foreground data-text mb-1">
            {contact?.phoneNumber}
          </p>
          <p className="text-xs text-destructive flex items-center gap-1">
            <Icon name="ShieldOff" size={12} />
            <span>Blocked on {contact?.blockedDate}</span>
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          iconName="UserCheck"
          iconPosition="left"
          onClick={() => onUnblock(contact?.id)}
          className="touch-target flex-shrink-0"
        >
          <span className="hidden sm:inline">Unblock</span>
        </Button>
      </div>
    </div>
  );
};

export default BlockedContactCard;