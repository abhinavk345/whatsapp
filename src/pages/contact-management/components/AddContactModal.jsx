import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Image from '../../../components/AppImage';


const AddContactModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    countryCode: '+1',
    phoneNumber: '',
    name: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [searchResult, setSearchResult] = useState(null);

  const countryCodeOptions = [
  { value: '+1', label: '+1 (US/Canada)' },
  { value: '+44', label: '+44 (UK)' },
  { value: '+91', label: '+91 (India)' },
  { value: '+86', label: '+86 (China)' },
  { value: '+81', label: '+81 (Japan)' },
  { value: '+49', label: '+49 (Germany)' },
  { value: '+33', label: '+33 (France)' },
  { value: '+61', label: '+61 (Australia)' },
  { value: '+55', label: '+55 (Brazil)' },
  { value: '+27', label: '+27 (South Africa)' }];


  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors?.[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCountryCodeChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      countryCode: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.phoneNumber) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/?.test(formData?.phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit phone number';
    }

    if (!formData?.name?.trim()) {
      newErrors.name = 'Contact name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSearch = async () => {
    if (!formData?.phoneNumber) {
      setErrors({ phoneNumber: 'Please enter a phone number to search' });
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const mockResult = {
      found: true,
      name: 'Alex Thompson',
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_13b6f8537-1763295903462.png",
      avatarAlt: 'Professional headshot of young man with brown hair wearing casual blue shirt',
      status: 'Available on WhatsApp Clone'
    };

    setSearchResult(mockResult);
    if (mockResult?.found) {
      setFormData((prev) => ({
        ...prev,
        name: mockResult?.name
      }));
    }
    setIsLoading(false);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    onAdd({
      ...formData,
      fullNumber: `${formData?.countryCode}${formData?.phoneNumber}`
    });
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Icon name="UserPlus" size={32} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-2">
          Add New Contact
        </h2>
        <p className="text-sm md:text-base text-muted-foreground">
          Search by phone number to add contacts
        </p>
      </div>
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="w-32">
            <Select
              label="Code"
              options={countryCodeOptions}
              value={formData?.countryCode}
              onChange={handleCountryCodeChange}
              searchable />

          </div>
          <div className="flex-1">
            <Input
              label="Phone Number"
              type="tel"
              name="phoneNumber"
              placeholder="1234567890"
              value={formData?.phoneNumber}
              onChange={handleInputChange}
              error={errors?.phoneNumber}
              required
              maxLength={10} />

          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleSearch}
          loading={isLoading && !searchResult}
          iconName="Search"
          iconPosition="left"
          fullWidth>

          Search Contact
        </Button>

        {searchResult &&
        <div className="bg-muted rounded-lg p-4">
            {searchResult?.found ?
          <div className="flex items-center gap-3">
                <Image
              src={searchResult?.avatar}
              alt={searchResult?.avatarAlt}
              className="w-12 h-12 rounded-full object-cover" />

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground">{searchResult?.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Icon name="CheckCircle" size={14} className="text-success" />
                    <span>{searchResult?.status}</span>
                  </p>
                </div>
              </div> :

          <div className="text-center py-2">
                <Icon name="UserX" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">User not found on WhatsApp Clone</p>
              </div>
          }
          </div>
        }

        <Input
          label="Contact Name"
          type="text"
          name="name"
          placeholder="Enter contact name"
          value={formData?.name}
          onChange={handleInputChange}
          error={errors?.name}
          description="This name will be saved in your contacts"
          required />

      </div>
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          fullWidth>

          Cancel
        </Button>
        <Button
          type="submit"
          loading={isLoading && searchResult}
          iconName="UserPlus"
          iconPosition="right"
          fullWidth>

          Add Contact
        </Button>
      </div>
    </form>);

};

export default AddContactModal;