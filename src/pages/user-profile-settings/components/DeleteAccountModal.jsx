import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const DeleteAccountModal = ({ onClose, onConfirm }) => {
  const [confirmText, setConfirmText] = useState('');
  const [understood, setUnderstood] = useState(false);
  const [error, setError] = useState('');

  const handleConfirm = () => {
    if (confirmText !== 'DELETE') {
      setError('Please type DELETE to confirm');
      return;
    }
    if (!understood) {
      setError('Please confirm you understand the consequences');
      return;
    }
    onConfirm();
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-start gap-3 p-4 md:p-6 bg-destructive/10 rounded-lg">
        <Icon name="AlertTriangle" size={24} color="var(--color-destructive)" className="flex-shrink-0" />
        <div>
          <h4 className="text-base md:text-lg font-semibold text-destructive mb-2">
            Warning: This action is permanent
          </h4>
          <p className="text-sm md:text-base text-muted-foreground">
            Deleting your account will permanently remove:
          </p>
          <ul className="mt-2 space-y-1 text-sm md:text-base text-muted-foreground">
            <li className="flex items-start gap-2">
              <Icon name="X" size={16} className="flex-shrink-0 mt-0.5" color="var(--color-destructive)" />
              <span>All your messages and chat history</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="X" size={16} className="flex-shrink-0 mt-0.5" color="var(--color-destructive)" />
              <span>Your profile information and settings</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="X" size={16} className="flex-shrink-0 mt-0.5" color="var(--color-destructive)" />
              <span>All media files and documents</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="X" size={16} className="flex-shrink-0 mt-0.5" color="var(--color-destructive)" />
              <span>Your contacts and group memberships</span>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <Input
          label="Type DELETE to confirm"
          type="text"
          value={confirmText}
          onChange={(e) => {
            setConfirmText(e?.target?.value);
            setError('');
          }}
          placeholder="DELETE"
          error={error}
          required
        />
      </div>
      <Checkbox
        label="I understand this action cannot be undone"
        checked={understood}
        onChange={(e) => {
          setUnderstood(e?.target?.checked);
          setError('');
        }}
      />
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
        <Button
          variant="outline"
          onClick={onClose}
          fullWidth
          iconName="X"
          iconPosition="left"
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          onClick={handleConfirm}
          fullWidth
          iconName="Trash2"
          iconPosition="left"
        >
          Delete Account
        </Button>
      </div>
    </div>
  );
};

export default DeleteAccountModal;