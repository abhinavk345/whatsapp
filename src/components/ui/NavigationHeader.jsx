import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Image from '../AppImage';

const NavigationHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const currentUser = {
    name: 'John Doe',
    avatar: '/assets/images/avatar-placeholder.png',
    status: 'online'
  };

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const handleSettingsClick = () => {
    setShowProfileMenu(false);
    navigate('/user-profile-settings');
  };

  const handleLogout = () => {
    setShowProfileMenu(false);
    navigate('/user-login');
  };

  const handleMobileMenuToggle = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setShowMobileMenu(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 bg-card shadow-md z-100 transition-smooth">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => navigate('/main-chat-interface')}
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center transition-smooth hover:bg-primary/20">
                <Icon name="MessageCircle" size={24} color="var(--color-primary)" />
              </div>
              <h1 className="text-xl font-heading font-semibold text-foreground hidden sm:block">
                WhatsApp Clone
              </h1>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => handleNavigation('/main-chat-interface')}
              className={`px-4 py-2 rounded-md transition-smooth touch-target ${
                isActivePath('/main-chat-interface')
                  ? 'bg-primary text-primary-foreground' :'text-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon name="MessageSquare" size={20} />
                <span className="font-medium">Chats</span>
              </div>
            </button>

            <button
              onClick={() => handleNavigation('/contact-management')}
              className={`px-4 py-2 rounded-md transition-smooth touch-target ${
                isActivePath('/contact-management')
                  ? 'bg-primary text-primary-foreground' :'text-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon name="Users" size={20} />
                <span className="font-medium">Contacts</span>
              </div>
            </button>

            <button
              onClick={() => handleNavigation('/group-chat-creation')}
              className={`px-4 py-2 rounded-md transition-smooth touch-target ${
                isActivePath('/group-chat-creation')
                  ? 'bg-primary text-primary-foreground' :'text-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon name="UsersRound" size={20} />
                <span className="font-medium">Groups</span>
              </div>
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-md hover:bg-muted transition-smooth touch-target"
              onClick={handleMobileMenuToggle}
              aria-label="Toggle mobile menu"
            >
              <Icon name={showMobileMenu ? "X" : "Menu"} size={24} />
            </button>

            <div className="relative">
              <button
                onClick={handleProfileClick}
                className="flex items-center gap-2 p-1 rounded-lg hover:bg-muted transition-smooth touch-target"
                aria-label="User profile menu"
              >
                <div className="relative">
                  <Image
                    src={currentUser?.avatar}
                    alt={currentUser?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-card"></span>
                </div>
                <Icon name="ChevronDown" size={16} className="hidden sm:block" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-popover rounded-lg shadow-lg overflow-hidden z-50">
                  <div className="p-4 border-b border-border">
                    <p className="font-medium text-popover-foreground">{currentUser?.name}</p>
                    <p className="text-sm text-muted-foreground caption">{currentUser?.status}</p>
                  </div>
                  <div className="py-2">
                    <button
                      onClick={handleSettingsClick}
                      className="w-full px-4 py-2 text-left hover:bg-muted transition-smooth flex items-center gap-3"
                    >
                      <Icon name="Settings" size={18} />
                      <span>Settings</span>
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left hover:bg-muted transition-smooth flex items-center gap-3 text-destructive"
                    >
                      <Icon name="LogOut" size={18} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      {showMobileMenu && (
        <div className="fixed inset-0 top-16 bg-background z-50 lg:hidden">
          <nav className="flex flex-col p-4 gap-2">
            <button
              onClick={() => handleNavigation('/main-chat-interface')}
              className={`w-full px-4 py-3 rounded-md transition-smooth touch-target text-left ${
                isActivePath('/main-chat-interface')
                  ? 'bg-primary text-primary-foreground' :'text-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon name="MessageSquare" size={20} />
                <span className="font-medium">Chats</span>
              </div>
            </button>

            <button
              onClick={() => handleNavigation('/contact-management')}
              className={`w-full px-4 py-3 rounded-md transition-smooth touch-target text-left ${
                isActivePath('/contact-management')
                  ? 'bg-primary text-primary-foreground' :'text-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon name="Users" size={20} />
                <span className="font-medium">Contacts</span>
              </div>
            </button>

            <button
              onClick={() => handleNavigation('/group-chat-creation')}
              className={`w-full px-4 py-3 rounded-md transition-smooth touch-target text-left ${
                isActivePath('/group-chat-creation')
                  ? 'bg-primary text-primary-foreground' :'text-foreground hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon name="UsersRound" size={20} />
                <span className="font-medium">Groups</span>
              </div>
            </button>
          </nav>
        </div>
      )}
      {showProfileMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowProfileMenu(false)}
        />
      )}
    </>
  );
};

export default NavigationHeader;