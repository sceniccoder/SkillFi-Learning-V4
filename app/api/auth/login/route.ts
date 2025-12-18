import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser } from '@/lib/auth';
import { handleError } from '@/lib/middleware';

// Mock users for development (when database is not available)
const MOCK_USERS = [
  {
    id: 1,
    email: 'priya.sharma@dtu.ac.in',
    password: 'password123',
    name: 'Priya Sharma',
    role: 'student',
    student_id: 'DTU2021001'
  },
  {
    id: 2,
    email: 'admin@skillfi.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    student_id: null
  },
  {
    id: 3,
    email: 'placement@dtu.ac.in',
    password: 'placement123',
    name: 'DTU Placement Cell',
    role: 'placement_cell',
    student_id: null
  }
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;
    
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }
    
    // Try database authentication first
    try {
      const result = await authenticateUser(email, password);
      
      if (result) {
        return NextResponse.json({
          success: true,
          user: result.user,
          token: result.token,
        });
      }
    } catch (dbError) {
      console.log('Database unavailable, using mock authentication');
    }
    
    // Fallback to mock authentication
    const mockUser = MOCK_USERS.find(u => u.email === email && u.password === password);
    
    if (!mockUser) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }
    
    // Generate a simple mock token
    const token = Buffer.from(JSON.stringify({ userId: mockUser.id, email: mockUser.email })).toString('base64');
    
    const { password: _, ...userWithoutPassword } = mockUser;
    
    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    return handleError(error);
  }
}
