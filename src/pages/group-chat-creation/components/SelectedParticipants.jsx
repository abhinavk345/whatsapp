import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SelectedParticipants = ({ participants, onRemove, maxVisible = 5 }) => {
  const visibleParticipants = participants?.slice(0, maxVisible);
  const remainingCount = participants?.length - maxVisible;

  if (participants?.length === 0) {
    return (
      <div className="p-4 md:p-6 bg-muted/50 rounded-lg text-center">
        <Icon name="Users" size={32} className="text-muted-foreground mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">
          No participants selected yet
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">
          Selected Participants ({participants?.length})
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {visibleParticipants?.map((participant) => (
          <div
            key={participant?.id}
            className="inline-flex items-center gap-2 bg-primary/10 rounded-full pl-1 pr-3 py-1 transition-smooth hover:bg-primary/20"
          >
            <Image
              src={participant?.avatar}
              alt={participant?.avatarAlt}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-foreground">
              {participant?.name}
            </span>
            <button
              onClick={() => onRemove(participant?.id)}
              className="p-0.5 rounded-full hover:bg-destructive/20 transition-smooth"
              aria-label={`Remove ${participant?.name}`}
            >
              <Icon name="X" size={14} color="var(--color-destructive)" />
            </button>
          </div>
        ))}

        {remainingCount > 0 && (
          <div className="inline-flex items-center gap-2 bg-muted rounded-full px-3 py-1">
            <span className="text-sm font-medium text-muted-foreground">
              +{remainingCount} more
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectedParticipants;