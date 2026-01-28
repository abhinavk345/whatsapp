import React, { useState } from 'react';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PhoneInput = ({ value, onChange, error, disabled }) => {
  const [selectedCountry, setSelectedCountry] = useState('us');

  const countryOptions = [
    { value: 'us', label: '🇺🇸 United States (+1)' },
    { value: 'uk', label: '🇬🇧 United Kingdom (+44)' },
    { value: 'ca', label: '🇨🇦 Canada (+1)' },
    { value: 'au', label: '🇦🇺 Australia (+61)' },
    { value: 'in', label: '🇮🇳 India (+91)' },
    { value: 'de', label: '🇩🇪 Germany (+49)' },
    { value: 'fr', label: '🇫🇷 France (+33)' },
    { value: 'jp', label: '🇯🇵 Japan (+81)' },
    { value: 'br', label: '🇧🇷 Brazil (+55)' },
    { value: 'mx', label: '🇲🇽 Mexico (+52)' }
  ];

  const countryCodeMap = {
    us: '+1',
    uk: '+44',
    ca: '+1',
    au: '+61',
    in: '+91',
    de: '+49',
    fr: '+33',
    jp: '+81',
    br: '+55',
    mx: '+52'
  };

  const handleCountryChange = (newCountry) => {
    setSelectedCountry(newCountry);
  };

  const handlePhoneChange = (e) => {
    const phoneNumber = e?.target?.value?.replace(/\D/g, '');
    onChange(phoneNumber);
  };

  return (
    <div className="space-y-4">
      <Select
        label="Country"
        options={countryOptions}
        value={selectedCountry}
        onChange={handleCountryChange}
        disabled={disabled}
        searchable
      />
      <div className="relative">
        <Input
          label="Phone Number"
          type="tel"
          placeholder="234 567 8900"
          value={value}
          onChange={handlePhoneChange}
          error={error}
          disabled={disabled}
          required
          className="pl-16"
        />
        <div className="absolute left-3 top-[38px] flex items-center gap-2 text-muted-foreground data-text">
          <span className="font-medium">{countryCodeMap?.[selectedCountry]}</span>
          <div className="w-px h-5 bg-border"></div>
        </div>
      </div>
    </div>
  );
};

export default PhoneInput;