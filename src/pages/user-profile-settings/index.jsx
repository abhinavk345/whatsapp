import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import ModalManager from '../../components/ui/ModalManager';
import ProfileSection from './components/ProfileSection';
import PrivacySettings from './components/PrivacySettings';
import NotificationSettings from './components/NotificationSettings';
import SecuritySettings from './components/SecuritySettings';
import ChatSettings from './components/ChatSettings';
import AppearanceSettings from './components/AppearanceSettings';
import LanguageSettings from './components/LanguageSettings';
import DeleteAccountModal from './components/DeleteAccountModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const UserProfileSettings = () => {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null);

  const [userData, setUserData] = useState({
    name: 'John Doe',
    status: 'Hey there! I am using WhatsApp Clone',
    phoneNumber: '+1 234 567 8900',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_119edae7e-1763296718356.png",
    avatarAlt: 'Professional headshot of man with short brown hair wearing navy blue shirt against neutral background',
    verified: true
  });

  const [privacySettings, setPrivacySettings] = useState({
    lastSeen: 'contacts',
    profilePhoto: 'everyone',
    status: 'contacts',
    readReceipts: 'everyone'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    messageNotifications: true,
    groupNotifications: true,
    showPreview: true,
    sound: 'default',
    vibrate: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false
  });

  const [chatSettings, setChatSettings] = useState({
    autoDownloadPhotos: true,
    autoDownloadVideos: false,
    autoDownloadDocuments: true
  });

  const [appearanceSettings, setAppearanceSettings] = useState({
    darkMode: false,
    useSystemTheme: false,
    accentColor: '#0F766E'
  });

  const [languageSettings, setLanguageSettings] = useState({
    language: 'en',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h'
  });

  const handleUpdateProfile = (newData) => {
    setUserData((prev) => ({ ...prev, ...newData }));
  };

  const handleUpdatePrivacy = (newSettings) => {
    setPrivacySettings(newSettings);
  };

  const handleUpdateNotifications = (newSettings) => {
    setNotificationSettings(newSettings);
  };

  const handleUpdateSecurity = (newSettings) => {
    setSecuritySettings((prev) => ({ ...prev, ...newSettings }));
  };

  const handleUpdateChat = (newSettings) => {
    setChatSettings(newSettings);
  };

  const handleUpdateAppearance = (newSettings) => {
    setAppearanceSettings(newSettings);
  };

  const handleUpdateLanguage = (newSettings) => {
    setLanguageSettings(newSettings);
  };

  const handleShowModal = (modalType) => {
    setActiveModal(modalType);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handleDeleteAccount = () => {
    console.log('Account deleted');
    handleCloseModal();
    navigate('/user-login');
  };

  const handleBack = () => {
    navigate('/main-chat-interface');
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
          <div className="mb-6 md:mb-8">
            <Button
              variant="ghost"
              onClick={handleBack}
              iconName="ArrowLeft"
              iconPosition="left"
              className="mb-4">

              Back to Chats
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon name="Settings" size={28} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground">
                  Settings
                </h1>
                <p className="text-sm md:text-base lg:text-lg text-muted-foreground">
                  Manage your account and preferences
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6 lg:space-y-8">
            <ProfileSection
              userData={userData}
              onUpdateProfile={handleUpdateProfile} />


            <PrivacySettings
              privacyData={privacySettings}
              onUpdatePrivacy={handleUpdatePrivacy} />


            <NotificationSettings
              notificationData={notificationSettings}
              onUpdateNotifications={handleUpdateNotifications} />


            <SecuritySettings
              securityData={securitySettings}
              onUpdateSecurity={handleUpdateSecurity}
              onShowModal={handleShowModal} />


            <ChatSettings
              chatData={chatSettings}
              onUpdateChat={handleUpdateChat} />


            <AppearanceSettings
              appearanceData={appearanceSettings}
              onUpdateAppearance={handleUpdateAppearance} />


            <LanguageSettings
              languageData={languageSettings}
              onUpdateLanguage={handleUpdateLanguage} />

          </div>
        </div>
      </main>

      <ModalManager
        isOpen={activeModal === 'deleteAccount'}
        onClose={handleCloseModal}
        title="Delete Account"
        size="default">

        <DeleteAccountModal
          onClose={handleCloseModal}
          onConfirm={handleDeleteAccount} />

      </ModalManager>
    </div>);

};

export default UserProfileSettings;