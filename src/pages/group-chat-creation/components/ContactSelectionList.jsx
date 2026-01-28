import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ContactSelectionList = ({ contacts, selectedContacts, onToggleContact }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = contacts?.filter(contact =>
    contact?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    contact?.phone?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e?.target?.value);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="relative">
          <Input
            type="search"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-10"
          />
          <Icon
            name="Search"
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto chat-container">
        {filteredContacts?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <Icon name="UserX" size={48} className="text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No contacts found</p>
          </div>
        ) : (
          <div className="py-2">
            {filteredContacts?.map((contact) => {
              const isSelected = selectedContacts?.some(c => c?.id === contact?.id);
              return (
                <div
                  key={contact?.id}
                  className="px-4 md:px-6 py-3 hover:bg-muted transition-smooth cursor-pointer touch-target"
                  onClick={() => onToggleContact(contact)}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={isSelected}
                      onChange={() => onToggleContact(contact)}
                      onClick={(e) => e?.stopPropagation()}
                    />
                    
                    <div className="relative flex-shrink-0">
                      <Image
                        src={contact?.avatar}
                        alt={contact?.avatarAlt}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {contact?.online && (
                        <span className="status-indicator absolute bottom-0 right-0 bg-success border-2 border-card"></span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-card-foreground truncate">
                        {contact?.name}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {contact?.phone}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactSelectionList;