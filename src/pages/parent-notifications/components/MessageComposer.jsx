import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const MessageComposer = ({ students, onSendNotification, isLoading }) => {
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [messageType, setMessageType] = useState('sms');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [language, setLanguage] = useState('english');

  const messageTemplates = {
    english: {
      absence: "Dear Parent, your child {studentName} was absent from school today ({date}). Please ensure regular attendance. - {schoolName}",
      lowAttendance: "Dear Parent, {studentName}'s attendance is {percentage}% which is below required 75%. Please take necessary action. - {schoolName}",
      announcement: "Dear Parent, this is to inform you about an important school announcement. Please contact the school for details. - {schoolName}",
      custom: ""
    },
    hindi: {
      absence: "प्रिय अभिभावक, आपका बच्चा {studentName} आज स्कूल में अनुपस्थित था ({date})। कृपया नियमित उपस्थिति सुनिश्चित करें। - {schoolName}",
      lowAttendance: "प्रिय अभिभावक, {studentName} की उपस्थिति {percentage}% है जो आवश्यक 75% से कम है। कृपया आवश्यक कार्रवाई करें। - {schoolName}",
      announcement: "प्रिय अभिभावक, यह एक महत्वपूर्ण स्कूल घोषणा के बारे में सूचित करना है। विवरण के लिए कृपया स्कूल से संपर्क करें। - {schoolName}",
      custom: ""
    }
  };

  const handleStudentSelection = (studentId) => {
    setSelectedStudents(prev => 
      prev?.includes(studentId) 
        ? prev?.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedStudents?.length === students?.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(students?.map(s => s?.id));
    }
  };

  const handleTemplateChange = (template) => {
    setSelectedTemplate(template);
    setCustomMessage(messageTemplates?.[language]?.[template]);
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    if (selectedTemplate) {
      setCustomMessage(messageTemplates?.[newLanguage]?.[selectedTemplate]);
    }
  };

  const handleSend = () => {
    if (selectedStudents?.length === 0 || !customMessage?.trim()) return;

    const notificationData = {
      studentIds: selectedStudents,
      message: customMessage,
      type: messageType,
      language: language,
      template: selectedTemplate
    };

    onSendNotification(notificationData);
    
    // Reset form
    setSelectedStudents([]);
    setCustomMessage('');
    setSelectedTemplate('');
  };

  const getPreviewMessage = () => {
    if (!customMessage || selectedStudents?.length === 0) return '';
    
    const firstStudent = students?.find(s => s?.id === selectedStudents?.[0]);
    if (!firstStudent) return customMessage;

    return customMessage?.replace('{studentName}', firstStudent?.name)?.replace('{date}', new Date()?.toLocaleDateString('en-IN'))?.replace('{percentage}', firstStudent?.attendancePercentage || '70')?.replace('{schoolName}', 'Government Primary School, Rajpur');
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground mb-4">
          Compose Notification
        </h2>

        {/* Message Type and Language Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Notification Type
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setMessageType('sms')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors duration-150 ${
                  messageType === 'sms' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                }`}
              >
                <Icon name="MessageSquare" size={16} />
                <span className="font-body text-sm">SMS</span>
              </button>
              <button
                onClick={() => setMessageType('email')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors duration-150 ${
                  messageType === 'email' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                }`}
              >
                <Icon name="Mail" size={16} />
                <span className="font-body text-sm">Email</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Language
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => handleLanguageChange('english')}
                className={`px-4 py-2 rounded-lg border transition-colors duration-150 ${
                  language === 'english' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                }`}
              >
                <span className="font-body text-sm">English</span>
              </button>
              <button
                onClick={() => handleLanguageChange('hindi')}
                className={`px-4 py-2 rounded-lg border transition-colors duration-150 ${
                  language === 'hindi' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                }`}
              >
                <span className="font-body text-sm">हिंदी</span>
              </button>
            </div>
          </div>
        </div>

        {/* Template Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-foreground mb-2">
            Message Template
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {Object.keys(messageTemplates?.[language])?.map((template) => (
              <button
                key={template}
                onClick={() => handleTemplateChange(template)}
                className={`p-3 rounded-lg border text-left transition-colors duration-150 ${
                  selectedTemplate === template
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-input text-foreground border-border hover:bg-muted'
                }`}
              >
                <div className="font-medium text-sm capitalize">
                  {template === 'lowAttendance' ? 'Low Attendance' : template}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Input */}
        <div className="mb-6">
          <Input
            label="Message Content"
            type="text"
            value={customMessage}
            onChange={(e) => setCustomMessage(e?.target?.value)}
            placeholder={language === 'english' ? 'Type your message here...' : 'यहाँ अपना संदेश लिखें...'}
            className="h-24"
            description="Use {studentName}, {date}, {percentage}, {schoolName} for dynamic content"
          />
        </div>

        {/* Message Preview */}
        {getPreviewMessage() && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Message Preview
            </label>
            <div className="p-3 bg-muted rounded-lg border border-border">
              <p className="text-sm text-foreground font-body">
                {getPreviewMessage()}
              </p>
            </div>
          </div>
        )}
      </div>
      {/* Student Selection */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-md font-heading font-medium text-foreground">
            Select Recipients ({selectedStudents?.length} selected)
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSelectAll}
            iconName={selectedStudents?.length === students?.length ? "Square" : "CheckSquare"}
            iconPosition="left"
          >
            {selectedStudents?.length === students?.length ? 'Deselect All' : 'Select All'}
          </Button>
        </div>

        <div className="max-h-64 overflow-y-auto border border-border rounded-lg">
          <div className="divide-y divide-border">
            {students?.map((student) => (
              <div key={student?.id} className="p-3 hover:bg-muted/50 transition-colors duration-150">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedStudents?.includes(student?.id)}
                    onChange={() => handleStudentSelection(student?.id)}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-ring"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground font-body">
                          {student?.name}
                        </p>
                        <p className="text-sm text-muted-foreground font-caption">
                          Roll: {student?.rollNumber} • Class: {student?.class}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-foreground font-body">
                          {student?.parentName}
                        </p>
                        <p className="text-xs text-muted-foreground font-caption">
                          {messageType === 'sms' ? student?.parentPhone : student?.parentEmail}
                        </p>
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button
            variant="default"
            onClick={handleSend}
            disabled={selectedStudents?.length === 0 || !customMessage?.trim() || isLoading}
            loading={isLoading}
            iconName="Send"
            iconPosition="left"
          >
            Send Notification
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MessageComposer;