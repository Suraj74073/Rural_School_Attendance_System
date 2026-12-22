import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContactManagement = ({ contacts, onUpdateContact, onBulkUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [editingContact, setEditingContact] = useState(null);
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const validatePhoneNumber = (phone) => {
    const indianPhoneRegex = /^[6-9]\d{9}$/;
    return indianPhoneRegex?.test(phone?.replace(/\D/g, ''));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const handleEditContact = (contact) => {
    setEditingContact({ ...contact });
    setValidationErrors({});
  };

  const handleSaveContact = () => {
    const errors = {};
    
    if (!validatePhoneNumber(editingContact?.parentPhone)) {
      errors.phone = 'Please enter a valid 10-digit Indian mobile number';
    }
    
    if (editingContact?.parentEmail && !validateEmail(editingContact?.parentEmail)) {
      errors.email = 'Please enter a valid email address';
    }

    if (Object.keys(errors)?.length > 0) {
      setValidationErrors(errors);
      return;
    }

    onUpdateContact(editingContact);
    setEditingContact(null);
    setValidationErrors({});
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
    setValidationErrors({});
  };

  const handleSelectContact = (contactId) => {
    setSelectedContacts(prev => 
      prev?.includes(contactId)
        ? prev?.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleSelectAll = () => {
    if (selectedContacts?.length === filteredContacts?.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(filteredContacts?.map(c => c?.id));
    }
  };

  const filteredContacts = contacts?.filter(contact =>
    contact?.studentName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    contact?.parentName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    contact?.parentPhone?.includes(searchTerm) ||
    (contact?.parentEmail && contact?.parentEmail?.toLowerCase()?.includes(searchTerm?.toLowerCase()))
  );

  const getContactStatus = (contact) => {
    const hasPhone = contact?.parentPhone && validatePhoneNumber(contact?.parentPhone);
    const hasEmail = contact?.parentEmail && validateEmail(contact?.parentEmail);
    
    if (hasPhone && hasEmail) return { status: 'complete', color: 'text-success', icon: 'CheckCircle' };
    if (hasPhone || hasEmail) return { status: 'partial', color: 'text-warning', icon: 'AlertCircle' };
    return { status: 'incomplete', color: 'text-error', icon: 'XCircle' };
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Parent Contact Management
            </h2>
            <p className="text-sm text-muted-foreground font-caption">
              Manage parent contact information for notifications
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {selectedContacts?.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowBulkActions(!showBulkActions)}
                iconName="Settings"
                iconPosition="left"
              >
                Bulk Actions ({selectedContacts?.length})
              </Button>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <input
              type="text"
              placeholder="Search by student name, parent name, phone, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full"
            />
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleSelectAll}
            iconName={selectedContacts?.length === filteredContacts?.length ? "Square" : "CheckSquare"}
            iconPosition="left"
          >
            {selectedContacts?.length === filteredContacts?.length ? 'Deselect All' : 'Select All'}
          </Button>
        </div>

        {/* Bulk Actions Panel */}
        {showBulkActions && selectedContacts?.length > 0 && (
          <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-border">
            <h3 className="font-medium text-foreground font-body mb-3">
              Bulk Actions for {selectedContacts?.length} contacts
            </h3>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
              >
                Export Selected
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Upload"
                iconPosition="left"
              >
                Import Updates
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="MessageSquare"
                iconPosition="left"
              >
                Send Test SMS
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Contact List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredContacts?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground font-body">
              {searchTerm ? 'No contacts match your search' : 'No parent contacts available'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredContacts?.map((contact) => {
              const statusInfo = getContactStatus(contact);
              const isEditing = editingContact && editingContact?.id === contact?.id;
              
              return (
                <div key={contact?.id} className="p-4 hover:bg-muted/50 transition-colors duration-150">
                  {isEditing ? (
                    /* Edit Mode */
                    (<div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-foreground font-body">
                          Editing: {contact?.studentName}
                        </h3>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </Button>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={handleSaveContact}
                            iconName="Save"
                            iconPosition="left"
                          >
                            Save
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Parent Name"
                          type="text"
                          value={editingContact?.parentName}
                          onChange={(e) => setEditingContact(prev => ({
                            ...prev,
                            parentName: e?.target?.value
                          }))}
                          required
                        />
                        
                        <Input
                          label="Phone Number"
                          type="tel"
                          value={editingContact?.parentPhone}
                          onChange={(e) => setEditingContact(prev => ({
                            ...prev,
                            parentPhone: e?.target?.value
                          }))}
                          placeholder="9876543210"
                          error={validationErrors?.phone}
                          description="10-digit Indian mobile number"
                          required
                        />
                        
                        <Input
                          label="Email Address"
                          type="email"
                          value={editingContact?.parentEmail || ''}
                          onChange={(e) => setEditingContact(prev => ({
                            ...prev,
                            parentEmail: e?.target?.value
                          }))}
                          placeholder="parent@example.com"
                          error={validationErrors?.email}
                          description="Optional email address"
                        />
                        
                        <Input
                          label="Relationship"
                          type="text"
                          value={editingContact?.relationship || 'Parent'}
                          onChange={(e) => setEditingContact(prev => ({
                            ...prev,
                            relationship: e?.target?.value
                          }))}
                        />
                      </div>
                    </div>)
                  ) : (
                    /* View Mode */
                    (<div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <input
                          type="checkbox"
                          checked={selectedContacts?.includes(contact?.id)}
                          onChange={() => handleSelectContact(contact?.id)}
                          className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-ring"
                        />
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-medium text-foreground font-body">
                              {contact?.studentName}
                            </h3>
                            <span className="text-sm text-muted-foreground font-caption">
                              Roll: {contact?.rollNumber}
                            </span>
                            <div className="flex items-center gap-1">
                              <Icon 
                                name={statusInfo?.icon} 
                                size={16} 
                                className={statusInfo?.color} 
                              />
                              <span className={`text-xs font-caption ${statusInfo?.color}`}>
                                {statusInfo?.status}
                              </span>
                            </div>
                          </div>
                          
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <Icon name="User" size={14} className="text-muted-foreground" />
                              <span className="font-medium text-foreground font-body">
                                {contact?.parentName}
                              </span>
                              <span className="text-muted-foreground font-caption">
                                ({contact?.relationship || 'Parent'})
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-2 text-sm">
                              <Icon name="Phone" size={14} className="text-muted-foreground" />
                              <span className="text-foreground font-body">
                                {contact?.parentPhone || 'Not provided'}
                              </span>
                              {contact?.parentPhone && !validatePhoneNumber(contact?.parentPhone) && (
                                <Icon name="AlertTriangle" size={14} className="text-warning" title="Invalid phone number" />
                              )}
                            </div>
                            
                            {contact?.parentEmail && (
                              <div className="flex items-center gap-2 text-sm">
                                <Icon name="Mail" size={14} className="text-muted-foreground" />
                                <span className="text-foreground font-body">
                                  {contact?.parentEmail}
                                </span>
                                {!validateEmail(contact?.parentEmail) && (
                                  <Icon name="AlertTriangle" size={14} className="text-warning" title="Invalid email address" />
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditContact(contact)}
                          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
                          title="Edit Contact"
                        >
                          <Icon name="Edit" size={16} />
                        </button>
                      </div>
                    </div>)
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactManagement;