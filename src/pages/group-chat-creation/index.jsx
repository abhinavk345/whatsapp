import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ContactSelectionList from './components/ContactSelectionList';
import SelectedParticipants from './components/SelectedParticipants';
import GroupSettingsForm from './components/GroupSettingsForm';
import AdminSelection from './components/AdminSelection';
import GroupPreview from './components/GroupPreview';
import ProgressIndicator from './components/ProgressIndicator';

const GroupChatCreation = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [formData, setFormData] = useState({
    groupName: '',
    description: '',
    privacy: 'private',
    avatar: null,
    defaultAvatar: null
  });
  const [errors, setErrors] = useState({});
  const [isCreating, setIsCreating] = useState(false);

  const steps = [
  { label: 'Select Members', icon: 'Users' },
  { label: 'Group Settings', icon: 'Settings' },
  { label: 'Assign Admins', icon: 'Shield' },
  { label: 'Review & Create', icon: 'Check' }];


  const mockContacts = [
  {
    id: 1,
    name: 'Sarah Johnson',
    phone: '+1 234 567 8901',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1fb6cf439-1763299224286.png",
    avatarAlt: 'Professional woman with brown hair in white blouse smiling at camera',
    online: true
  },
  {
    id: 2,
    name: 'Mike Chen',
    phone: '+1 234 567 8902',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a83975b5-1763293456177.png",
    avatarAlt: 'Asian man with black hair wearing blue shirt in office setting',
    online: false
  },
  {
    id: 3,
    name: 'Emma Wilson',
    phone: '+1 234 567 8903',
    avatar: "https://images.unsplash.com/photo-1598684384084-1dad7d5fad58",
    avatarAlt: 'Young woman with blonde hair in casual attire outdoors',
    online: true
  },
  {
    id: 4,
    name: 'David Martinez',
    phone: '+1 234 567 8904',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_10c52f5b5-1763296462149.png",
    avatarAlt: 'Hispanic man with beard wearing black shirt against gray background',
    online: true
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    phone: '+1 234 567 8905',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1076a9ac3-1763295560026.png",
    avatarAlt: 'Professional woman with red hair in business attire',
    online: false
  },
  {
    id: 6,
    name: 'James Taylor',
    phone: '+1 234 567 8906',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1887dc1cb-1763293783349.png",
    avatarAlt: 'Man with short brown hair wearing casual shirt smiling',
    online: true
  },
  {
    id: 7,
    name: 'Maria Garcia',
    phone: '+1 234 567 8907',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f225624a-1763293838525.png",
    avatarAlt: 'Woman with dark hair in professional attire with warm smile',
    online: false
  },
  {
    id: 8,
    name: 'Robert Kim',
    phone: '+1 234 567 8908',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a94acfd5-1763299528067.png",
    avatarAlt: 'Asian man with glasses wearing formal suit in office',
    online: true
  }];


  const handleToggleContact = (contact) => {
    setSelectedContacts((prev) => {
      const isSelected = prev?.some((c) => c?.id === contact?.id);
      if (isSelected) {
        setAdmins((prevAdmins) => prevAdmins?.filter((id) => id !== contact?.id));
        return prev?.filter((c) => c?.id !== contact?.id);
      } else {
        return [...prev, contact];
      }
    });
  };

  const handleRemoveParticipant = (contactId) => {
    setSelectedContacts((prev) => prev?.filter((c) => c?.id !== contactId));
    setAdmins((prev) => prev?.filter((id) => id !== contactId));
  };

  const handleToggleAdmin = (contactId) => {
    setAdmins((prev) => {
      if (prev?.includes(contactId)) {
        return prev?.filter((id) => id !== contactId);
      } else {
        return [...prev, contactId];
      }
    });
  };

  const handleFormChange = (e) => {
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

  const validateStep = () => {
    const newErrors = {};

    if (currentStep === 1) {
      if (selectedContacts?.length < 2) {
        newErrors.participants = 'Please select at least 2 participants';
      }
      if (selectedContacts?.length > 256) {
        newErrors.participants = 'Maximum 256 participants allowed';
      }
    }

    if (currentStep === 2) {
      if (!formData?.groupName?.trim()) {
        newErrors.groupName = 'Group name is required';
      } else if (formData?.groupName?.length < 3) {
        newErrors.groupName = 'Group name must be at least 3 characters';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;

    if (currentStep < steps?.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleEdit = (section) => {
    if (section === 'members') {
      setCurrentStep(1);
    } else if (section === 'settings') {
      setCurrentStep(2);
    } else if (section === 'admins') {
      setCurrentStep(3);
    }
  };

  const handleCreateGroup = async () => {
    setIsCreating(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsCreating(false);
    navigate('/main-chat-interface', {
      state: {
        newGroup: {
          name: formData?.groupName,
          members: selectedContacts?.length
        }
      }
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="bg-card rounded-lg border border-border overflow-hidden">
              <div className="h-[500px] md:h-[600px]">
                <ContactSelectionList
                  contacts={mockContacts}
                  selectedContacts={selectedContacts}
                  onToggleContact={handleToggleContact} />

              </div>
            </div>
            {selectedContacts?.length > 0 &&
            <div className="bg-card rounded-lg border border-border p-4 md:p-6">
                <SelectedParticipants
                participants={selectedContacts}
                onRemove={handleRemoveParticipant} />

              </div>
            }
            {errors?.participants &&
            <div className="flex items-start gap-2 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                <Icon name="AlertCircle" size={18} className="text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">{errors?.participants}</p>
              </div>
            }
            {selectedContacts?.length >= 200 &&
            <div className="flex items-start gap-2 p-4 bg-warning/10 rounded-lg border border-warning/20">
                <Icon name="AlertTriangle" size={18} className="text-warning flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">
                  You're approaching the maximum limit of 256 participants. Currently selected: {selectedContacts?.length}
                </p>
              </div>
            }
          </div>);


      case 2:
        return (
          <div className="bg-card rounded-lg border border-border p-4 md:p-6">
            <GroupSettingsForm
              formData={formData}
              onChange={handleFormChange}
              errors={errors} />

          </div>);


      case 3:
        return (
          <div className="bg-card rounded-lg border border-border p-4 md:p-6">
            <div className="mb-6">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                Assign Group Admins
              </h3>
              <p className="text-sm text-muted-foreground">
                Select members who will have admin privileges in this group
              </p>
            </div>
            <AdminSelection
              participants={selectedContacts}
              admins={admins}
              onToggleAdmin={handleToggleAdmin} />

          </div>);


      case 4:
        return (
          <div className="bg-card rounded-lg border border-border p-4 md:p-6">
            <GroupPreview
              formData={formData}
              participants={selectedContacts}
              admins={admins}
              onEdit={handleEdit} />

          </div>);


      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="mb-6 md:mb-8">
            <button
              onClick={() => navigate('/main-chat-interface')}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth mb-4 touch-target">

              <Icon name="ArrowLeft" size={20} />
              <span className="font-medium">Back to Chats</span>
            </button>

            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-heading font-semibold text-foreground mb-2">
                  Create New Group
                </h1>
                <p className="text-muted-foreground">
                  Set up a group chat with multiple participants
                </p>
              </div>
            </div>

            <ProgressIndicator
              currentStep={currentStep}
              totalSteps={steps?.length}
              steps={steps} />

          </div>

          {renderStepContent()}

          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3">
            {currentStep > 1 &&
            <Button
              variant="outline"
              onClick={handleBack}
              iconName="ArrowLeft"
              iconPosition="left"
              className="sm:w-auto">

                Back
              </Button>
            }

            {currentStep < steps?.length ?
            <Button
              onClick={handleNext}
              iconName="ArrowRight"
              iconPosition="right"
              fullWidth={currentStep === 1}
              className="sm:ml-auto">

                Continue
              </Button> :

            <Button
              onClick={handleCreateGroup}
              loading={isCreating}
              iconName="Check"
              iconPosition="right"
              fullWidth
              className="sm:ml-auto">

                Create Group
              </Button>
            }
          </div>
        </div>
      </main>
    </div>);

};

export default GroupChatCreation;