import { NextRequest, NextResponse } from 'next/server';
import { createUser, generateToken, getUserByEmail } from '@/lib/auth';
import { query } from '@/lib/db';
import { handleError } from '@/lib/middleware';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name, role, collegeId, company, position } = body;
    
    // Validation
    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: 'Email, password, name, and role are required' },
        { status: 400 }
      );
    }
    
    if (!['student', 'placement_cell', 'recruiter'].includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role' },
        { status: 400 }
      );
    }
    
    // Check if user exists
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }
    
    // Create user
    const user = await createUser(email, password, name, role);
    
    // Create role-specific record
    if (role === 'student' && collegeId) {
      await query(
        `INSERT INTO students (user_id, college_id, verified)
         VALUES ($1, $2, false)`,
        [user.id, collegeId]
      );
    } else if (role === 'placement_cell' && collegeId) {
      await query(
        `INSERT INTO placement_cells (user_id, college_id, position)
         VALUES ($1, $2, $3)`,
        [user.id, collegeId, position || 'Staff']
      );
    } else if (role === 'recruiter' && company) {
      await query(
        `INSERT INTO recruiters (user_id, company, position, verified)
         VALUES ($1, $2, $3, false)`,
        [user.id, company, position || 'Recruiter']
      );
    }
    
    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });
    
    // Remove password hash
    const { password_hash, ...userWithoutPassword } = user;
    
    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
      token,
    }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}
