'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { IUser } from '@/types/IUser';
import { FaGraduationCap, FaArrowUp } from 'react-icons/fa';
import { MdCalendarToday } from 'react-icons/md';
import ProfileCard from '@/components/ProfileCard';
import Swal from 'sweetalert2';

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'loading') return;

    if (status === 'unauthenticated') {
      router.push('/auth/signin');
      return;
    }

    if (session) {
      fetchUserData();
    }
  }, [session, status, router]);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/users/me');
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        throw new Error('Failed to fetch user data');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      Swal.fire('Error', 'Failed to load user data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    router.push('/profile');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base-200">
        <div className="flex flex-col items-center space-y-4">
          <div className="loading loading-spinner loading-lg text-primary"></div>
          <p className="text-lg">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base-200">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Profile Not Found</h1>
          <p className="mb-4">Unable to load your profile data.</p>
          <button
            className="btn btn-primary"
            onClick={fetchUserData}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Student Profile
          </h1>
          <p className="text-lg text-base-content/70">
            Welcome to your student profile dashboard
          </p>
        </div>

        {/* Profile Card */}
        <ProfileCard
          user={user}
          isOwner={true}
          onEdit={handleEdit}
        />

        {/* Quick Actions */}
        <div className="max-w-2xl mx-auto mt-8">
          <div className="card bg-base-100 shadow">
            <div className="card-body">
              <h3 className="card-title justify-center mb-4">Quick Actions</h3>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  className="btn btn-primary"
                  onClick={handleEdit}
                >
                  Edit Profile
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => router.push(`/u/${user._id}`)}
                >
                  View Public Profile
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    Swal.fire({
                      title: 'Sign Out',
                      text: 'Are you sure you want to sign out?',
                      icon: 'question',
                      showCancelButton: true,
                      confirmButtonColor: '#3085d6',
                      cancelButtonColor: '#d33',
                      confirmButtonText: 'Yes, sign out!'
                    }).then((result) => {
                      if (result.isConfirmed) {
                        router.push('/api/auth/signout');
                      }
                    });
                  }}
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-2xl mx-auto mt-8">
          <div className="stats shadow w-full">
            <div className="stat">
              <div className="stat-figure text-primary">
                <FaGraduationCap className="inline-block w-8 h-8" />
              </div>
              <div className="stat-title">Status</div>
              <div className="stat-value text-primary capitalize">{user.status || 'active'}</div>
              <div className="stat-desc">Student Account</div>
            </div>

            <div className="stat">
              <div className="stat-figure text-secondary">
                <FaArrowUp className="inline-block w-8 h-8" />
              </div>
              <div className="stat-title">Academic Year</div>
              <div className="stat-value text-secondary">{user.academicYear || 'N/A'}</div>
              <div className="stat-desc">Current Year</div>
            </div>

            <div className="stat">
              <div className="stat-figure text-accent">
                <MdCalendarToday className="inline-block w-8 h-8" />
              </div>
              <div className="stat-title">Member Since</div>
              <div className="stat-value text-accent">
                {new Date(user.createdAt).getFullYear()}
              </div>
              <div className="stat-desc">
                {new Date(user.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
