import { getAuthUser } from '@/lib/auth';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getAuthUser();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a', color: 'white' }}>
      {/* Simple Sidebar */}
      <aside style={{ 
        width: '260px', 
        backgroundColor: '#1e293b', 
        padding: '24px',
        borderRight: '1px solid #334155'
      }}>
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>Analytics</h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <a href="/dashboard" style={{ 
            padding: '12px 16px', 
            borderRadius: '8px', 
            backgroundColor: '#334155',
            color: 'white',
            textDecoration: 'none'
          }}>Dashboard</a>
          <a href="/analytics" style={{ 
            padding: '12px 16px', 
            borderRadius: '8px',
            color: '#94a3b8',
            textDecoration: 'none'
          }}>Analytics</a>
          <a href="/reports" style={{ 
            padding: '12px 16px', 
            borderRadius: '8px',
            color: '#94a3b8',
            textDecoration: 'none'
          }}>Reports</a>
          <a href="/settings" style={{ 
            padding: '12px 16px', 
            borderRadius: '8px',
            color: '#94a3b8',
            textDecoration: 'none'
          }}>Settings</a>
        </nav>
        
        {user && (
          <div style={{ marginTop: 'auto', paddingTop: '32px', borderTop: '1px solid #334155' }}>
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>{user.email}</p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>{user.role}</p>
          </div>
        )}
      </aside>
      
      {/* Main Content */}
      <main style={{ flex: 1, padding: '32px', overflow: 'auto' }}>
        {children}
      </main>
    </div>
  );
}
