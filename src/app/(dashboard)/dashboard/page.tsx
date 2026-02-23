'use client';

import { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface KPIData {
  revenue: { current: number; previous: number; change: number };
  users: { current: number; previous: number; change: number };
  conversions: { current: number; previous: number; change: number };
  sessions: { current: number; previous: number; change: number };
}

const revenueData = [
  { name: 'Jan', value: 85000 },
  { name: 'Feb', value: 92000 },
  { name: 'Mar', value: 88000 },
  { name: 'Apr', value: 95000 },
  { name: 'May', value: 102000 },
  { name: 'Jun', value: 125400 },
];

const userData = [
  { name: 'Jan', users: 5200 },
  { name: 'Feb', users: 6100 },
  { name: 'Mar', users: 6800 },
  { name: 'Apr', users: 7500 },
  { name: 'May', users: 8100 },
  { name: 'Jun', users: 8500 },
];

const trafficData = [
  { name: 'Direct', value: 35, color: '#3b82f6' },
  { name: 'Social', value: 25, color: '#8b5cf6' },
  { name: 'Organic', value: 20, color: '#10b981' },
  { name: 'Referral', value: 15, color: '#f59e0b' },
  { name: 'Email', value: 5, color: '#ef4444' },
];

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
          
          {/* Charts Row 1 */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
            gap: '16px',
            marginBottom: '16px'
          }}>
            <div style={{ 
              backgroundColor: '#1e293b', 
              padding: '24px', 
              borderRadius: '12px',
              border: '1px solid #334155',
              minHeight: '350px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" tickFormatter={(val) => `$${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(val: number) => [`$${val.toLocaleString()}`, 'Revenue']}
                  />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div style={{ 
              backgroundColor: '#1e293b', 
              padding: '24px', 
              borderRadius: '12px',
              border: '1px solid #334155',
              minHeight: '350px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>User Growth</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={userData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(val: number) => [val.toLocaleString(), 'Users']}
                  />
                  <Bar dataKey="users" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Charts Row 2 */}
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
              minHeight: '350px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Traffic Sources</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={trafficData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {trafficData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(val: number, name: string) => [`${val}%`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginTop: '8px' }}>
                {trafficData.map((item) => (
                  <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: 12, height: 12, backgroundColor: item.color, borderRadius: '2px' }} />
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>{item.name} {item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div style={{ 
              backgroundColor: '#1e293b', 
              padding: '24px', 
              borderRadius: '12px',
              border: '1px solid #334155',
              minHeight: '350px'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Recent Activity</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { action: 'New user registered', time: '2 min ago', color: '#10b981' },
                  { action: 'Revenue increased by 12%', time: '15 min ago', color: '#3b82f6' },
                  { action: 'New order received', time: '32 min ago', color: '#8b5cf6' },
                  { action: 'Conversion rate updated', time: '1 hour ago', color: '#f59e0b' },
                  { action: 'Report generated', time: '2 hours ago', color: '#64748b' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', backgroundColor: '#0f172a', borderRadius: '8px' }}>
                    <div style={{ width: 8, height: 8, backgroundColor: item.color, borderRadius: '50%' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '14px', color: '#e2e8f0' }}>{item.action}</p>
                    </div>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
