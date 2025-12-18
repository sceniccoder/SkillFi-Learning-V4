import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { handleError } from '@/lib/middleware';

export async function GET(request: NextRequest) {
  try {
    const result = await query(
      'SELECT id, name, location, verified FROM colleges ORDER BY name'
    );
    
    return NextResponse.json({
      success: true,
      colleges: result.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}
