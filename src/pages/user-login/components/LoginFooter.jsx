import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-8 pt-6 border-t border-border space-y-4">
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-2">
          Don't have an account?{' '}
          <button
            onClick={() => navigate('/user-registration')}
            className="text-primary hover:underline font-medium"
          >
            Sign Up
          </button>
        </p>
      </div>

      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => {}}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth px-3 py-2 rounded-md hover:bg-muted"
        >
          <Icon name="HelpCircle" size={16} />
          <span>Need help?</span>
        </button>
      </div>

      <div className="flex items-center justify-center gap-4 pt-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name="Shield" size={14} color="var(--color-success)" />
          <span>Secure Login</span>
        </div>
        <div className="w-px h-4 bg-border"></div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name="Lock" size={14} color="var(--color-success)" />
          <span>End-to-End Encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default LoginFooter;