import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

export async function GET() {
  const session = await getServerSession();
  
  const response = NextResponse.redirect(`${process.env.NEXTAUTH_URL}/auth/signin`);
  
  response.cookies.set('next-auth.session-token', '', {
    maxAge: -1,
    path: '/',
  });
  
  response.cookies.set('__Secure-next-auth.session-token', '', {
    maxAge: -1,
    path: '/',
    secure: true,
  });

  return response;
}