import { NextRequest, NextResponse } from 'next/server';

// Mock traffic sources data for static demo
const mockTrafficSources = [
  { source: 'Organic Search', value: 15420 },
  { source: 'Direct', value: 12350 },
  { source: 'Social Media', value: 8920 },
  { source: 'Referral', value: 6540 },
  { source: 'Email', value: 4320 },
];

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  // Return mock traffic sources data
  return NextResponse.json({ data: mockTrafficSources });
}
