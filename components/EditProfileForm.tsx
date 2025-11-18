'use client';
import { useState } from 'react';
import { IUser } from '@/types/IUser';
import { 
  FaUpload, 
  FaSave, 
  FaTimes, 
  FaUser, 
  FaGraduationCap, 
  FaUniversity, 
  FaLink, 
  FaFileUpload,
  FaIdCard,
  FaFilePdf,
  FaImages,
  FaTrash,
  FaCalendarAlt,
  FaBook,
  FaIdBadge
} from 'react-icons/fa';
import { 
  MdSchool, 
  MdPerson, 
  MdWork, 
  MdEvent 
} from 'react-icons/md';
import { 
  SiLinkedin, 
  SiGithub 
} from 'react-icons/si';
import Swal from 'sweetalert2';

interface EditProfileFormProps {
  user: IUser;
  onSave: (data: Partial<IUser>) => void;
  onCancel: () => void;
}

export default function EditProfileForm({ user, onSave, onCancel }: EditProfileFormProps) {
  const [formData, setFormData] = useState<Partial<IUser>>({
    name: user.name,
    faculty: user.faculty,
    major: user.major,
    university: user.university,
    universityId: user.universityId,
    academicYear: user.academicYear,
    enrollmentDate: user.enrollmentDate,
    validUntil: user.validUntil,
    linkedin: user.linkedin,
    github: user.github,
    status: user.status,
    profileImage: user.profileImage,
    cvUrl: user.cvUrl,
    documents: user.documents || {}
  });
  
  const [uploading, setUploading] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('personal');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = async (file: File, field: string) => {
    if (!file) return;

    setUploading(field);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      if (response.ok) {
        const { url } = await response.json();

        if (field === 'profileImage') {
          setFormData(prev => ({ ...prev, profileImage: url }));
        } else if (field === 'certificates') {
          // Handle certificates array
          setFormData(prev => ({
            ...prev,
            documents: {
              ...prev.documents,
              certificates: [url]
            }
          }));
        } else {
          setFormData(prev => ({
            ...prev,
            documents: {
              ...prev.documents,
              [field]: url
            }
          }));
        }

        Swal.fire({
          icon: 'success',
          title: 'Upload Successful!',
          text: 'File uploaded successfully',
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Upload Failed',
        text: 'Failed to upload file, please try again',
      });
    } finally {
      setUploading(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleResetData = async () => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This will delete all your data! This action cannot be undone.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete everything!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        const response = await fetch('/api/users/me', {
          method: 'DELETE',
        });

        if (response.ok) {
          Swal.fire('Deleted!', 'All your data has been deleted successfully.', 'success');
          window.location.reload();
        } else {
          throw new Error('Reset failed');
        }
      } catch (error) {
        Swal.fire('Error!', 'Failed to delete data', 'error');
      }
    }
  };

  const sections = [
    { id: 'personal', name: 'Personal Information', icon: FaUser },
    { id: 'academic', name: 'Academic Information', icon: FaGraduationCap },
    { id: 'social', name: 'Social Links', icon: FaLink },
    { id: 'files', name: 'Files & Documents', icon: FaFileUpload },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <MdPerson className="text-primary" />
                    Full Name
                  </span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaUser className="text-primary" />
                    Status
                  </span>
                </label>
                <select
                  name="status"
                  value={formData.status || 'active'}
                  onChange={handleInputChange}
                  className="select select-bordered select-primary"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>

            {/* Profile Image Upload */}
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2">
                  <FaImages className="text-primary" />
                  Profile Image
                </span>
              </label>
              <div className="flex items-center gap-4">
                {formData.profileImage && (
                  <div className="avatar">
                    <div className="w-16 rounded-full ring ring-primary ring-offset-2">
                      <img src={formData.profileImage} alt="Profile" />
                    </div>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'profileImage')}
                  className="file-input file-input-primary file-input-bordered flex-1"
                  disabled={uploading === 'profileImage'}
                />
              </div>
              {uploading === 'profileImage' && (
                <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                  <span className="loading loading-spinner loading-sm"></span>
                  Uploading image...
                </div>
              )}
            </div>
          </div>
        );

      case 'academic':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaUniversity className="text-primary" />
                    University
                  </span>
                </label>
                <input
                  type="text"
                  name="university"
                  value={formData.university || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  placeholder="University name"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaIdBadge className="text-primary" />
                    University ID
                  </span>
                </label>
                <input
                  type="text"
                  name="universityId"
                  value={formData.universityId || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  placeholder="Student ID"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <MdSchool className="text-primary" />
                    Faculty
                  </span>
                </label>
                <input
                  type="text"
                  name="faculty"
                  value={formData.faculty || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  placeholder="Faculty name"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaBook className="text-primary" />
                    Major
                  </span>
                </label>
                <input
                  type="text"
                  name="major"
                  value={formData.major || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  placeholder="Field of study"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaCalendarAlt className="text-primary" />
                    Academic Year
                  </span>
                </label>
                <input
                  type="text"
                  name="academicYear"
                  value={formData.academicYear || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  placeholder="e.g., 2024/2025"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <MdEvent className="text-primary" />
                    Enrollment Date
                  </span>
                </label>
                <input
                  type="date"
                  name="enrollmentDate"
                  value={formData.enrollmentDate || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaCalendarAlt className="text-primary" />
                    Valid Until
                  </span>
                </label>
                <input
                  type="date"
                  name="validUntil"
                  value={formData.validUntil || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                />
              </div>
            </div>
          </div>
        );

      case 'social':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <SiLinkedin className="text-blue-600" />
                    LinkedIn URL
                  </span>
                </label>
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <SiGithub className="text-gray-800" />
                    GitHub URL
                  </span>
                </label>
                <input
                  type="url"
                  name="github"
                  value={formData.github || ''}
                  onChange={handleInputChange}
                  className="input input-bordered input-primary"
                  placeholder="https://github.com/username"
                />
              </div>
            </div>

            {/* CV URL */}
            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2">
                  <FaFilePdf className="text-red-500" />
                  CV/Resume URL
                </span>
              </label>
              <input
                type="url"
                name="cvUrl"
                value={formData.cvUrl || ''}
                onChange={handleInputChange}
                className="input input-bordered input-primary"
                placeholder="https://drive.google.com/your-cv-link"
              />
            </div>
          </div>
        );

      case 'files':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* National ID Upload */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaIdCard className="text-primary" />
                    National ID
                  </span>
                </label>
                {formData.documents?.nationalId ? (
                  <div
                    className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-4 transition-colors"
                    onClick={() => document.getElementById('nationalIdInput')?.click()}
                  >
                    <div className="flex items-center gap-3">
                      {formData.documents.nationalId.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                        <img
                          src={formData.documents.nationalId}
                          alt="National ID"
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <FaIdCard className="text-3xl text-primary" />
                      )}
                      <div>
                        <p className="font-medium">National ID</p>
                        <p className="text-sm text-base-content/70">Click to change</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-4 transition-colors text-center"
                    onClick={() => document.getElementById('nationalIdInput')?.click()}
                  >
                    <FaIdCard className="text-4xl text-base-content/50 mx-auto mb-2" />
                    <p className="text-base-content/70">Click to upload National ID</p>
                  </div>
                )}
                <input
                  id="nationalIdInput"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'nationalId')}
                  className="hidden"
                  disabled={uploading === 'nationalId'}
                />
                {uploading === 'nationalId' && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                    <span className="loading loading-spinner loading-sm"></span>
                    Uploading National ID...
                  </div>
                )}
              </div>

              {/* University Card Upload */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaUniversity className="text-primary" />
                    University Card
                  </span>
                </label>
                {formData.documents?.universityCard ? (
                  <div
                    className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-4 transition-colors"
                    onClick={() => document.getElementById('universityCardInput')?.click()}
                  >
                    <div className="flex items-center gap-3">
                      {formData.documents.universityCard.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                        <img
                          src={formData.documents.universityCard}
                          alt="University Card"
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <FaUniversity className="text-3xl text-primary" />
                      )}
                      <div>
                        <p className="font-medium">University Card</p>
                        <p className="text-sm text-base-content/70">Click to change</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-4 transition-colors text-center"
                    onClick={() => document.getElementById('universityCardInput')?.click()}
                  >
                    <FaUniversity className="text-4xl text-base-content/50 mx-auto mb-2" />
                    <p className="text-base-content/70">Click to upload University Card</p>
                  </div>
                )}
                <input
                  id="universityCardInput"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'universityCard')}
                  className="hidden"
                  disabled={uploading === 'universityCard'}
                />
                {uploading === 'universityCard' && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                    <span className="loading loading-spinner loading-sm"></span>
                    Uploading University Card...
                  </div>
                )}
              </div>

              {/* Schedule Upload */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <MdEvent className="text-primary" />
                    Schedule
                  </span>
                </label>
                {formData.documents?.schedule ? (
                  <div
                    className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-4 transition-colors"
                    onClick={() => document.getElementById('scheduleInput')?.click()}
                  >
                    <div className="flex items-center gap-3">
                      {formData.documents.schedule.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                        <img
                          src={formData.documents.schedule}
                          alt="Schedule"
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <MdEvent className="text-3xl text-primary" />
                      )}
                      <div>
                        <p className="font-medium">Schedule</p>
                        <p className="text-sm text-base-content/70">Click to change</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-4 transition-colors text-center"
                    onClick={() => document.getElementById('scheduleInput')?.click()}
                  >
                    <MdEvent className="text-4xl text-base-content/50 mx-auto mb-2" />
                    <p className="text-base-content/70">Click to upload Schedule</p>
                  </div>
                )}
                <input
                  id="scheduleInput"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'schedule')}
                  className="hidden"
                  disabled={uploading === 'schedule'}
                />
                {uploading === 'schedule' && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                    <span className="loading loading-spinner loading-sm"></span>
                    Uploading Schedule...
                  </div>
                )}
              </div>

              {/* Additional Certificates */}
              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FaGraduationCap className="text-primary" />
                    Additional Certificates
                  </span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Display existing certificates */}
                  {Array.isArray(formData.documents?.certificates) && formData.documents?.certificates.map((cert, index) => (
                    <div
                      key={index}
                      className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-3 transition-colors"
                      onClick={() => document.getElementById('certificatesInput')?.click()}
                    >
                      {cert.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                        <img
                          src={cert}
                          alt={`Certificate ${index + 1}`}
                          className="w-full h-16 object-cover rounded mb-2"
                        />
                      ) : (
                        <FaGraduationCap className="text-3xl text-primary mx-auto mb-2" />
                      )}
                      <p className="text-sm font-medium text-center">Certificate {index + 1}</p>
                      <p className="text-xs text-base-content/70 text-center">Click to change</p>
                    </div>
                  ))}
                  {/* Add new certificate placeholder */}
                  <div
                    className="card bg-base-100 border-2 border-dashed border-base-300 hover:border-primary cursor-pointer p-3 transition-colors text-center min-h-[88px] flex flex-col justify-center"
                    onClick={() => document.getElementById('certificatesInput')?.click()}
                  >
                    <FaGraduationCap className="text-4xl text-base-content/50 mx-auto mb-1" />
                    <p className="text-sm text-base-content/70">Add Certificate</p>
                  </div>
                </div>
                <input
                  id="certificatesInput"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'certificates')}
                  className="hidden"
                  disabled={uploading === 'certificates'}
                  multiple
                />
                {uploading === 'certificates' && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-primary">
                    <span className="loading loading-spinner loading-sm"></span>
                    Uploading Certificates...
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl w-full max-w-6xl mx-auto">
      <div className="card-body p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="card-title text-2xl text-primary mb-2">
              <FaUser className="text-primary" />
              Edit Profile
            </h2>
            <p className="text-base-content/70">Update your personal and academic information</p>
          </div>
          <button 
            className="btn btn-sm" 
            onClick={onCancel}
          >
            <FaTimes className="mr-2" />
            Cancel
          </button>
        </div>

        {/* Tabs Navigation - Mobile Friendly */}
        <div className="tabs tabs-boxed mb-6 lg:hidden">
          {sections.map((section) => {
            const IconComponent = section.icon;
            return (
              <button
                key={section.id}
                className={`tab ${activeSection === section.id ? 'tab-active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <IconComponent className="text-sm mr-1" />
                {section.name.split(' ')[0]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="hidden lg:block lg:w-64 flex-shrink-0">
            <div className="bg-base-200 rounded-lg p-4">
              <ul className="menu menu-vertical gap-2">
                {sections.map((section) => {
                  const IconComponent = section.icon;
                  return (
                    <li key={section.id}>
                      <button
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                          activeSection === section.id
                            ? 'bg-primary text-primary-content font-semibold'
                            : 'hover:bg-base-300'
                        }`}
                        onClick={() => setActiveSection(section.id)}
                      >
                        <IconComponent className="text-lg" />
                        <span>{section.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quick Actions */}
            <div className="mt-4 bg-base-200 rounded-lg p-4">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <FaTrash className="text-error" />
                Quick Actions
              </h3>
              <button
                className="btn btn-error btn-outline btn-sm w-full"
                onClick={handleResetData}
              >
                <FaTrash className="mr-2" />
                Reset All Data
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <form onSubmit={handleSubmit}>
              <div className="bg-base-100 rounded-lg p-4 md:p-6 border border-base-300">
                {renderSection()}
              </div>

              {/* Quick Actions - Mobile Visible */}
              <div className="lg:hidden mt-4 bg-base-200 rounded-lg p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <FaTrash className="text-error" />
                  Quick Actions
                </h3>
                <button
                  type="button"
                  className="btn btn-error btn-outline btn-sm w-full"
                  onClick={handleResetData}
                >
                  <FaTrash className="mr-2" />
                  Reset All Data
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-6 border-t border-base-300">
                <div className="text-sm text-base-content/70">
                  Fill in all required fields marked with *
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="btn "
                    onClick={onCancel}
                  >
                    <FaTimes className="mr-2" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={uploading !== null}
                  >
                    {uploading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <FaSave className="mr-2" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
