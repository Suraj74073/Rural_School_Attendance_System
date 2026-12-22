import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AddStudentModal = ({ isOpen, onClose, onSave, editingStudent = null }) => {
  const [formData, setFormData] = useState({
    name: editingStudent?.name || '',
    hindiName: editingStudent?.hindiName || '',
    rollNumber: editingStudent?.rollNumber || '',
    class: editingStudent?.class || '',
    section: editingStudent?.section || '',
    dateOfBirth: editingStudent?.dateOfBirth || '',
    gender: editingStudent?.gender || '',
    address: editingStudent?.address || '',
    fatherName: editingStudent?.fatherName || '',
    motherName: editingStudent?.motherName || '',
    guardianName: editingStudent?.guardianName || '',
    parentContact: editingStudent?.parentContact || '',
    secondaryContact: editingStudent?.secondaryContact || '',
    email: editingStudent?.email || '',
    emergencyContact: editingStudent?.emergencyContact || '',
    admissionDate: editingStudent?.admissionDate || '',
    status: editingStudent?.status || 'Active'
  });

  const [photo, setPhoto] = useState(editingStudent?.photo || null);
  const [showCamera, setShowCamera] = useState(false);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const classOptions = [
    { value: '1', label: 'Class 1' },
    { value: '2', label: 'Class 2' },
    { value: '3', label: 'Class 3' },
    { value: '4', label: 'Class 4' },
    { value: '5', label: 'Class 5' }
  ];

  const sectionOptions = [
    { value: 'A', label: 'Section A' },
    { value: 'B', label: 'Section B' },
    { value: 'C', label: 'Section C' }
  ];

  const genderOptions = [
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' }
  ];

  const statusOptions = [
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhoto(e?.target?.result);
      };
      reader?.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({ 
        video: { facingMode: 'user' } 
      });
      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
        setShowCamera(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please upload a photo instead.');
    }
  };

  const capturePhoto = () => {
    if (videoRef?.current && canvasRef?.current) {
      const canvas = canvasRef?.current;
      const video = videoRef?.current;
      const context = canvas?.getContext('2d');
      
      canvas.width = video?.videoWidth;
      canvas.height = video?.videoHeight;
      context?.drawImage(video, 0, 0);
      
      const photoDataUrl = canvas?.toDataURL('image/jpeg');
      setPhoto(photoDataUrl);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (videoRef?.current && videoRef?.current?.srcObject) {
      const tracks = videoRef?.current?.srcObject?.getTracks();
      tracks?.forEach(track => track?.stop());
      videoRef.current.srcObject = null;
    }
    setShowCamera(false);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) newErrors.name = 'Name is required';
    if (!formData?.rollNumber?.trim()) newErrors.rollNumber = 'Roll number is required';
    if (!formData?.class) newErrors.class = 'Class is required';
    if (!formData?.section) newErrors.section = 'Section is required';
    if (!formData?.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData?.gender) newErrors.gender = 'Gender is required';
    if (!formData?.fatherName?.trim()) newErrors.fatherName = 'Father\'s name is required';
    if (!formData?.motherName?.trim()) newErrors.motherName = 'Mother\'s name is required';
    if (!formData?.parentContact?.trim()) newErrors.parentContact = 'Parent contact is required';
    if (!formData?.emergencyContact?.trim()) newErrors.emergencyContact = 'Emergency contact is required';
    if (!formData?.address?.trim()) newErrors.address = 'Address is required';
    if (!formData?.admissionDate) newErrors.admissionDate = 'Admission date is required';

    // Validate phone numbers
    const phoneRegex = /^[6-9]\d{9}$/;
    if (formData?.parentContact && !phoneRegex?.test(formData?.parentContact)) {
      newErrors.parentContact = 'Enter valid 10-digit mobile number';
    }
    if (formData?.emergencyContact && !phoneRegex?.test(formData?.emergencyContact)) {
      newErrors.emergencyContact = 'Enter valid 10-digit mobile number';
    }

    // Validate email if provided
    if (formData?.email && !/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Enter valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      const studentData = {
        ...formData,
        photo: photo || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
        id: editingStudent?.id || Date.now()?.toString(),
        age: new Date()?.getFullYear() - new Date(formData.dateOfBirth)?.getFullYear(),
        attendancePercentage: editingStudent?.attendancePercentage || 90
      };
      onSave(studentData);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[1200] flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elevation-4 w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            {editingStudent ? 'Edit Student' : 'Add New Student'}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <div className="flex-1 overflow-auto p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Photo Section */}
              <div className="space-y-4">
                <h3 className="font-heading font-medium text-foreground">Student Photo</h3>
                
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative">
                    {photo ? (
                      <Image
                        src={photo}
                        alt="Student photo"
                        className="w-32 h-32 rounded-lg object-cover border-2 border-border"
                      />
                    ) : (
                      <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                        <Icon name="User" size={32} className="text-muted-foreground" />
                      </div>
                    )}
                    {photo && (
                      <button
                        type="button"
                        onClick={() => setPhoto(null)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-error rounded-full flex items-center justify-center"
                      >
                        <Icon name="X" size={12} color="white" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col space-y-2 w-full">
                    <Button
                      type="button"
                      variant="outline"
                      iconName="Camera"
                      onClick={startCamera}
                      fullWidth
                    >
                      Take Photo
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      iconName="Upload"
                      onClick={() => fileInputRef?.current?.click()}
                      fullWidth
                    >
                      Upload Photo
                    </Button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>

                {/* Camera Modal */}
                {showCamera && (
                  <div className="fixed inset-0 bg-black bg-opacity-75 z-[1300] flex items-center justify-center">
                    <div className="bg-card rounded-lg p-6 max-w-md w-full mx-4">
                      <div className="text-center mb-4">
                        <h3 className="font-heading font-medium text-foreground mb-2">
                          Capture Student Photo
                        </h3>
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          className="w-full rounded-lg"
                        />
                        <canvas ref={canvasRef} className="hidden" />
                      </div>
                      <div className="flex space-x-3">
                        <Button
                          type="button"
                          variant="primary"
                          iconName="Camera"
                          onClick={capturePhoto}
                          fullWidth
                        >
                          Capture
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={stopCamera}
                          fullWidth
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="font-heading font-medium text-foreground">Personal Information</h3>
                
                <Input
                  label="Full Name *"
                  type="text"
                  value={formData?.name}
                  onChange={(e) => handleInputChange('name', e?.target?.value)}
                  error={errors?.name}
                  placeholder="Enter student's full name"
                />

                <Input
                  label="Hindi Name"
                  type="text"
                  value={formData?.hindiName}
                  onChange={(e) => handleInputChange('hindiName', e?.target?.value)}
                  placeholder="हिंदी में नाम"
                />

                <div className="grid grid-cols-2 gap-3">
                  <Select
                    label="Class *"
                    options={classOptions}
                    value={formData?.class}
                    onChange={(value) => handleInputChange('class', value)}
                    error={errors?.class}
                  />
                  <Select
                    label="Section *"
                    options={sectionOptions}
                    value={formData?.section}
                    onChange={(value) => handleInputChange('section', value)}
                    error={errors?.section}
                  />
                </div>

                <Input
                  label="Roll Number *"
                  type="text"
                  value={formData?.rollNumber}
                  onChange={(e) => handleInputChange('rollNumber', e?.target?.value)}
                  error={errors?.rollNumber}
                  placeholder="Enter roll number"
                />

                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="Date of Birth *"
                    type="date"
                    value={formData?.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e?.target?.value)}
                    error={errors?.dateOfBirth}
                  />
                  <Select
                    label="Gender *"
                    options={genderOptions}
                    value={formData?.gender}
                    onChange={(value) => handleInputChange('gender', value)}
                    error={errors?.gender}
                  />
                </div>

                <Input
                  label="Address *"
                  type="text"
                  value={formData?.address}
                  onChange={(e) => handleInputChange('address', e?.target?.value)}
                  error={errors?.address}
                  placeholder="Enter complete address"
                />

                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="Admission Date *"
                    type="date"
                    value={formData?.admissionDate}
                    onChange={(e) => handleInputChange('admissionDate', e?.target?.value)}
                    error={errors?.admissionDate}
                  />
                  <Select
                    label="Status"
                    options={statusOptions}
                    value={formData?.status}
                    onChange={(value) => handleInputChange('status', value)}
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="font-heading font-medium text-foreground">Contact Information</h3>
                
                <Input
                  label="Father's Name *"
                  type="text"
                  value={formData?.fatherName}
                  onChange={(e) => handleInputChange('fatherName', e?.target?.value)}
                  error={errors?.fatherName}
                  placeholder="Enter father's name"
                />

                <Input
                  label="Mother's Name *"
                  type="text"
                  value={formData?.motherName}
                  onChange={(e) => handleInputChange('motherName', e?.target?.value)}
                  error={errors?.motherName}
                  placeholder="Enter mother's name"
                />

                <Input
                  label="Guardian Name"
                  type="text"
                  value={formData?.guardianName}
                  onChange={(e) => handleInputChange('guardianName', e?.target?.value)}
                  placeholder="If different from parents"
                />

                <Input
                  label="Primary Contact *"
                  type="tel"
                  value={formData?.parentContact}
                  onChange={(e) => handleInputChange('parentContact', e?.target?.value)}
                  error={errors?.parentContact}
                  placeholder="10-digit mobile number"
                />

                <Input
                  label="Secondary Contact"
                  type="tel"
                  value={formData?.secondaryContact}
                  onChange={(e) => handleInputChange('secondaryContact', e?.target?.value)}
                  placeholder="Alternative contact number"
                />

                <Input
                  label="Email Address"
                  type="email"
                  value={formData?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  error={errors?.email}
                  placeholder="parent@example.com"
                />

                <Input
                  label="Emergency Contact *"
                  type="tel"
                  value={formData?.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e?.target?.value)}
                  error={errors?.emergencyContact}
                  placeholder="Emergency contact number"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              iconName="Save"
            >
              {editingStudent ? 'Update Student' : 'Add Student'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;