import { NextRequest, NextResponse } from 'next/server';

// Mock users for static demo
const mockUsers = [
  {
    id: 'admin-001',
    email: 'admin@analytics.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'ADMIN',
  },
  {
    id: 'manager-001',
    email: 'manager@analytics.com',
    password: 'manager123',
    firstName: 'Manager',
    lastName: 'User',
    role: 'MANAGER',
  },
  {
    id: 'viewer-001',
    email: 'viewer@analytics.com',
    password: 'viewer123',
    firstName: 'Viewer',
    lastName: 'User',
    role: 'VIEWER',
  },
];

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user in mock data
    const user = mockUsers.find(u => u.email === email.toLowerCase());

    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Create response with mock token
    const response = NextResponse.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      token: 'mock-jwt-token-' + user.id,
    });

    // Set mock cookie
    response.cookies.set('access_token', 'mock-jwt-token-' + user.id, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
