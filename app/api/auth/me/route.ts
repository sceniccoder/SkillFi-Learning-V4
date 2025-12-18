import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';

export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    
    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    return handleError(error);
  }
}
