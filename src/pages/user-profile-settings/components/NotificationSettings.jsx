import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const NotificationSettings = ({ notificationData, onUpdateNotifications }) => {
  const [settings, setSettings] = useState(notificationData);

  const soundOptions = [
    { value: 'default', label: 'Default' },
    { value: 'chime', label: 'Chime' },
    { value: 'bell', label: 'Bell' },
    { value: 'none', label: 'None' }
  ];

  const handleToggle = (field) => {
    const updatedSettings = {
      ...settings,
      [field]: !settings?.[field]
    };
    setSettings(updatedSettings);
    onUpdateNotifications(updatedSettings);
  };

  const handleSoundChange = (value) => {
    const updatedSettings = {
      ...settings,
      sound: value
    };
    setSettings(updatedSettings);
    onUpdateNotifications(updatedSettings);
  };

  const handlePreview = () => {
    console.log('Playing notification sound preview');
  };

  return (
    <div className="bg-card rounded-xl shadow-sm p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="Bell" size={24} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-card-foreground">
            Notifications
          </h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Manage your notification preferences
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        <Checkbox
          label="Message Notifications"
          description="Receive alerts for new messages"
          checked={settings?.messageNotifications}
          onChange={() => handleToggle('messageNotifications')}
        />

        <Checkbox
          label="Group Notifications"
          description="Get notified about group messages"
          checked={settings?.groupNotifications}
          onChange={() => handleToggle('groupNotifications')}
        />

        <Checkbox
          label="Show Message Preview"
          description="Display message content in notifications"
          checked={settings?.showPreview}
          onChange={() => handleToggle('showPreview')}
        />

        <div className="border-t border-border pt-4 md:pt-6">
          <div className="mb-3">
            <label className="text-base md:text-lg font-medium text-card-foreground mb-2 block">
              Notification Sound
            </label>
            <p className="text-sm md:text-base text-muted-foreground mb-3">
              Choose your notification sound
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Select
                options={soundOptions}
                value={settings?.sound}
                onChange={handleSoundChange}
                placeholder="Select sound"
              />
            </div>
            <button
              onClick={handlePreview}
              className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-smooth flex items-center justify-center gap-2 touch-target"
            >
              <Icon name="Volume2" size={18} />
              <span className="text-sm md:text-base font-medium">Preview</span>
            </button>
          </div>
        </div>

        <Checkbox
          label="Vibrate"
          description="Enable vibration for notifications"
          checked={settings?.vibrate}
          onChange={() => handleToggle('vibrate')}
        />
      </div>
    </div>
  );
};

export default NotificationSettings;