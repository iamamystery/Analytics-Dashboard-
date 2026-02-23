import { NextRequest, NextResponse } from 'next/server';
import { format, subDays } from 'date-fns';

// Mock activity data for static demo
const activityTypes = ['revenue', 'users', 'conversion', 'session'] as const;
const sources = ['Organic Search', 'Direct', 'Social Media', 'Referral', 'Email', 'Google Ads'];

function generateMockActivities(count: number = 10) {
  const activities = [];
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const type = activityTypes[Math.floor(Math.random() * activityTypes.length)];
    const source = sources[Math.floor(Math.random() * sources.length)];
    const timestamp = subDays(now, Math.random() * 2); // Last 48 hours
    
    let description = '';
    let value = 0;
    
    switch (type) {
      case 'revenue':
        value = Math.round(500 + Math.random() * 2000);
        description = `New revenue recorded from ${source}`;
        break;
      case 'users':
        value = Math.round(5 + Math.random() * 20);
        description = 'New user registration completed';
        break;
      case 'conversion':
        value = Math.round(1 + Math.random() * 5);
        description = `Conversion completed from ${source}`;
        break;
      case 'session':
        value = Math.round(10 + Math.random() * 50);
        description = `New session started from ${source}`;
        break;
    }
    
    activities.push({
      id: `activity-${i}`,
      type,
      description,
      value,
      timestamp: timestamp.toISOString(),
    });
  }
  
  return activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const activities = generateMockActivities(10);
  return NextResponse.json({ data: activities });
}

export async function POST() {
  return NextResponse.json({ message: 'Logged out successfully' });
}
