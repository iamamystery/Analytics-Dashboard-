import { PrismaClient, UserRole, DataSourceType, ReportFormat, WidgetType, ReportStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { addDays, subDays, startOfDay } from 'date-fns';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...\n');

  // Create default users
  const adminPassword = await bcrypt.hash('admin123', 10);
  const managerPassword = await bcrypt.hash('manager123', 10);
  const viewerPassword = await bcrypt.hash('viewer123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@analytics.com' },
    update: {},
    create: {
      email: 'admin@analytics.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
      isActive: true,
      settings: {
        create: {
          theme: 'system',
          language: 'en',
          timezone: 'UTC',
          emailNotifications: true,
          reportNotifications: true,
        },
      },
    },
  });
  console.log('✅ Created admin user:', admin.email);

  const manager = await prisma.user.upsert({
    where: { email: 'manager@analytics.com' },
    update: {},
    create: {
      email: 'manager@analytics.com',
      password: managerPassword,
      firstName: 'Manager',
      lastName: 'User',
      role: UserRole.MANAGER,
      isActive: true,
      settings: {
        create: {
          theme: 'light',
          language: 'en',
          timezone: 'America/New_York',
        },
      },
    },
  });
  console.log('✅ Created manager user:', manager.email);

  const viewer = await prisma.user.upsert({
    where: { email: 'viewer@analytics.com' },
    update: {},
    create: {
      email: 'viewer@analytics.com',
      password: viewerPassword,
      firstName: 'Viewer',
      lastName: 'User',
      role: UserRole.VIEWER,
      isActive: true,
      settings: {
        create: {
          theme: 'dark',
          language: 'en',
          timezone: 'Europe/London',
        },
      },
    },
  });
  console.log('✅ Created viewer user:', viewer.email);

  // Create sample data sources
  const dataSource = await prisma.dataSource.create({
    data: {
      name: 'Demo Analytics Data',
      type: DataSourceType.MANUAL,
      description: 'Sample data source for demonstration',
      isActive: true,
      userId: admin.id,
    },
  });
  console.log('✅ Created data source:', dataSource.name);

  // Generate sample analytics data for the last 90 days
  const metricTypes = ['revenue', 'users', 'conversions', 'page_views', 'sessions'];
  const categories = ['electronics', 'clothing', 'home', 'sports', null];
  const sources = ['organic', 'paid', 'social', 'direct', 'referral'];

  const analyticsData = [];
  const today = new Date();

  for (let i = 90; i >= 0; i--) {
    const date = subDays(today, i);
    
    for (const metricType of metricTypes) {
      // Base value with some randomness
      let baseValue = 0;
      let variance = 0;
      
      switch (metricType) {
        case 'revenue':
          baseValue = 15000;
          variance = 5000;
          break;
        case 'users':
          baseValue = 500;
          variance = 150;
          break;
        case 'conversions':
          baseValue = 50;
          variance = 20;
          break;
        case 'page_views':
          baseValue = 3000;
          variance = 1000;
          break;
        case 'sessions':
          baseValue = 800;
          variance = 200;
          break;
      }

      // Add trend (slight growth over time)
      const trendFactor = 1 + ((90 - i) / 1000);
      
      // Add weekly seasonality
      const dayOfWeek = date.getDay();
      const weekendFactor = (dayOfWeek === 0 || dayOfWeek === 6) ? 0.7 : 1.1;
      
      const value = Math.round(
        (baseValue * trendFactor * weekendFactor) + 
        (Math.random() - 0.5) * variance
      );

      const category = metricType === 'revenue' ? categories[Math.floor(Math.random() * categories.length)] : null;
      const source = sources[Math.floor(Math.random() * sources.length)];

      analyticsData.push({
        metricType,
        value,
        category,
        source,
        timestamp: date,
        date: startOfDay(date),
        hour: Math.floor(Math.random() * 24),
        dataSourceId: dataSource.id,
        metadata: {
          region: ['US', 'EU', 'APAC'][Math.floor(Math.random() * 3)],
          device: ['desktop', 'mobile', 'tablet'][Math.floor(Math.random() * 3)],
        },
      });
    }
  }

  await prisma.analyticsData.createMany({
    data: analyticsData,
    skipDuplicates: true,
  });
  console.log(`✅ Created ${analyticsData.length} analytics data points`);

  // Create sample dashboard widgets for admin
  const widgets = [
    { name: 'Total Revenue', type: WidgetType.KPI_CARD, metricType: 'revenue', width: 3, height: 2, positionX: 0, positionY: 0 },
    { name: 'Active Users', type: WidgetType.KPI_CARD, metricType: 'users', width: 3, height: 2, positionX: 3, positionY: 0 },
    { name: 'Conversions', type: WidgetType.KPI_CARD, metricType: 'conversions', width: 3, height: 2, positionX: 6, positionY: 0 },
    { name: 'Sessions', type: WidgetType.KPI_CARD, metricType: 'sessions', width: 3, height: 2, positionX: 9, positionY: 0 },
    { name: 'Revenue Trend', type: WidgetType.LINE_CHART, metricType: 'revenue', width: 6, height: 4, positionX: 0, positionY: 2 },
    { name: 'User Growth', type: WidgetType.BAR_CHART, metricType: 'users', width: 6, height: 4, positionX: 6, positionY: 2 },
    { name: 'Traffic Sources', type: WidgetType.PIE_CHART, metricType: 'sessions', width: 4, height: 3, positionX: 0, positionY: 6 },
    { name: 'Category Performance', type: WidgetType.HEATMAP, metricType: 'revenue', width: 8, height: 3, positionX: 4, positionY: 6 },
  ];

  for (const widget of widgets) {
    await prisma.dashboardWidget.create({
      data: {
        ...widget,
        userId: admin.id,
        dateRange: '30d',
      },
    });
  }
  console.log(`✅ Created ${widgets.length} dashboard widgets`);

  // Create sample reports
  const reports = [
    {
      name: 'Monthly Revenue Report',
      description: 'Comprehensive revenue analysis for the past month',
      dateRangeStart: subDays(today, 30),
      dateRangeEnd: today,
      metrics: ['revenue', 'conversions'],
      dimensions: ['category', 'source'],
      format: ReportFormat.PDF,
      status: ReportStatus.COMPLETED,
      userId: admin.id,
      generatedAt: subDays(today, 1),
    },
    {
      name: 'Weekly User Analytics',
      description: 'User engagement and growth metrics',
      dateRangeStart: subDays(today, 7),
      dateRangeEnd: today,
      metrics: ['users', 'sessions', 'page_views'],
      dimensions: ['source'],
      format: ReportFormat.CSV,
      status: ReportStatus.COMPLETED,
      userId: manager.id,
      generatedAt: subDays(today, 1),
    },
  ];

  for (const report of reports) {
    await prisma.report.create({
      data: report,
    });
  }
  console.log(`✅ Created ${reports.length} sample reports`);

  console.log('\n🎉 Database seeding completed successfully!');
  console.log('\nDefault login credentials:');
  console.log('  Admin:   admin@analytics.com / admin123');
  console.log('  Manager: manager@analytics.com / manager123');
  console.log('  Viewer:  viewer@analytics.com / viewer123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
