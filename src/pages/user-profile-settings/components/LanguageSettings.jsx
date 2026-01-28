import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const LanguageSettings = ({ languageData, onUpdateLanguage }) => {
  const [settings, setSettings] = useState(languageData);

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
    { value: 'it', label: 'Italiano' },
    { value: 'pt', label: 'Português' },
    { value: 'ru', label: 'Русский' },
    { value: 'zh', label: '中文' },
    { value: 'ja', label: '日本語' },
    { value: 'ko', label: '한국어' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Europe/Paris', label: 'Paris (CET)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
    { value: 'Asia/Dubai', label: 'Dubai (GST)' },
    { value: 'Australia/Sydney', label: 'Sydney (AEDT)' }
  ];

  const dateFormatOptions = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (01/28/2026)' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (28/01/2026)' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (2026-01-28)' }
  ];

  const timeFormatOptions = [
    { value: '12h', label: '12-hour (3:30 PM)' },
    { value: '24h', label: '24-hour (15:30)' }
  ];

  const handleChange = (field, value) => {
    const updatedSettings = {
      ...settings,
      [field]: value
    };
    setSettings(updatedSettings);
    onUpdateLanguage(updatedSettings);
  };

  return (
    <div className="bg-card rounded-xl shadow-sm p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="Globe" size={24} color="var(--color-secondary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-card-foreground">
            Language & Region
          </h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Customize your localization preferences
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        <div>
          <Select
            label="Language"
            description="Choose your preferred language"
            options={languageOptions}
            value={settings?.language}
            onChange={(value) => handleChange('language', value)}
            searchable
          />
        </div>

        <div>
          <Select
            label="Timezone"
            description="Set your local timezone"
            options={timezoneOptions}
            value={settings?.timezone}
            onChange={(value) => handleChange('timezone', value)}
            searchable
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Select
            label="Date Format"
            options={dateFormatOptions}
            value={settings?.dateFormat}
            onChange={(value) => handleChange('dateFormat', value)}
          />

          <Select
            label="Time Format"
            options={timeFormatOptions}
            value={settings?.timeFormat}
            onChange={(value) => handleChange('timeFormat', value)}
          />
        </div>

        <div className="p-4 md:p-6 bg-muted rounded-lg">
          <div className="flex items-start gap-3">
            <Icon name="Info" size={20} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm md:text-base text-card-foreground mb-2">
                <strong>Preview:</strong>
              </p>
              <p className="text-sm md:text-base text-muted-foreground">
                Date: {settings?.dateFormat === 'MM/DD/YYYY' ? '01/28/2026' : settings?.dateFormat === 'DD/MM/YYYY' ? '28/01/2026' : '2026-01-28'}
              </p>
              <p className="text-sm md:text-base text-muted-foreground">
                Time: {settings?.timeFormat === '12h' ? '4:17 PM' : '16:17'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSettings;