import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const GroupSettingsForm = ({ formData, onChange, errors }) => {
  const [avatarPreview, setAvatarPreview] = useState(null);

  const privacyOptions = [
    {
      value: 'public',
      label: 'Public Group',
      description: 'Anyone can discover and join this group'
    },
    {
      value: 'private',
      label: 'Private Group',
      description: 'Only invited members can join'
    }
  ];

  const defaultAvatars = [
    { id: 1, icon: 'Users', color: 'var(--color-primary)' },
    { id: 2, icon: 'MessageCircle', color: 'var(--color-secondary)' },
    { id: 3, icon: 'Hash', color: 'var(--color-accent)' },
    { id: 4, icon: 'Briefcase', color: 'var(--color-success)' },
    { id: 5, icon: 'Zap', color: 'var(--color-warning)' }
  ];

  const handleAvatarUpload = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader?.result);
        onChange({ target: { name: 'avatar', value: reader?.result } });
      };
      reader?.readAsDataURL(file);
    }
  };

  const handleDefaultAvatarSelect = (icon, color) => {
    setAvatarPreview(null);
    onChange({ target: { name: 'defaultAvatar', value: { icon, color } } });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Group Avatar
        </label>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="relative">
            {avatarPreview ? (
              <Image
                src={avatarPreview}
                alt="Group avatar preview showing uploaded image"
                className="w-20 h-20 rounded-full object-cover"
              />
            ) : formData?.defaultAvatar ? (
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${formData?.defaultAvatar?.color}20` }}
              >
                <Icon
                  name={formData?.defaultAvatar?.icon}
                  size={32}
                  color={formData?.defaultAvatar?.color}
                />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                <Icon name="Image" size={32} className="text-muted-foreground" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
              id="avatar-upload"
            />
          </div>

          <div className="flex-1 space-y-3">
            <label
              htmlFor="avatar-upload"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-smooth cursor-pointer touch-target"
            >
              <Icon name="Upload" size={18} />
              <span className="font-medium">Upload Photo</span>
            </label>

            <div className="flex flex-wrap gap-2">
              {defaultAvatars?.map((avatar) => (
                <button
                  key={avatar?.id}
                  type="button"
                  onClick={() => handleDefaultAvatarSelect(avatar?.icon, avatar?.color)}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-smooth hover:scale-110 touch-target"
                  style={{ backgroundColor: `${avatar?.color}20` }}
                  aria-label={`Select ${avatar?.icon} icon`}
                >
                  <Icon name={avatar?.icon} size={20} color={avatar?.color} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Input
        label="Group Name"
        type="text"
        name="groupName"
        placeholder="Enter group name"
        value={formData?.groupName}
        onChange={onChange}
        error={errors?.groupName}
        required
        maxLength={50}
      />
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="What's this group about?"
          value={formData?.description}
          onChange={onChange}
          rows={4}
          maxLength={200}
          className="w-full px-4 py-3 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-smooth resize-none"
        />
        <p className="text-xs text-muted-foreground mt-1 caption">
          {formData?.description?.length}/200 characters
        </p>
      </div>
      <Select
        label="Privacy Settings"
        options={privacyOptions}
        value={formData?.privacy}
        onChange={(value) => onChange({ target: { name: 'privacy', value } })}
        required
      />
    </div>
  );
};

export default GroupSettingsForm;