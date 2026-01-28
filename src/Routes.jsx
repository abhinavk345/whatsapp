import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import MainChatInterface from './pages/main-chat-interface';
import UserProfileSettings from './pages/user-profile-settings';
import GroupChatCreation from './pages/group-chat-creation';
import UserRegistration from './pages/user-registration';
import ContactManagement from './pages/contact-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<UserLogin />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/main-chat-interface" element={<MainChatInterface />} />
        <Route path="/user-profile-settings" element={<UserProfileSettings />} />
        <Route path="/group-chat-creation" element={<GroupChatCreation />} />
        <Route path="/user-registration" element={<UserRegistration />} />
        <Route path="/contact-management" element={<ContactManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
