import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ProfileSection = ({ userData, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userData?.name,
    status: userData?.status
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSave = () => {
    const newErrors = {};
    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: userData?.name,
      status: userData?.status
    });
    setErrors({});
    setIsEditing(false);
  };

  const handleAvatarChange = () => {
    console.log('Avatar change triggered');
  };

  return (
    <div className="bg-card rounded-xl shadow-sm p-4 md:p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 md:gap-6 lg:gap-8">
        <div className="relative flex-shrink-0 mx-auto lg:mx-0">
          <Image
            src={userData?.avatar}
            alt={userData?.avatarAlt}
            className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full object-cover"
          />
          <button
            onClick={handleAvatarChange}
            className="absolute bottom-0 right-0 w-10 h-10 md:w-12 md:h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-md hover:bg-primary/90 transition-smooth touch-target"
            aria-label="Change profile picture"
          >
            <Icon name="Camera" size={20} />
          </button>
          {userData?.verified && (
            <div className="absolute top-0 right-0 w-8 h-8 md:w-10 md:h-10 bg-success rounded-full flex items-center justify-center border-4 border-card">
              <Icon name="Check" size={16} color="var(--color-success-foreground)" />
            </div>
          )}
        </div>

        <div className="flex-1 w-full space-y-4 md:space-y-6">
          {isEditing ? (
            <>
              <Input
                label="Display Name"
                type="text"
                name="name"
                value={formData?.name}
                onChange={handleInputChange}
                error={errors?.name}
                placeholder="Enter your name"
                required
              />
              <Input
                label="Status Message"
                type="text"
                name="status"
                value={formData?.status}
                onChange={handleInputChange}
                placeholder="What's on your mind?"
                description="Max 139 characters"
                maxLength={139}
              />
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="default"
                  onClick={handleSave}
                  iconName="Check"
                  iconPosition="left"
                  className="w-full sm:w-auto"
                >
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  iconName="X"
                  iconPosition="left"
                  className="w-full sm:w-auto"
                >
                  Cancel
                </Button>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-card-foreground">
                    {userData?.name}
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    iconName="Edit2"
                    iconPosition="left"
                  >
                    Edit
                  </Button>
                </div>
                <p className="text-sm md:text-base text-muted-foreground mb-2">
                  {userData?.status}
                </p>
                <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                  <Icon name="Phone" size={16} />
                  <span className="data-text">{userData?.phoneNumber}</span>
                  {userData?.verified && (
                    <span className="flex items-center gap-1 text-success caption">
                      <Icon name="ShieldCheck" size={14} />
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;