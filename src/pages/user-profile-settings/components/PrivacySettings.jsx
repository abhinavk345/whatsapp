import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const PrivacySettings = ({ privacyData, onUpdatePrivacy }) => {
  const [settings, setSettings] = useState(privacyData);

  const visibilityOptions = [
    { value: 'everyone', label: 'Everyone' },
    { value: 'contacts', label: 'My Contacts' },
    { value: 'nobody', label: 'Nobody' }
  ];

  const handleChange = (field, value) => {
    const updatedSettings = {
      ...settings,
      [field]: value
    };
    setSettings(updatedSettings);
    onUpdatePrivacy(updatedSettings);
  };

  const privacyItems = [
    {
      id: 'lastSeen',
      icon: 'Clock',
      title: 'Last Seen',
      description: 'Control who can see when you were last online',
      field: 'lastSeen'
    },
    {
      id: 'profilePhoto',
      icon: 'Image',
      title: 'Profile Photo',
      description: 'Choose who can view your profile picture',
      field: 'profilePhoto'
    },
    {
      id: 'status',
      icon: 'MessageCircle',
      title: 'Status',
      description: 'Control who can see your status updates',
      field: 'status'
    },
    {
      id: 'readReceipts',
      icon: 'CheckCheck',
      title: 'Read Receipts',
      description: 'Show when you have read messages',
      field: 'readReceipts'
    }
  ];

  return (
    <div className="bg-card rounded-xl shadow-sm p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Lock" size={24} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-card-foreground">
            Privacy Settings
          </h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Control your privacy and security
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        {privacyItems?.map((item) => (
          <div key={item?.id} className="border-b border-border pb-4 md:pb-6 last:border-0 last:pb-0">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={item?.icon} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-base md:text-lg font-medium text-card-foreground mb-1">
                  {item?.title}
                </h4>
                <p className="text-sm md:text-base text-muted-foreground">
                  {item?.description}
                </p>
              </div>
            </div>
            <div className="ml-0 md:ml-13">
              <Select
                options={visibilityOptions}
                value={settings?.[item?.field]}
                onChange={(value) => handleChange(item?.field, value)}
                placeholder="Select visibility"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrivacySettings;