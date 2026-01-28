import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ChatSettings = ({ chatData, onUpdateChat }) => {
  const [settings, setSettings] = useState(chatData);

  const handleToggle = (field) => {
    const updatedSettings = {
      ...settings,
      [field]: !settings?.[field]
    };
    setSettings(updatedSettings);
    onUpdateChat(updatedSettings);
  };

  const handleBackup = () => {
    console.log('Starting backup...');
  };

  const storageData = [
    {
      type: 'Photos',
      icon: 'Image',
      size: '2.4 GB',
      percentage: 45,
      color: 'bg-primary'
    },
    {
      type: 'Videos',
      icon: 'Video',
      size: '1.8 GB',
      percentage: 35,
      color: 'bg-secondary'
    },
    {
      type: 'Documents',
      icon: 'FileText',
      size: '850 MB',
      percentage: 15,
      color: 'bg-accent'
    },
    {
      type: 'Audio',
      icon: 'Music',
      size: '320 MB',
      percentage: 5,
      color: 'bg-success'
    }
  ];

  const totalStorage = '5.37 GB';

  return (
    <div className="bg-card rounded-xl shadow-sm p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="MessageSquare" size={24} color="var(--color-accent)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-card-foreground">
            Chat Settings
          </h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Manage your chat preferences
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        <div className="border-b border-border pb-4 md:pb-6">
          <h4 className="text-base md:text-lg font-medium text-card-foreground mb-3">
            Backup & Restore
          </h4>
          <p className="text-sm md:text-base text-muted-foreground mb-4">
            Last backup: January 27, 2026 at 11:30 PM
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              onClick={handleBackup}
              iconName="Download"
              iconPosition="left"
              className="w-full sm:w-auto"
            >
              Backup Now
            </Button>
            <Button
              variant="outline"
              iconName="Upload"
              iconPosition="left"
              className="w-full sm:w-auto"
            >
              Restore
            </Button>
          </div>
        </div>

        <div className="border-b border-border pb-4 md:pb-6">
          <h4 className="text-base md:text-lg font-medium text-card-foreground mb-4">
            Auto-Download Media
          </h4>
          <div className="space-y-3">
            <Checkbox
              label="Photos"
              description="Automatically download photos"
              checked={settings?.autoDownloadPhotos}
              onChange={() => handleToggle('autoDownloadPhotos')}
            />
            <Checkbox
              label="Videos"
              description="Automatically download videos"
              checked={settings?.autoDownloadVideos}
              onChange={() => handleToggle('autoDownloadVideos')}
            />
            <Checkbox
              label="Documents"
              description="Automatically download documents"
              checked={settings?.autoDownloadDocuments}
              onChange={() => handleToggle('autoDownloadDocuments')}
            />
          </div>
        </div>

        <div>
          <h4 className="text-base md:text-lg font-medium text-card-foreground mb-3">
            Storage Usage
          </h4>
          <div className="p-4 md:p-6 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm md:text-base text-muted-foreground">Total Storage Used</span>
              <span className="text-lg md:text-xl font-semibold text-card-foreground data-text">
                {totalStorage}
              </span>
            </div>
            <div className="space-y-4">
              {storageData?.map((item) => (
                <div key={item?.type}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon name={item?.icon} size={18} />
                      <span className="text-sm md:text-base text-card-foreground">{item?.type}</span>
                    </div>
                    <span className="text-sm md:text-base text-muted-foreground data-text">
                      {item?.size}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item?.color} transition-smooth`}
                      style={{ width: `${item?.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              onClick={() => console.log('Manage storage')}
              iconName="HardDrive"
              iconPosition="left"
              fullWidth
              className="mt-4"
            >
              Manage Storage
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatSettings;