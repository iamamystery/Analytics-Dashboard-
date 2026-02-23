import { NextRequest, NextResponse } from 'next/server';
import { subDays, format } from 'date-fns';

// Generate mock user data for the last 30 days
function generateMockUserData(days: number = 30) {
  const data = [];
  const today = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = format(subDays(today, i), 'yyyy-MM-dd');
    // Generate realistic daily users between 100-300
    const baseValue = 180 + Math.random() * 120;
    const weekendFactor = (new Date(date).getDay() === 0 || new Date(date).getDay() === 6) ? 0.6 : 1;
    const trendFactor = 1 + (days - i) * 0.008; // Growth trend
    const value = Math.round(baseValue * weekendFactor * trendFactor);
    
    data.push({
      date,
      value,
    });
  }
  
  return data;
}

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const days = parseInt(searchParams.get('days') || '30');
  
  const data = generateMockUserData(days);
  
  return NextResponse.json({ data });
}
