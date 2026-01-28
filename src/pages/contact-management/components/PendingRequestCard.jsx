import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PendingRequestCard = ({ request, onAccept, onReject }) => {
  return (
    <div className="bg-card rounded-lg p-4 border border-border transition-smooth hover:shadow-md">
      <div className="flex items-start gap-3 md:gap-4">
        <div className="relative flex-shrink-0">
          <Image
            src={request?.avatar}
            alt={request?.avatarAlt}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-warning rounded-full flex items-center justify-center border-2 border-card">
            <Icon name="Clock" size={12} color="var(--color-warning-foreground)" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-card-foreground truncate text-sm md:text-base mb-1">
            {request?.name}
          </h3>
          <p className="text-sm text-muted-foreground data-text mb-2">
            {request?.phoneNumber}
          </p>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
            <Icon name="Calendar" size={12} />
            <span>Requested {request?.requestDate}</span>
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="default"
              size="sm"
              iconName="UserCheck"
              iconPosition="left"
              onClick={() => onAccept(request?.id)}
              className="touch-target"
            >
              Accept
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="X"
              onClick={() => onReject(request?.id)}
              className="touch-target"
            >
              Reject
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingRequestCard;