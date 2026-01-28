import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const AppearanceSettings = ({ appearanceData, onUpdateAppearance }) => {
  const [settings, setSettings] = useState(appearanceData);

  const handleThemeToggle = () => {
    const newTheme = settings?.darkMode ? 'light' : 'dark';
    const updatedSettings = {
      ...settings,
      darkMode: !settings?.darkMode
    };
    setSettings(updatedSettings);
    onUpdateAppearance(updatedSettings);
    document.documentElement?.classList?.toggle('dark');
  };

  const accentColors = [
    { name: 'Teal', value: '#0F766E', class: 'bg-[#0F766E]' },
    { name: 'Blue', value: '#2563EB', class: 'bg-[#2563EB]' },
    { name: 'Purple', value: '#7C3AED', class: 'bg-[#7C3AED]' },
    { name: 'Pink', value: '#DB2777', class: 'bg-[#DB2777]' },
    { name: 'Orange', value: '#F97316', class: 'bg-[#F97316]' },
    { name: 'Green', value: '#059669', class: 'bg-[#059669]' }
  ];

  const handleAccentChange = (color) => {
    const updatedSettings = {
      ...settings,
      accentColor: color
    };
    setSettings(updatedSettings);
    onUpdateAppearance(updatedSettings);
  };

  return (
    <div className="bg-card rounded-xl shadow-sm p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Palette" size={24} color="var(--color-primary)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-card-foreground">
            Appearance
          </h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Customize your visual experience
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        <div className="border-b border-border pb-4 md:pb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="text-base md:text-lg font-medium text-card-foreground mb-1">
                Dark Mode
              </h4>
              <p className="text-sm md:text-base text-muted-foreground">
                Switch between light and dark themes
              </p>
            </div>
            <button
              onClick={handleThemeToggle}
              className={`relative w-14 h-8 md:w-16 md:h-9 rounded-full transition-smooth touch-target ${
                settings?.darkMode ? 'bg-primary' : 'bg-muted'
              }`}
              aria-label="Toggle dark mode"
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 md:w-7 md:h-7 bg-white rounded-full transition-smooth flex items-center justify-center ${
                  settings?.darkMode ? 'translate-x-6 md:translate-x-7' : 'translate-x-0'
                }`}
              >
                <Icon
                  name={settings?.darkMode ? 'Moon' : 'Sun'}
                  size={16}
                  color={settings?.darkMode ? 'var(--color-primary)' : 'var(--color-muted-foreground)'}
                />
              </span>
            </button>
          </div>
          <Checkbox
            label="Use System Preference"
            description="Automatically switch based on your device settings"
            checked={settings?.useSystemTheme}
            onChange={() => {
              const updatedSettings = {
                ...settings,
                useSystemTheme: !settings?.useSystemTheme
              };
              setSettings(updatedSettings);
              onUpdateAppearance(updatedSettings);
            }}
          />
        </div>

        <div>
          <h4 className="text-base md:text-lg font-medium text-card-foreground mb-3">
            Accent Color
          </h4>
          <p className="text-sm md:text-base text-muted-foreground mb-4">
            Choose your preferred accent color
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 md:gap-4">
            {accentColors?.map((color) => (
              <button
                key={color?.value}
                onClick={() => handleAccentChange(color?.value)}
                className={`relative aspect-square rounded-lg ${color?.class} transition-smooth hover:scale-105 touch-target ${
                  settings?.accentColor === color?.value ? 'ring-4 ring-offset-2 ring-offset-card ring-current' : ''
                }`}
                aria-label={`Select ${color?.name} accent color`}
              >
                {settings?.accentColor === color?.value && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon name="Check" size={24} color="white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppearanceSettings;