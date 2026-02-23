import { NextRequest, NextResponse } from 'next/server';
import { subDays, format } from 'date-fns';

// Generate mock revenue data for the last 30 days
function generateMockRevenueData(days: number = 30) {
  const data = [];
  const today = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = format(subDays(today, i), 'yyyy-MM-dd');
    // Generate realistic daily revenue between $2000-$5000
    const baseValue = 3000 + Math.random() * 2000;
    const weekendFactor = (new Date(date).getDay() === 0 || new Date(date).getDay() === 6) ? 0.7 : 1;
    const trendFactor = 1 + (days - i) * 0.005; // Slight upward trend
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
  
  const data = generateMockRevenueData(days);
  
  return NextResponse.json({ data });
}
