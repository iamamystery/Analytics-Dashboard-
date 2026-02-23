'use client';

import { useState, useEffect } from 'react';
import { getAuthUser } from '@/lib/auth';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Get user data
    fetch('/api/auth/me').then(res => res.json()).then(data => {
      if (data.user) setUser(data.user);
    }).catch(() => {});
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a', color: 'white' }}>
      {/* Mobile Hamburger Button */}
      {isMobile && (
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: 'fixed',
            top: '16px',
            left: '16px',
            zIndex: 100,
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '8px',
            padding: '12px',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}
        >
          <span style={{ width: '20px', height: '2px', backgroundColor: 'white' }}></span>
          <span style={{ width: '20px', height: '2px', backgroundColor: 'white' }}></span>
          <span style={{ width: '20px', height: '2px', backgroundColor: 'white' }}></span>
        </button>
      )}

      {/* Sidebar */}
      <aside style={{ 
        width: isMobile ? (sidebarOpen ? '260px' : '0') : '260px',
        backgroundColor: '#1e293b', 
        padding: isMobile ? (sidebarOpen ? '24px' : '0') : '24px',
        borderRight: '1px solid #334155',
        position: isMobile ? 'fixed' : 'relative',
        left: 0,
        top: 0,
        height: '100vh',
        zIndex: 50,
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {(!isMobile || sidebarOpen) && (
          <>
            <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#3b82f6' }}>Analytics</h2>
              {isMobile && (
                <button 
                  onClick={() => setSidebarOpen(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    fontSize: '20px',
                    cursor: 'pointer'
                  }}
                >
                  ×
                </button>
              )}
            </div>
            
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <a href="/dashboard" onClick={() => isMobile && setSidebarOpen(false)} style={{ 
                padding: '12px 16px', 
                borderRadius: '8px', 
                backgroundColor: '#334155',
                color: 'white',
                textDecoration: 'none'
              }}>Dashboard</a>
              <a href="/analytics" onClick={() => isMobile && setSidebarOpen(false)} style={{ 
                padding: '12px 16px', 
                borderRadius: '8px',
                color: '#94a3b8',
                textDecoration: 'none'
              }}>Analytics</a>
              <a href="/reports" onClick={() => isMobile && setSidebarOpen(false)} style={{ 
                padding: '12px 16px', 
                borderRadius: '8px',
                color: '#94a3b8',
                textDecoration: 'none'
              }}>Reports</a>
              <a href="/settings" onClick={() => isMobile && setSidebarOpen(false)} style={{ 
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
          </>
        )}
      </aside>

      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 40
          }}
        />
      )}
      
      {/* Main Content */}
      <main style={{ 
        flex: 1, 
        padding: isMobile ? '32px 16px' : '32px', 
        overflow: 'auto',
        marginLeft: isMobile ? '0' : '0',
        marginTop: isMobile ? '60px' : '0'
      }}>
        {children}
      </main>
    </div>
  );
}
