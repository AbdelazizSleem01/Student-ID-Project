import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function GET() {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const data = await request.json();

    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      { $set: data },
      { new: true }
    );

    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 });
  }
}


// أضف هذا إلى ملف route.ts الموجود

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    
    // Reset user data but keep the account
    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      { 
        $set: {
          faculty: '',
          major: '',
          university: '',
          universityId: '',
          academicYear: '',
          enrollmentDate: '',
          validUntil: '',
          linkedin: '',
          github: '',
          cvUrl: '',
          profileImage: '',
          documents: {
            nationalId: '',
            universityCard: '',
            certificates: [],
            schedule: '',
          }
        }
      },
      { new: true }
    );

    return NextResponse.json({ 
      message: 'Data reset successfully',
      user 
    });
  } catch (error) {
    return NextResponse.json({ error: 'Reset failed' }, { status: 500 });
  }
}