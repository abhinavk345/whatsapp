import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContactListHeader = ({ 
  searchQuery, 
  onSearchChange, 
  onAddContact,
  onRefresh,
  isRefreshing = false,
  selectedCount = 0,
  onClearSelection,
  onCreateGroup,
  showBulkActions = false
}) => {
  return (
    <div className="bg-card border-b border-border p-4 md:p-6 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-1">
            Contacts
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your messaging contacts
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            iconName="RefreshCw"
            onClick={onRefresh}
            loading={isRefreshing}
            className="touch-target"
          />
          <Button
            variant="default"
            size="sm"
            iconName="UserPlus"
            iconPosition="left"
            onClick={onAddContact}
            className="touch-target"
          >
            <span className="hidden sm:inline">Add Contact</span>
          </Button>
        </div>
      </div>

      {showBulkActions && selectedCount > 0 ? (
        <div className="bg-primary/10 rounded-lg p-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Icon name="CheckSquare" size={20} color="var(--color-primary)" />
            <span className="font-medium text-primary">
              {selectedCount} selected
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Users"
              iconPosition="left"
              onClick={onCreateGroup}
            >
              Create Group
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClearSelection}
            >
              Clear
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative">
          <Input
            type="search"
            placeholder="Search contacts by name or number..."
            value={searchQuery}
            onChange={onSearchChange}
            className="pl-10"
          />
          <Icon
            name="Search"
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      )}
    </div>
  );
};

export default ContactListHeader;