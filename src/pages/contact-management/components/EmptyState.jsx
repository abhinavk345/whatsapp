import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ type, onAction }) => {
  const states = {
    all: {
      icon: 'Users',
      title: 'No Contacts Yet',
      description: 'Start adding contacts to begin messaging',
      actionLabel: 'Add Your First Contact',
      actionIcon: 'UserPlus'
    },
    blocked: {
      icon: 'ShieldCheck',
      title: 'No Blocked Contacts',
      description: 'You haven\'t blocked any contacts',
      actionLabel: null
    },
    pending: {
      icon: 'Clock',
      title: 'No Pending Requests',
      description: 'You don\'t have any pending contact requests',
      actionLabel: null
    },
    search: {
      icon: 'SearchX',
      title: 'No Results Found',
      description: 'Try searching with a different name or number',
      actionLabel: null
    }
  };

  const state = states?.[type] || states?.all;

  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 px-4 text-center">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-muted rounded-full flex items-center justify-center mb-4 md:mb-6">
        <Icon name={state?.icon} size={40} className="text-muted-foreground" />
      </div>
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-2">
        {state?.title}
      </h3>
      <p className="text-sm md:text-base text-muted-foreground mb-6 max-w-md">
        {state?.description}
      </p>
      {state?.actionLabel && onAction && (
        <Button
          variant="default"
          iconName={state?.actionIcon}
          iconPosition="left"
          onClick={onAction}
        >
          {state?.actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;