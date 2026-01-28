import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySettings = ({ securityData, onUpdateSecurity, onShowModal }) => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(securityData?.twoFactorEnabled);

  const handleTwoFactorToggle = () => {
    const newValue = !twoFactorEnabled;
    setTwoFactorEnabled(newValue);
    onUpdateSecurity({ twoFactorEnabled: newValue });
  };

  const activeSessions = [
    {
      id: 1,
      device: 'Chrome on Windows',
      location: 'New York, USA',
      lastActive: '2 minutes ago',
      current: true
    },
    {
      id: 2,
      device: 'Safari on iPhone',
      location: 'New York, USA',
      lastActive: '1 hour ago',
      current: false
    },
    {
      id: 3,
      device: 'Firefox on MacOS',
      location: 'Boston, USA',
      lastActive: '2 days ago',
      current: false
    }
  ];

  const handleTerminateSession = (sessionId) => {
    console.log('Terminating session:', sessionId);
  };

  return (
    <div className="bg-card rounded-xl shadow-sm p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="Shield" size={24} color="var(--color-warning)" />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-heading font-semibold text-card-foreground">
            Security
          </h3>
          <p className="text-sm md:text-base text-muted-foreground">
            Protect your account
          </p>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        <div className="border-b border-border pb-4 md:pb-6">
          <Checkbox
            label="Two-Factor Authentication"
            description="Add an extra layer of security to your account"
            checked={twoFactorEnabled}
            onChange={handleTwoFactorToggle}
          />
          {twoFactorEnabled && (
            <div className="mt-3 ml-0 md:ml-8 p-3 md:p-4 bg-success/10 rounded-lg">
              <div className="flex items-start gap-2">
                <Icon name="ShieldCheck" size={18} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                <p className="text-sm md:text-base text-success-foreground">
                  Two-factor authentication is enabled. You'll receive a code via SMS when signing in.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="border-b border-border pb-4 md:pb-6">
          <h4 className="text-base md:text-lg font-medium text-card-foreground mb-3">
            Active Sessions
          </h4>
          <p className="text-sm md:text-base text-muted-foreground mb-4">
            Manage devices where you're currently signed in
          </p>
          <div className="space-y-3">
            {activeSessions?.map((session) => (
              <div
                key={session?.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 md:p-4 bg-muted rounded-lg"
              >
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-card rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Monitor" size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm md:text-base font-medium text-card-foreground">
                        {session?.device}
                      </p>
                      {session?.current && (
                        <span className="caption text-success bg-success/10 px-2 py-0.5 rounded">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {session?.location} • {session?.lastActive}
                    </p>
                  </div>
                </div>
                {!session?.current && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTerminateSession(session?.id)}
                    iconName="LogOut"
                    iconPosition="left"
                  >
                    End
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-base md:text-lg font-medium text-card-foreground mb-3">
            Danger Zone
          </h4>
          <div className="p-4 md:p-6 border-2 border-destructive/20 rounded-lg">
            <div className="flex items-start gap-3 mb-4">
              <Icon name="AlertTriangle" size={24} color="var(--color-destructive)" className="flex-shrink-0" />
              <div>
                <h5 className="text-base md:text-lg font-medium text-destructive mb-1">
                  Delete Account
                </h5>
                <p className="text-sm md:text-base text-muted-foreground">
                  Permanently delete your account and all associated data. This action cannot be undone.
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              onClick={() => onShowModal('deleteAccount')}
              iconName="Trash2"
              iconPosition="left"
              className="w-full sm:w-auto"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;