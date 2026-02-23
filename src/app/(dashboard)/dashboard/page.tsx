'use client';

import { useEffect, useState } from 'react';

interface KPIData {
  revenue: { current: number; previous: number; change: number };
  users: { current: number; previous: number; change: number };
  conversions: { current: number; previous: number; change: number };
  sessions: { current: number; previous: number; change: number };
}

export default function DashboardPage() {
  const [kpiData, setKpiData] = useState<KPIData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics/kpi')
      .then(res => res.json())
      .then(data => {
        setKpiData(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>Dashboard Overview</h1>
      
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {/* KPI Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '16px',
            marginBottom: '32px'
          }}>
            {kpiData && (
              <>
                <div style={{ 
                  backgroundColor: '#1e293b', 
                  padding: '20px', 
                  borderRadius: '12px',
                  border: '1px solid #334155'
                }}>
                  <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Revenue</p>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>${formatNumber(kpiData.revenue.current)}</p>
                  <p style={{ color: kpiData.revenue.change >= 0 ? '#10b981' : '#ef4444', fontSize: '14px' }}>
                    {kpiData.revenue.change >= 0 ? '+' : ''}{kpiData.revenue.change}%
                  </p>
                </div>
                
                <div style={{ 
                  backgroundColor: '#1e293b', 
                  padding: '20px', 
                  borderRadius: '12px',
                  border: '1px solid #334155'
                }}>
                  <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Users</p>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{formatNumber(kpiData.users.current)}</p>
                  <p style={{ color: kpiData.users.change >= 0 ? '#10b981' : '#ef4444', fontSize: '14px' }}>
                    {kpiData.users.change >= 0 ? '+' : ''}{kpiData.users.change}%
                  </p>
                </div>
                
                <div style={{ 
                  backgroundColor: '#1e293b', 
                  padding: '20px', 
                  borderRadius: '12px',
                  border: '1px solid #334155'
                }}>
                  <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Conversions</p>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{formatNumber(kpiData.conversions.current)}</p>
                  <p style={{ color: kpiData.conversions.change >= 0 ? '#10b981' : '#ef4444', fontSize: '14px' }}>
                    {kpiData.conversions.change >= 0 ? '+' : ''}{kpiData.conversions.change}%
                  </p>
                </div>
                
                <div style={{ 
                  backgroundColor: '#1e293b', 
                  padding: '20px', 
                  borderRadius: '12px',
                  border: '1px solid #334155'
                }}>
                  <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>Sessions</p>
                  <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{formatNumber(kpiData.sessions.current)}</p>
                  <p style={{ color: kpiData.sessions.change >= 0 ? '#10b981' : '#ef4444', fontSize: '14px' }}>
                    {kpiData.sessions.change >= 0 ? '+' : ''}{kpiData.sessions.change}%
                  </p>
                </div>
              </>
            )}
          </div>
          
          {/* Charts */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '16px'
          }}>
            <div style={{ 
              backgroundColor: '#1e293b', 
              padding: '24px', 
              borderRadius: '12px',
              border: '1px solid #334155',
              minHeight: '300px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Revenue Chart</h3>
              <p style={{ color: '#64748b' }}>Chart data loaded from API</p>
            </div>
            
            <div style={{ 
              backgroundColor: '#1e293b', 
              padding: '24px', 
              borderRadius: '12px',
              border: '1px solid #334155',
              minHeight: '300px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>User Growth</h3>
              <p style={{ color: '#64748b' }}>Chart data loaded from API</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function KPICardsSkeleton() {
  return <div>Loading KPI...</div>;
}

function ChartSkeleton({ title }: { title: string }) {
  return <div>Loading {title}...</div>;
}
