'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { IUser } from '@/types/IUser';
import ProfileCard from '@/components/ProfileCard';
import Swal from 'sweetalert2';
import EditProfileForm from '@/components/EditProfileForm';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [user, setUser] = useState<IUser | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
      const data = await response.json();
      if (data.user) {
        setUser(data.user);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      Swal.fire('Error', 'Failed to load user data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (updatedData: Partial<IUser>) => {
    try {
      const response = await fetch('/api/users/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setIsEditing(false);
        Swal.fire('Success', 'Profile updated successfully!', 'success');
      } else {
        throw new Error('Update failed');
      }
    } catch (error) {
      Swal.fire('Error', 'Failed to update profile', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading loading-spinner loading-lg text-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4">
        {isEditing ? (
          <EditProfileForm
            user={user} 
            onSave={handleUpdate}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <ProfileCard 
            user={user} 
            isOwner={true}
            onEdit={() => setIsEditing(true)}
          />
        )}
      </div>
    </div>
  );
}