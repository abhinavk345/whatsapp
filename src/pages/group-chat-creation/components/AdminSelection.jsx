import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { Checkbox } from '../../../components/ui/Checkbox';

const AdminSelection = ({ participants, admins, onToggleAdmin }) => {
  if (participants?.length === 0) {
    return (
      <div className="p-6 bg-muted/50 rounded-lg text-center">
        <Icon name="ShieldAlert" size={32} className="text-muted-foreground mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">
          Add participants first to assign admins
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <Icon name="Info" size={18} className="text-primary flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-foreground">
            Admins can add or remove members, change group settings, and manage the group.
          </p>
        </div>
      </div>
      <div className="space-y-2">
        {participants?.map((participant) => {
          const isAdmin = admins?.includes(participant?.id);
          return (
            <div
              key={participant?.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-smooth cursor-pointer"
              onClick={() => onToggleAdmin(participant?.id)}
            >
              <Checkbox
                checked={isAdmin}
                onChange={() => onToggleAdmin(participant?.id)}
                onClick={(e) => e?.stopPropagation()}
              />
              <div className="relative flex-shrink-0">
                <Image
                  src={participant?.avatar}
                  alt={participant?.avatarAlt}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground truncate">
                  {participant?.name}
                </h4>
                <p className="text-sm text-muted-foreground truncate">
                  {participant?.phone}
                </p>
              </div>
              {isAdmin && (
                <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-md">
                  <Icon name="Shield" size={14} color="var(--color-primary)" />
                  <span className="text-xs font-medium text-primary caption">Admin</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminSelection;