import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const GroupPreview = ({ formData, participants, admins, onEdit }) => {
  const adminParticipants = participants?.filter(p => admins?.includes(p?.id));
  const regularMembers = participants?.filter(p => !admins?.includes(p?.id));

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="relative inline-block mb-4">
          {formData?.avatar ? (
            <Image
              src={formData?.avatar}
              alt="Group avatar preview showing uploaded image for new group"
              className="w-24 h-24 rounded-full object-cover mx-auto"
            />
          ) : formData?.defaultAvatar ? (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mx-auto"
              style={{ backgroundColor: `${formData?.defaultAvatar?.color}20` }}
            >
              <Icon
                name={formData?.defaultAvatar?.icon}
                size={40}
                color={formData?.defaultAvatar?.color}
              />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto">
              <Icon name="Users" size={40} className="text-muted-foreground" />
            </div>
          )}
        </div>

        <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">
          {formData?.groupName || 'Untitled Group'}
        </h2>

        {formData?.description && (
          <p className="text-muted-foreground max-w-md mx-auto">
            {formData?.description}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Users" size={18} color="var(--color-primary)" />
            <h3 className="font-medium text-foreground">Members</h3>
          </div>
          <p className="text-2xl font-semibold text-foreground data-text">
            {participants?.length}
          </p>
        </div>

        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Shield" size={18} color="var(--color-primary)" />
            <h3 className="font-medium text-foreground">Admins</h3>
          </div>
          <p className="text-2xl font-semibold text-foreground data-text">
            {admins?.length}
          </p>
        </div>

        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name={formData?.privacy === 'public' ? 'Globe' : 'Lock'} size={18} color="var(--color-primary)" />
            <h3 className="font-medium text-foreground">Privacy</h3>
          </div>
          <p className="text-foreground capitalize">
            {formData?.privacy || 'Private'}
          </p>
        </div>

        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Calendar" size={18} color="var(--color-primary)" />
            <h3 className="font-medium text-foreground">Created</h3>
          </div>
          <p className="text-foreground">
            {new Date()?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>
      {adminParticipants?.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-foreground">Group Admins</h3>
            <button
              onClick={() => onEdit('admins')}
              className="text-sm text-primary hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="space-y-2">
            {adminParticipants?.map((admin) => (
              <div key={admin?.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <Image
                  src={admin?.avatar}
                  alt={admin?.avatarAlt}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate">{admin?.name}</h4>
                  <p className="text-sm text-muted-foreground truncate">{admin?.phone}</p>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-md">
                  <Icon name="Shield" size={14} color="var(--color-primary)" />
                  <span className="text-xs font-medium text-primary caption">Admin</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {regularMembers?.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-foreground">Members</h3>
            <button
              onClick={() => onEdit('members')}
              className="text-sm text-primary hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {regularMembers?.slice(0, 8)?.map((member) => (
              <div key={member?.id} className="flex flex-col items-center gap-2 p-3 bg-muted/50 rounded-lg">
                <Image
                  src={member?.avatar}
                  alt={member?.avatarAlt}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <p className="text-sm font-medium text-foreground text-center truncate w-full">
                  {member?.name}
                </p>
              </div>
            ))}
            {regularMembers?.length > 8 && (
              <div className="flex flex-col items-center justify-center gap-2 p-3 bg-muted/50 rounded-lg">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg font-semibold text-primary data-text">
                    +{regularMembers?.length - 8}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">more</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupPreview;