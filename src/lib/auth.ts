import jwt, { SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'demo-secret-key-minimum-32-characters-long';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Mock user type
export type UserRole = 'ADMIN' | 'MANAGER' | 'VIEWER';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive?: boolean;
  settings?: {
    theme: string;
    language: string;
    timezone: string;
  };
}

// Token types
export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

// Mock users for static demo
const mockUsers: User[] = [
  {
    id: 'admin-001',
    email: 'admin@analytics.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'ADMIN',
    isActive: true,
    settings: { theme: 'dark', language: 'en', timezone: 'UTC' },
  },
  {
    id: 'manager-001',
    email: 'manager@analytics.com',
    firstName: 'Manager',
    lastName: 'User',
    role: 'MANAGER',
    isActive: true,
    settings: { theme: 'light', language: 'en', timezone: 'UTC' },
  },
  {
    id: 'viewer-001',
    email: 'viewer@analytics.com',
    firstName: 'Viewer',
    lastName: 'User',
    role: 'VIEWER',
    isActive: true,
    settings: { theme: 'system', language: 'en', timezone: 'UTC' },
  },
];

// Password utilities
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// JWT utilities
export function generateAccessToken(payload: Omit<TokenPayload, 'iat' | 'exp'>): string {
  const options: SignOptions = { expiresIn: JWT_EXPIRES_IN as SignOptions['expiresIn'] };
  return jwt.sign(payload, JWT_SECRET, options);
}

export function generateRefreshToken(userId: string): string {
  return jwt.sign({ userId, type: 'refresh' }, JWT_SECRET, { expiresIn: '30d' });
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}

// Cookie utilities
export async function setAuthCookies(accessToken: string, refreshToken?: string) {
  const cookieStore = await cookies();
  
  cookieStore.set('access_token', accessToken, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
  
  if (refreshToken) {
    cookieStore.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    });
  }
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();
  cookieStore.delete('access_token');
  cookieStore.delete('refresh_token');
}

// Authentication from request - mock for static demo
export async function getAuthUser(req?: NextRequest): Promise<User | null> {
  try {
    let token: string | undefined;
    
    if (req) {
      // API route context
      token = req.cookies.get('access_token')?.value;
    } else {
      // Server component context
      const cookieStore = await cookies();
      token = cookieStore.get('access_token')?.value;
    }
    
    if (!token) return null;
    
    // For static demo, check if it's a mock token
    if (token.startsWith('mock-jwt-token-')) {
      const userId = token.replace('mock-jwt-token-', '');
      const user = mockUsers.find(u => u.id === userId);
      return user || null;
    }
    
    // Try to verify as JWT
    try {
      const payload = verifyToken(token);
      const user = mockUsers.find(u => u.id === payload.userId);
      return user || null;
    } catch {
      return null;
    }
  } catch (error) {
    return null;
  }
}

// Role-based access control
export function requireRole(user: User | null, allowedRoles: UserRole[]): boolean {
  if (!user) return false;
  return allowedRoles.includes(user.role);
}

export function hasPermission(user: User | null, permission: string): boolean {
  if (!user) return false;
  
  const rolePermissions: Record<UserRole, string[]> = {
    ADMIN: ['*'], // Admin has all permissions
    MANAGER: [
      'dashboard:read',
      'dashboard:write',
      'reports:read',
      'reports:write',
      'reports:delete_own',
      'analytics:read',
      'data_sources:read',
      'data_sources:write',
      'profile:read',
      'profile:write',
    ],
    VIEWER: [
      'dashboard:read',
      'reports:read',
      'analytics:read',
      'profile:read',
    ],
  };
  
  const permissions = rolePermissions[user.role] || [];
  return permissions.includes('*') || permissions.includes(permission);
}

// Middleware helper
export async function requireAuth(req: NextRequest, allowedRoles?: UserRole[]) {
  const user = await getAuthUser(req);
  
  if (!user) {
    return {
      success: false,
      error: 'Unauthorized',
      status: 401,
    };
  }
  
  if (allowedRoles && !requireRole(user, allowedRoles)) {
    return {
      success: false,
      error: 'Forbidden - Insufficient permissions',
      status: 403,
    };
  }
  
  return {
    success: true,
    user,
  };
}

// Session management - mock for static demo
export async function createSession(userId: string, token: string) {
  // No-op for static demo
  return Promise.resolve();
}

export async function revokeSession(token: string) {
  // No-op for static demo
  return Promise.resolve();
}

export async function revokeAllUserSessions(userId: string) {
  // No-op for static demo
  return Promise.resolve();
}
