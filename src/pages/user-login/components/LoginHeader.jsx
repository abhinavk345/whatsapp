import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = ({ step }) => {
  return (
    <div className="text-center mb-8">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
        <Icon name="MessageCircle" size={40} color="var(--color-primary)" />
      </div>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
        {step === 'phone' ? 'Welcome Back' : 'Verify Your Number'}
      </h1>
      <p className="text-sm sm:text-base text-muted-foreground px-4">
        {step === 'phone' ?'Enter your phone number to continue' :'Enter the 6-digit code we sent to your phone'}
      </p>
    </div>
  );
};

export default LoginHeader;