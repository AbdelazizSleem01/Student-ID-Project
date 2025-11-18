import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { FaInfoCircle } from 'react-icons/fa';
import ProfileCard from '@/components/ProfileCard';

interface PublicProfilePageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getUserById(id: string) {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL}/api/users/${id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error('Failed to fetch user');
    }

    const data = await response.json();
    return data.user;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
}

export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    notFound();
  }

  const session = await getServerSession();
  const isOwner = session?.user?.email === user.email;

  return (
    <div className="min-h-screen bg-base-200 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Student Profile
          </h1>
          <p className="text-base-content/70">
            {user.university ? `${user.university} Student` : 'Student Profile'}
          </p>
        </div>

        {/* Profile Card */}
        <ProfileCard 
          user={user} 
          isOwner={isOwner}
        />

        {/* Public Notice */}
        {!isOwner && (
          <div className="max-w-2xl mx-auto mt-8">
            <div className="alert alert-info">
              <FaInfoCircle className="text-info shrink-0 w-6 h-6" />
              <span>This is a public profile view. Only the profile owner can edit this information.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
