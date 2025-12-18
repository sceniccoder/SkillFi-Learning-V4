// Middleware utilities for API routes
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getUserById } from './auth';
import type { User } from '@/types';

export interface AuthRequest extends NextRequest {
  user?: User;
}

// Authentication middleware
export async function withAuth(
  request: NextRequest,
  allowedRoles?: string[]
): Promise<{ user: User } | NextResponse> {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { error: 'Unauthorized - No token provided' },
      { status: 401 }
    );
  }
  
  const token = authHeader.substring(7);
  
  // Try to verify JWT token first
  try {
    const payload = verifyToken(token);
    
    if (payload) {
      const user = await getUserById(payload.userId);
      
      if (user) {
        // Check role if specified
        if (allowedRoles && !allowedRoles.includes(user.role)) {
          return NextResponse.json(
            { error: 'Forbidden - Insufficient permissions' },
            { status: 403 }
          );
        }
        
        return { user };
      }
    }
  } catch (error) {
    console.log('JWT verification failed, trying mock token');
  }
  
  // Fallback to mock token (base64 encoded user data)
  try {
    const decodedToken = JSON.parse(Buffer.from(token, 'base64').toString());
    
    const mockUser: User = {
      id: decodedToken.userId || 1,
      email: decodedToken.email || 'priya.sharma@dtu.ac.in',
      name: 'Priya Sharma',
      role: 'student',
      student_id: 'DTU2021001',
      created_at: new Date(),
      updated_at: new Date()
    };
    
    // Check role if specified
    if (allowedRoles && !allowedRoles.includes(mockUser.role)) {
      return NextResponse.json(
        { error: 'Forbidden - Insufficient permissions' },
        { status: 403 }
      );
    }
    
    return { user: mockUser };
  } catch (mockError) {
    return NextResponse.json(
      { error: 'Unauthorized - Invalid token' },
      { status: 401 }
    );
  }
}

// CORS middleware
export function withCORS(response: NextResponse): NextResponse {
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return response;
}

// Error handler
export function handleError(error: any): NextResponse {
  console.error('API Error:', error);
  
  const message = error?.message || 'Internal server error';
  const status = error?.status || 500;
  
  return NextResponse.json(
    { error: message },
    { status }
  );
}
