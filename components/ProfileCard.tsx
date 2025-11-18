'use client';
import { useState } from 'react';
import { IUser } from '@/types/IUser';
import { FaLinkedin, FaGithub, FaFilePdf, FaEdit, FaIdCard, FaGraduationCap, FaBookOpen, FaUniversity, FaCheckCircle, FaTimesCircle, FaClock, FaCopy } from 'react-icons/fa';
import { MdEmail, MdSchool, MdCalendarToday } from 'react-icons/md';
import Swal from 'sweetalert2';

interface ProfileCardProps {
  user: IUser;
  isOwner?: boolean;
  onEdit?: () => void;
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active':
      return <FaCheckCircle className="text-green-500" />;
    case 'inactive':
      return <FaTimesCircle className="text-red-500" />;
    case 'pending':
      return <FaClock className="text-yellow-500" />;
    default:
      return <FaCheckCircle className="text-green-500" />;
  }
};

export default function ProfileCard({ user, isOwner = false, onEdit }: ProfileCardProps) {
  const [modalImage, setModalImage] = useState<string | null>(null);

  const copyProfileUrl = async () => {
    const profileUrl = `${window.location.origin}/u/${user._id}`;
    try {
      await navigator.clipboard.writeText(profileUrl);
      Swal.fire({
        icon: 'success',
        title: 'Copied!',
        text: 'Profile URL copied to clipboard',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = profileUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      Swal.fire({
        icon: 'success',
        title: 'Copied!',
        text: 'Profile URL copied to clipboard',
        timer: 2000,
        showConfirmButton: false
      });
    }
  };
  return (
    <div className="card bg-base-100 shadow-xl w-full max-w-2xl mx-auto">
      <div className="card-body">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="avatar">
              <div className="w-24 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                <img
                  src={user.profileImage || '/default-avatar.png'}
                  alt={user.name}
                />
              </div>
            </div>
            <div>
              <h1 className="text-lg md:text-2xl font-bold">{user.name}</h1>
              <div className="flex items-center gap-1 mt-2">
                {getStatusIcon(user.status || 'active')}
                <span className="capitalize text-sm font-medium">{user.status || 'active'}</span>
              </div>
            </div>
          </div>
          {isOwner && (
            <button className="btn btn-primary btn-sm md:btn-md" onClick={onEdit}>
              <FaEdit className="mr-2" />
              Edit
            </button>
          )}
        </div>

        {/* Personal Information */}
        <div className="divider"></div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <div className="flex items-center gap-2 input w-full bg-gray-50">
            <MdEmail className="text-primary" />
            <p>Email:</p>
            <span>{user.email}</span>
          </div>
          {user.university && (
            <div className="flex items-center gap-2 input w-full bg-gray-50">
              <MdSchool className="text-primary" />
              <p>University:</p>
              <span>{user.university}</span>
            </div>
          )}
          {user.faculty && (
            <div className="flex items-center gap-2 input w-full bg-gray-50">
              <FaGraduationCap className="text-primary" />
              <p>Faculty:</p>
              <span>{user.faculty}</span>
            </div>
          )}
          {user.major && (
            <div className="flex items-center gap-2 input w-full bg-gray-50">
              <FaBookOpen className="text-primary" />
              <p>Major:</p>
              <span>{user.major}</span>
            </div>
          )}
          {user.universityId && (
            <div className="flex items-center gap-2 input w-full bg-gray-50">
              <FaIdCard className="text-primary" />
              <p>University ID:</p>
              <span>{user.universityId}</span>
            </div>
          )}
          {user.academicYear && (
            <div className="flex items-center gap-2 input w-full bg-gray-50">
              <MdCalendarToday className="text-primary" />
              <p>Academic Year:</p>
              <span>{user.academicYear}</span>
            </div>
          )}
          <div className="flex items-center gap-2 input w-full bg-gray-50">
            {getStatusIcon(user.status || 'active')}
            <p>Member Since:</p>
            <span>{new Date(user.createdAt).toLocaleDateString('en-US')}</span>
          </div>
          {user.validUntil && (
            <div className="flex items-center gap-2 input w-full bg-gray-50">
              <MdCalendarToday className="text-primary" />
              <p>Valid Until:</p>
              <span>{new Date(user.validUntil).toLocaleDateString('en-US')}</span>
            </div>
          )}
        </div>

        {/* Social Links */}
        {(user.linkedin || user.github || user.cvUrl) && (
          <>
            <div className="divider"></div>
            <div className="flex flex-wrap gap-2 w-full justify-center">
              {user.linkedin && (
                <a href={user.linkedin} target="_blank" className="btn btn-outline border-gray-400">
                  <FaLinkedin className="text-blue-600" />
                  LinkedIn
                </a>
              )}
              {user.github && (
                <a href={user.github} target="_blank" className="btn btn-outline border-gray-400">
                  <FaGithub />
                  GitHub
                </a>
              )}
              {user.cvUrl && (
                user.cvUrl.match(/\.(pdf)$/i) || user.cvUrl.includes('pdf') ? (
                  <div className="btn btn-outline border-gray-400 cursor-pointer" onClick={() => window.open(user.cvUrl, '_blank')}>
                    <FaFilePdf className="text-red-500" />
                    CV
                  </div>
                ) : (
                  <a href={user.cvUrl} target="_blank" className="btn btn-outline border-gray-400">
                    <FaFilePdf className="text-red-500" />
                    CV
                  </a>
                )
              )}
            </div>
          </>
        )}

        {/* Documents Section */}
        {user.documents && (
          <>
            <div className="divider"></div>
            <h3 className="text-lg font-semibold">Official Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {user.documents.nationalId && (
                <div className="card bg-base-100 shadow-md">
                  <figure className="px-4 pt-4">
                    {(user.documents?.nationalId || '').match(/\.(pdf)$/i) ? (
                      <div className="w-full h-24 bg-gray-100 rounded-xl flex items-center justify-center cursor-pointer" onClick={() => window.open(user.documents?.nationalId, '_blank')}>
                        <FaFilePdf className="text-red-500 text-4xl" />
                      </div>
                    ) : (
                      <img
                        src={user.documents?.nationalId || ''}
                        alt="National ID"
                        className="rounded-xl h-24 w-full object-cover cursor-pointer"
                        onClick={() => setModalImage(user.documents?.nationalId || null)}
                      />
                    )}
                  </figure>
                  <div className="card-body items-center text-center p-2">
                    <h2 className="card-title text-sm">National ID</h2>
                  </div>
                </div>
              )}
              {user.documents.universityCard && (
                <div className="card bg-base-100 shadow-md">
                  <figure className="px-4 pt-4">
                    {user.documents.universityCard.match(/\.(pdf)$/i) ? (
                      <div className="w-full h-24 bg-gray-100 rounded-xl flex items-center justify-center cursor-pointer" onClick={() => window.open(user.documents?.universityCard, '_blank')}>
                        <FaFilePdf className="text-red-500 text-4xl" />
                      </div>
                    ) : (
                      <img
                        src={user.documents.universityCard}
                        alt="University Card"
                        className="rounded-xl h-24 w-full object-cover cursor-pointer"
                        onClick={() => setModalImage(user.documents?.universityCard || null)}
                      />
                    )}
                  </figure>
                  <div className="card-body items-center text-center p-2">
                    <h2 className="card-title text-sm">University Card</h2>
                  </div>
                </div>
              )}
              {user.documents.schedule && (
                <div className="card bg-base-100 shadow-md">
                  <figure className="px-4 pt-4">
                    {user.documents.schedule.match(/\.(pdf)$/i) ? (
                      <div className="w-full h-24 bg-gray-100 rounded-xl flex items-center justify-center cursor-pointer" onClick={() => window.open(user.documents?.schedule, '_blank')}>
                        <FaFilePdf className="text-red-500 text-4xl" />
                      </div>
                    ) : (
                      <img
                        src={user.documents.schedule}
                        alt="Schedule"
                        className="rounded-xl h-24 w-full object-cover cursor-pointer"
                        onClick={() => setModalImage(user.documents?.schedule || null)}
                      />
                    )}
                  </figure>
                  <div className="card-body items-center text-center p-2">
                    <h2 className="card-title text-sm">Schedule</h2>
                  </div>
                </div>
              )}
              {user.documents.certificates?.map((cert, index) => (
                <div key={index} className="card bg-base-100 shadow-md">
                  <figure className="px-4 pt-4">
                    {cert.match(/\.(pdf)$/i) ? (
                      <div className="w-full h-24 bg-gray-100 rounded-xl flex items-center justify-center cursor-pointer" onClick={() => window.open(cert, '_blank')}>
                        <FaFilePdf className="text-red-500 text-4xl" />
                      </div>
                    ) : (
                      <img
                        src={cert}
                        alt={`Certificate ${index + 1}`}
                        className="rounded-xl h-24 w-full object-cover cursor-pointer"
                        onClick={() => setModalImage(cert)}
                      />
                    )}
                  </figure>
                  <div className="card-body items-center text-center p-2">
                    <h2 className="card-title text-sm">Certificate {index + 1}</h2>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Copy Profile URL Button */}
        <div className="divider"></div>
        <div className="flex justify-center">
          <button className="btn btn-outline btn-primary" onClick={copyProfileUrl}>
            <FaCopy className="mr-2" />
            Copy Profile URL
          </button>
        </div>

        {/* Image Modal */}
        {modalImage && (
          <div className="modal modal-open">
            <div className="modal-box max-w-4xl">
              <form method="dialog">
                <button
                  className="btn btn-sm btn-circle absolute right-2 top-2"
                  onClick={() => setModalImage(null)}
                >
                  ✕
                </button>
              </form>
              <img
                src={modalImage}
                alt="Document"
                className="w-full h-auto object-contain"
              />
              <div className="modal-action">
                <button className="btn" onClick={() => setModalImage(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
