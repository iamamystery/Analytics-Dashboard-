import { NextRequest, NextResponse } from 'next/server';
import { subDays } from 'date-fns';

// Mock KPI data for static demo
const mockKPIData = {
  revenue: {
    current: 125420,
    previous: 98450,
    change: 27.4,
  },
  users: {
    current: 8452,
    previous: 7234,
    change: 16.8,
  },
  conversions: {
    current: 3421,
    previous: 2890,
    change: 18.4,
  },
  sessions: {
    current: 45231,
    previous: 38921,
    change: 16.2,
  },
};

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  // Simulate auth check - in static demo, always authorized
  const authHeader = req.headers.get('authorization');
  
  // Return mock KPI data
  return NextResponse.json({ data: mockKPIData });
}
