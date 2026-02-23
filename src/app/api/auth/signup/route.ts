import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, email, password } = await req.json();

    // Validate input
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    // For static demo, always return success
    // In a real app, this would create a user in the database
    return NextResponse.json(
      { 
        message: 'Demo mode: Signup simulated successfully. Use one of the demo accounts to login:',
        demoAccounts: [
          { email: 'admin@analytics.com', password: 'admin123', role: 'ADMIN' },
          { email: 'manager@analytics.com', password: 'manager123', role: 'MANAGER' },
          { email: 'viewer@analytics.com', password: 'viewer123', role: 'VIEWER' },
        ],
        user: {
          id: 'new-user-' + Date.now(),
          email: email.toLowerCase().trim(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          role: 'VIEWER',
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
