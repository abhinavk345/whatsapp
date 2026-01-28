import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import ChatSidebar from '../../components/ui/ChatSidebar';
import ModalManager from '../../components/ui/ModalManager';
import ContactCard from './components/ContactCard';
import AddContactModal from './components/AddContactModal';
import ContactListHeader from './components/ContactListHeader';
import ContactTabs from './components/ContactTabs';
import BlockedContactCard from './components/BlockedContactCard';
import PendingRequestCard from './components/PendingRequestCard';
import EmptyState from './components/EmptyState';

const ContactManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [bulkSelectMode, setBulkSelectMode] = useState(false);

  const allContacts = [
  {
    id: 1,
    name: 'Sarah Johnson',
    phoneNumber: '+1 234 567 8901',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_103b528db-1763293982935.png",
    avatarAlt: 'Professional woman with long brown hair wearing white blouse smiling at camera',
    online: true,
    lastSeen: 'Online',
    mutualGroups: 3
  },
  {
    id: 2,
    name: 'Michael Chen',
    phoneNumber: '+1 234 567 8902',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1219eacec-1763294869102.png",
    avatarAlt: 'Young man with brown hair wearing casual blue shirt with friendly smile',
    online: false,
    lastSeen: 'Last seen 2 hours ago',
    mutualGroups: 1
  },
  {
    id: 3,
    name: 'Emma Wilson',
    phoneNumber: '+1 234 567 8903',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1456eb2f9-1763294356174.png",
    avatarAlt: 'Professional woman with blonde hair in business attire with confident expression',
    online: true,
    lastSeen: 'Online',
    mutualGroups: 5
  },
  {
    id: 4,
    name: 'David Martinez',
    phoneNumber: '+1 234 567 8904',
    avatar: "https://images.unsplash.com/photo-1624799027443-b21da9f4f677",
    avatarAlt: 'Man with dark beard wearing casual gray t-shirt outdoors',
    online: false,
    lastSeen: 'Last seen yesterday',
    mutualGroups: 2
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    phoneNumber: '+1 234 567 8905',
    avatar: "https://images.unsplash.com/photo-1600357524338-0aa536556606",
    avatarAlt: 'Young woman with dark hair wearing red top with warm smile',
    online: true,
    lastSeen: 'Online',
    mutualGroups: 4
  },
  {
    id: 6,
    name: 'James Taylor',
    phoneNumber: '+1 234 567 8906',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c2a583b9-1763294070359.png",
    avatarAlt: 'Professional man with short hair wearing navy blue shirt',
    online: false,
    lastSeen: 'Last seen 5 minutes ago',
    mutualGroups: 0
  },
  {
    id: 7,
    name: 'Sophia Brown',
    phoneNumber: '+1 234 567 8907',
    avatar: "https://images.unsplash.com/photo-1654512463042-32e3b61ace0d",
    avatarAlt: 'Woman with curly brown hair wearing casual denim jacket',
    online: false,
    lastSeen: 'Last seen 1 hour ago',
    mutualGroups: 2
  },
  {
    id: 8,
    name: 'Robert Lee',
    phoneNumber: '+1 234 567 8908',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_13a19a86d-1763295437453.png",
    avatarAlt: 'Man with glasses wearing white shirt in professional setting',
    online: true,
    lastSeen: 'Online',
    mutualGroups: 1
  }];


  const blockedContacts = [
  {
    id: 101,
    name: 'John Blocked',
    phoneNumber: '+1 234 567 9001',
    avatar: "https://images.unsplash.com/photo-1715005881129-266ccdd75e43",
    avatarAlt: 'Man with short dark hair wearing casual black t-shirt',
    blockedDate: 'Jan 15, 2026'
  },
  {
    id: 102,
    name: 'Jane Spam',
    phoneNumber: '+1 234 567 9002',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1be58b264-1763299338050.png",
    avatarAlt: 'Woman with long dark hair wearing casual clothing',
    blockedDate: 'Jan 10, 2026'
  }];


  const pendingRequests = [
  {
    id: 201,
    name: 'Alex Thompson',
    phoneNumber: '+1 234 567 9101',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1dd06a583-1763294557002.png",
    avatarAlt: 'Young man with short hair wearing casual blue shirt',
    requestDate: '2 days ago'
  },
  {
    id: 202,
    name: 'Maria Garcia',
    phoneNumber: '+1 234 567 9102',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f34d8e5b-1763295705732.png",
    avatarAlt: 'Professional woman with dark hair wearing business attire',
    requestDate: '1 week ago'
  }];


  const filteredContacts = allContacts?.filter((contact) =>
  contact?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
  contact?.phoneNumber?.includes(searchQuery)
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e?.target?.value);
  };

  const handleAddContact = (contactData) => {
    console.log('Adding contact:', contactData);
    setShowAddModal(false);
  };

  const handleMessageContact = (contactId) => {
    navigate('/main-chat-interface', { state: { contactId } });
  };

  const handleBlockContact = (contactId) => {
    console.log('Block contact:', contactId);
  };

  const handleUnblockContact = (contactId) => {
    console.log('Unblock contact:', contactId);
  };

  const handleAcceptRequest = (requestId) => {
    console.log('Accept request:', requestId);
  };

  const handleRejectRequest = (requestId) => {
    console.log('Reject request:', requestId);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const handleSelectContact = (contactId) => {
    setSelectedContacts((prev) => {
      if (prev?.includes(contactId)) {
        return prev?.filter((id) => id !== contactId);
      }
      return [...prev, contactId];
    });
  };

  const handleClearSelection = () => {
    setSelectedContacts([]);
    setBulkSelectMode(false);
  };

  const handleCreateGroup = () => {
    navigate('/group-chat-creation', { state: { selectedContacts } });
  };

  const toggleBulkSelect = () => {
    setBulkSelectMode(!bulkSelectMode);
    if (bulkSelectMode) {
      setSelectedContacts([]);
    }
  };

  const renderContent = () => {
    if (activeTab === 'all') {
      if (filteredContacts?.length === 0) {
        return (
          <EmptyState
            type={searchQuery ? 'search' : 'all'}
            onAction={() => setShowAddModal(true)} />);


      }

      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredContacts?.map((contact) =>
          <ContactCard
            key={contact?.id}
            contact={contact}
            onMessage={handleMessageContact}
            onBlock={handleBlockContact}
            onSelect={handleSelectContact}
            isSelected={selectedContacts?.includes(contact?.id)}
            showCheckbox={bulkSelectMode} />

          )}
        </div>);

    }

    if (activeTab === 'blocked') {
      if (blockedContacts?.length === 0) {
        return <EmptyState type="blocked" onAction={() => setShowAddModal(true)} />;
      }

      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {blockedContacts?.map((contact) =>
          <BlockedContactCard
            key={contact?.id}
            contact={contact}
            onUnblock={handleUnblockContact} />

          )}
        </div>);

    }

    if (activeTab === 'pending') {
      if (pendingRequests?.length === 0) {
        return <EmptyState type="pending" onAction={() => setShowAddModal(true)} />;
      }

      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {pendingRequests?.map((request) =>
          <PendingRequestCard
            key={request?.id}
            request={request}
            onAccept={handleAcceptRequest}
            onReject={handleRejectRequest} />

          )}
        </div>);

    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      <ChatSidebar isOpen={showSidebar} onClose={() => setShowSidebar(false)} />
      <main className="lg:ml-80 pt-16">
        <ContactListHeader
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onAddContact={() => setShowAddModal(true)}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
          selectedCount={selectedContacts?.length}
          onClearSelection={handleClearSelection}
          onCreateGroup={handleCreateGroup}
          showBulkActions={bulkSelectMode} />


        <ContactTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          counts={{
            all: allContacts?.length,
            blocked: blockedContacts?.length,
            pending: pendingRequests?.length
          }} />


        <div className="p-4 md:p-6">
          {activeTab === 'all' &&
          <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {filteredContacts?.length} {filteredContacts?.length === 1 ? 'contact' : 'contacts'}
              </p>
              <button
              onClick={toggleBulkSelect}
              className="text-sm text-primary hover:underline font-medium">

                {bulkSelectMode ? 'Cancel Selection' : 'Select Multiple'}
              </button>
            </div>
          }

          {renderContent()}
        </div>
      </main>
      <ModalManager
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        size="default"
        showCloseButton={false}
        title="Add Contact">

        <AddContactModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddContact} />

      </ModalManager>
    </div>);

};

export default ContactManagement;