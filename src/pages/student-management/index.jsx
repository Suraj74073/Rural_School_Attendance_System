import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import StudentList from './components/StudentList';
import StudentProfile from './components/StudentProfile';
import AddStudentModal from './components/AddStudentModal';
import BulkActionModal from './components/BulkActionModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';

const StudentManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkModal, setBulkModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [bulkAction, setBulkAction] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [isCompactView, setIsCompactView] = useState(false);
  const [students, setStudents] = useState([]);

  // Mock student data
  useEffect(() => {
    const mockStudents = [
      {
        id: '1',
        name: 'Aarav Sharma',
        hindiName: 'आरव शर्मा',
        rollNumber: '001',
        class: '3',
        section: 'A',
        age: 8,
        dateOfBirth: '2016-03-15',
        gender: 'Male',
        address: 'Village Rajpur, Tehsil Sadar, District Hamirpur, HP 177001',
        fatherName: 'Rajesh Sharma',
        motherName: 'Priya Sharma',
        guardianName: '',
        parentContact: '9876543210',
        secondaryContact: '9876543211',
        email: 'rajesh.sharma@gmail.com',
        emergencyContact: '9876543212',
        admissionDate: '2023-04-01',
        status: 'Active',
        attendancePercentage: 92,
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face'
      },
      {
        id: '2',
        name: 'Kavya Patel',
        hindiName: 'काव्या पटेल',
        rollNumber: '002',
        class: '3',
        section: 'A',
        age: 8,
        dateOfBirth: '2016-07-22',
        gender: 'Female',
        address: 'Village Bharoli, Tehsil Nadaun, District Hamirpur, HP 177033',
        fatherName: 'Suresh Patel',
        motherName: 'Meera Patel',
        guardianName: '',
        parentContact: '9876543213',
        secondaryContact: '',
        email: '',
        emergencyContact: '9876543214',
        admissionDate: '2023-04-01',
        status: 'Active',
        attendancePercentage: 88,
        photo: 'https://images.unsplash.com/photo-1494790108755-2616c9c9b8d3?w=400&h=400&fit=crop&crop=face'
      },
      {
        id: '3',
        name: 'Arjun Singh',
        hindiName: 'अर्जुन सिंह',
        rollNumber: '003',
        class: '3',
        section: 'B',
        age: 9,
        dateOfBirth: '2015-11-08',
        gender: 'Male',
        address: 'Village Gasota, Tehsil Bhoranj, District Hamirpur, HP 177045',
        fatherName: 'Vikram Singh',
        motherName: 'Sunita Singh',
        guardianName: '',
        parentContact: '9876543215',
        secondaryContact: '9876543216',
        email: 'vikram.singh@yahoo.com',
        emergencyContact: '9876543217',
        admissionDate: '2023-04-01',
        status: 'Active',
        attendancePercentage: 76,
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
      },
      {
        id: '4',
        name: 'Ananya Gupta',
        hindiName: 'अनन्या गुप्ता',
        rollNumber: '004',
        class: '4',
        section: 'A',
        age: 9,
        dateOfBirth: '2015-12-03',
        gender: 'Female',
        address: 'Village Lambloo, Tehsil Sujanpur, District Hamirpur, HP 176110',
        fatherName: 'Amit Gupta',
        motherName: 'Ritu Gupta',
        guardianName: '',
        parentContact: '9876543218',
        secondaryContact: '',
        email: 'amit.gupta@gmail.com',
        emergencyContact: '9876543219',
        admissionDate: '2023-04-01',
        status: 'Active',
        attendancePercentage: 94,
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
      },
      {
        id: '5',
        name: 'Rohan Kumar',
        hindiName: 'रोहन कुमार',
        rollNumber: '005',
        class: '4',
        section: 'B',
        age: 10,
        dateOfBirth: '2014-09-18',
        gender: 'Male',
        address: 'Village Dhatwal, Tehsil Hamirpur, District Hamirpur, HP 177001',
        fatherName: 'Manoj Kumar',
        motherName: 'Kavita Kumar',
        guardianName: '',
        parentContact: '9876543220',
        secondaryContact: '9876543221',
        email: '',
        emergencyContact: '9876543222',
        admissionDate: '2023-04-01',
        status: 'Active',
        attendancePercentage: 82,
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
      },
      {
        id: '6',
        name: 'Ishita Thakur',
        hindiName: 'इशिता ठाकुर',
        rollNumber: '006',
        class: '5',
        section: 'A',
        age: 10,
        dateOfBirth: '2014-05-25',
        gender: 'Female',
        address: 'Village Bijhari, Tehsil Hamirpur, District Hamirpur, HP 177001',
        fatherName: 'Deepak Thakur',
        motherName: 'Pooja Thakur',
        guardianName: '',
        parentContact: '9876543223',
        secondaryContact: '',
        email: 'deepak.thakur@rediffmail.com',
        emergencyContact: '9876543224',
        admissionDate: '2023-04-01',
        status: 'Active',
        attendancePercentage: 90,
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face'
      },
      {
        id: '7',
        name: 'Karan Verma',
        hindiName: 'करन वर्मा',
        rollNumber: '007',
        class: '2',
        section: 'A',
        age: 7,
        dateOfBirth: '2017-01-12',
        gender: 'Male',
        address: 'Village Bhota, Tehsil Barsar, District Hamirpur, HP 177106',
        fatherName: 'Ravi Verma',
        motherName: 'Neha Verma',
        guardianName: '',
        parentContact: '9876543225',
        secondaryContact: '9876543226',
        email: 'ravi.verma@gmail.com',
        emergencyContact: '9876543227',
        admissionDate: '2023-04-01',
        status: 'Inactive',
        attendancePercentage: 65,
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
      },
      {
        id: '8',
        name: 'Diya Chauhan',
        hindiName: 'दिया चौहान',
        rollNumber: '008',
        class: '1',
        section: 'A',
        age: 6,
        dateOfBirth: '2018-04-30',
        gender: 'Female',
        address: 'Village Tikker, Tehsil Bhoranj, District Hamirpur, HP 177045',
        fatherName: 'Sanjay Chauhan',
        motherName: 'Rekha Chauhan',
        guardianName: '',
        parentContact: '9876543228',
        secondaryContact: '',
        email: '',
        emergencyContact: '9876543229',
        admissionDate: '2023-04-01',
        status: 'Active',
        attendancePercentage: 87,
        photo: 'https://images.unsplash.com/photo-1494790108755-2616c9c9b8d3?w=400&h=400&fit=crop&crop=face'
      }
    ];
    setStudents(mockStudents);
    // Set first student as selected by default
    setSelectedStudent(mockStudents?.[0]);
  }, []);

  const handleStudentView = (student) => {
    setSelectedStudent(student);
  };

  const handleStudentEdit = (student) => {
    setEditingStudent(student);
    setShowAddModal(true);
  };

  const handleStudentSave = (studentData) => {
    if (editingStudent) {
      // Update existing student
      setStudents(prev => prev?.map(s => s?.id === studentData?.id ? studentData : s));
      if (selectedStudent && selectedStudent?.id === studentData?.id) {
        setSelectedStudent(studentData);
      }
    } else {
      // Add new student
      setStudents(prev => [...prev, studentData]);
    }
    setEditingStudent(null);
  };

  const handleStudentDelete = (studentId) => {
    setStudents(prev => prev?.filter(s => s?.id !== studentId));
    if (selectedStudent && selectedStudent?.id === studentId) {
      setSelectedStudent(null);
    }
    setSelectedStudents(prev => prev?.filter(id => id !== studentId));
  };

  const handleBulkAction = (action, data = null) => {
    switch (action) {
      case 'delete':
        setStudents(prev => prev?.filter(s => !selectedStudents?.includes(s?.id)));
        if (selectedStudent && selectedStudents?.includes(selectedStudent?.id)) {
          setSelectedStudent(null);
        }
        break;
      case 'deactivate':
        setStudents(prev => prev?.map(s => 
          selectedStudents?.includes(s?.id) ? { ...s, status: 'Inactive' } : s
        ));
        break;
      case 'transfer':
        if (data && data?.class && data?.section) {
          setStudents(prev => prev?.map(s => 
            selectedStudents?.includes(s?.id) 
              ? { ...s, class: data?.class, section: data?.section } 
              : s
          ));
        }
        break;
    }
    setSelectedStudents([]);
  };

  const handleBulkActionClick = (action) => {
    setBulkAction(action);
    setBulkModal(true);
  };

  return (
    <>
      <Helmet>
        <title>Student Management - Rural School Attendance System</title>
        <meta name="description" content="Manage student profiles, photos, and records with comprehensive CRUD operations for rural school attendance system." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
        />
        <Header sidebarCollapsed={sidebarCollapsed} />
        
        <main className={`
          transition-all duration-300 ease-out pt-4
          ${sidebarCollapsed ? 'ml-16' : 'ml-60'}
          md:ml-60 lg:${sidebarCollapsed ? 'ml-16' : 'ml-60'}
          sm:ml-0 xs:ml-0
        `}>
          <div className="px-6 pb-6">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-heading font-semibold text-foreground">
                  Student Management
                </h1>
                <p className="text-muted-foreground font-caption mt-1">
                  Manage student profiles, photos, and academic records
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="Download"
                  size="sm"
                >
                  Export Data
                </Button>
                <Button
                  variant="default"
                  iconName="UserPlus"
                  onClick={() => setShowAddModal(true)}
                >
                  Add Student
                </Button>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
              {/* Student List */}
              <div className="lg:col-span-1 bg-card rounded-lg border border-border overflow-hidden">
                <StudentList
                  students={students}
                  selectedStudents={selectedStudents}
                  onStudentSelect={setSelectedStudents}
                  onStudentView={handleStudentView}
                  onStudentEdit={handleStudentEdit}
                  onBulkAction={handleBulkActionClick}
                  isCompactView={isCompactView}
                  onViewToggle={() => setIsCompactView(!isCompactView)}
                />
              </div>

              {/* Student Profile */}
              <div className="lg:col-span-2 bg-card rounded-lg border border-border overflow-hidden">
                <StudentProfile
                  student={selectedStudent}
                  onEdit={handleStudentEdit}
                  onDelete={(student) => {
                    setSelectedStudent(student);
                    setShowDeleteModal(true);
                  }}
                  onClose={() => setSelectedStudent(null)}
                />
              </div>
            </div>
          </div>
        </main>

        {/* Modals */}
        <AddStudentModal
          isOpen={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            setEditingStudent(null);
          }}
          onSave={handleStudentSave}
          editingStudent={editingStudent}
        />

        <BulkActionModal
          isOpen={showBulkModal}
          onClose={() => setBulkModal(false)}
          action={bulkAction}
          selectedStudents={selectedStudents}
          students={students}
          onConfirm={handleBulkAction}
        />

        <DeleteConfirmModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          student={selectedStudent}
          onConfirm={handleStudentDelete}
        />
      </div>
    </>
  );
};

export default StudentManagement;