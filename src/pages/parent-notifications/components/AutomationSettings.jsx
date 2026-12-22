import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AutomationSettings = ({ settings, onUpdateSettings }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  const handleSettingChange = (key, value) => {
    setLocalSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onUpdateSettings(localSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalSettings(settings);
    setHasChanges(false);
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Automation Settings
            </h2>
            <p className="text-sm text-muted-foreground font-caption mt-1">
              Configure automatic notification triggers and preferences
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${localSettings?.automationEnabled ? 'bg-success' : 'bg-muted-foreground'}`} />
            <span className="text-sm font-body text-foreground">
              {localSettings?.automationEnabled ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {/* Master Toggle */}
        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
          <div>
            <h3 className="font-medium text-foreground font-body">
              Enable Automated Notifications
            </h3>
            <p className="text-sm text-muted-foreground font-caption">
              Turn on/off all automatic notification features
            </p>
          </div>
          <Checkbox
            checked={localSettings?.automationEnabled}
            onChange={(e) => handleSettingChange('automationEnabled', e?.target?.checked)}
            size="lg"
          />
        </div>

        {/* Absence Notifications */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Icon name="UserX" size={20} className="text-warning" />
            <h3 className="font-medium text-foreground font-body">Absence Notifications</h3>
          </div>
          
          <div className="pl-8 space-y-4">
            <Checkbox
              label="Send daily absence notifications"
              description="Notify parents when their child is marked absent"
              checked={localSettings?.dailyAbsenceNotifications}
              onChange={(e) => handleSettingChange('dailyAbsenceNotifications', e?.target?.checked)}
              disabled={!localSettings?.automationEnabled}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Consecutive Absence Threshold"
                type="number"
                value={localSettings?.consecutiveAbsenceThreshold}
                onChange={(e) => handleSettingChange('consecutiveAbsenceThreshold', parseInt(e?.target?.value))}
                min="1"
                max="10"
                description="Days of consecutive absence before alert"
                disabled={!localSettings?.automationEnabled}
              />

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Notification Time
                </label>
                <select
                  value={localSettings?.absenceNotificationTime}
                  onChange={(e) => handleSettingChange('absenceNotificationTime', e?.target?.value)}
                  disabled={!localSettings?.automationEnabled}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                >
                  <option value="immediate">Immediately after marking</option>
                  <option value="end-of-day">End of school day</option>
                  <option value="evening">Evening (6:00 PM)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Low Attendance Warnings */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Icon name="TrendingDown" size={20} className="text-error" />
            <h3 className="font-medium text-foreground font-body">Low Attendance Warnings</h3>
          </div>
          
          <div className="pl-8 space-y-4">
            <Checkbox
              label="Enable low attendance warnings"
              description="Alert parents when attendance falls below threshold"
              checked={localSettings?.lowAttendanceWarnings}
              onChange={(e) => handleSettingChange('lowAttendanceWarnings', e?.target?.checked)}
              disabled={!localSettings?.automationEnabled}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Attendance Threshold (%)"
                type="number"
                value={localSettings?.attendanceThreshold}
                onChange={(e) => handleSettingChange('attendanceThreshold', parseInt(e?.target?.value))}
                min="50"
                max="90"
                description="Minimum attendance percentage required"
                disabled={!localSettings?.automationEnabled || !localSettings?.lowAttendanceWarnings}
              />

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Warning Frequency
                </label>
                <select
                  value={localSettings?.warningFrequency}
                  onChange={(e) => handleSettingChange('warningFrequency', e?.target?.value)}
                  disabled={!localSettings?.automationEnabled || !localSettings?.lowAttendanceWarnings}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                >
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Summary */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Icon name="FileText" size={20} className="text-primary" />
            <h3 className="font-medium text-foreground font-body">Daily Summary Reports</h3>
          </div>
          
          <div className="pl-8 space-y-4">
            <Checkbox
              label="Send daily attendance summary"
              description="Send end-of-day attendance summary to administrators"
              checked={localSettings?.dailySummaryEnabled}
              onChange={(e) => handleSettingChange('dailySummaryEnabled', e?.target?.checked)}
              disabled={!localSettings?.automationEnabled}
            />

            <Input
              label="Summary Recipients"
              type="text"
              value={localSettings?.summaryRecipients}
              onChange={(e) => handleSettingChange('summaryRecipients', e?.target?.value)}
              placeholder="principal@school.gov.in, admin@school.gov.in"
              description="Comma-separated email addresses"
              disabled={!localSettings?.automationEnabled || !localSettings?.dailySummaryEnabled}
            />
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Icon name="Settings" size={20} className="text-accent" />
            <h3 className="font-medium text-foreground font-body">Notification Preferences</h3>
          </div>
          
          <div className="pl-8 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Preferred Language
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSettingChange('preferredLanguage', 'english')}
                  className={`px-4 py-2 rounded-lg border transition-colors duration-150 ${
                    localSettings?.preferredLanguage === 'english' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                  }`}
                  disabled={!localSettings?.automationEnabled}
                >
                  <span className="font-body text-sm">English</span>
                </button>
                <button
                  onClick={() => handleSettingChange('preferredLanguage', 'hindi')}
                  className={`px-4 py-2 rounded-lg border transition-colors duration-150 ${
                    localSettings?.preferredLanguage === 'hindi' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                  }`}
                  disabled={!localSettings?.automationEnabled}
                >
                  <span className="font-body text-sm">हिंदी</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Default Notification Method
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSettingChange('defaultNotificationMethod', 'sms')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors duration-150 ${
                    localSettings?.defaultNotificationMethod === 'sms' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                  }`}
                  disabled={!localSettings?.automationEnabled}
                >
                  <Icon name="MessageSquare" size={16} />
                  <span className="font-body text-sm">SMS</span>
                </button>
                <button
                  onClick={() => handleSettingChange('defaultNotificationMethod', 'email')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors duration-150 ${
                    localSettings?.defaultNotificationMethod === 'email' ?'bg-primary text-primary-foreground border-primary' :'bg-input text-foreground border-border hover:bg-muted'
                  }`}
                  disabled={!localSettings?.automationEnabled}
                >
                  <Icon name="Mail" size={16} />
                  <span className="font-body text-sm">Email</span>
                </button>
              </div>
            </div>

            <Checkbox
              label="Include attendance percentage in notifications"
              description="Add current attendance percentage to absence notifications"
              checked={localSettings?.includeAttendancePercentage}
              onChange={(e) => handleSettingChange('includeAttendancePercentage', e?.target?.checked)}
              disabled={!localSettings?.automationEnabled}
            />
          </div>
        </div>

        {/* Action Buttons */}
        {hasChanges && (
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={handleReset}
            >
              Reset Changes
            </Button>
            <Button
              variant="default"
              onClick={handleSave}
              iconName="Save"
              iconPosition="left"
            >
              Save Settings
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AutomationSettings;