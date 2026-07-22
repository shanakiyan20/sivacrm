import React, { useState } from 'react';
import { FormInput, Users, PlusCircle, Sparkles, LayoutDashboard, Building2, X, ShieldCheck, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Sidebar({ activeTab, setActiveTab, onNewFormClick, tenants, activeTenant, onSwitchTenant, onCreateTenant, currentUser, onLogout }) {
  const [showTenantModal, setShowTenantModal] = useState(false);
  const [newTenantName, setNewTenantName] = useState('');

  const menuItems = [
    { id: 'dashboard', label: 'Overview & Intelligence', icon: LayoutDashboard },
    { id: 'forms', label: 'Webform Builder', icon: FormInput },
    { id: 'leads', label: 'Leads Pipeline', icon: Users },
    { id: 'tester', label: 'Live Form Sandbox', icon: Sparkles }
  ];

  const handleCreateTenantSubmit = async (e) => {
    e.preventDefault();
    if (!newTenantName.trim()) return;
    await onCreateTenant(newTenantName);
    setNewTenantName('');
    setShowTenantModal(false);
  };

  const isSuperadmin = currentUser?.role === 'superadmin';

  return (
    <aside style={{
      width: '270px',
      minWidth: '270px',
      height: '100vh',
      position: 'sticky',
      top: 0,
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '1.25rem 1rem',
      boxShadow: '2px 0 12px rgba(0,0,0,0.02)',
      zIndex: 40
    }}>
      <div>
        {/* Brand Header */}
        <div 
          style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0 0.5rem 1.25rem 0.5rem', borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }}
          onClick={() => setActiveTab('dashboard')}
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #4f46e5, #0284c7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(79, 70, 229, 0.25)'
          }}>
            <FormInput size={22} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '800', lineHeight: 1.1, color: '#0f172a' }}>
              Siva<span style={{ color: '#4f46e5' }}>CRM</span>
            </h1>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {isSuperadmin ? 'Superadmin Suite' : 'Tenant Account'}
            </p>
          </div>
        </div>

        {/* Current User Session Widget */}
        <div style={{ marginTop: '1rem', padding: '0.65rem 0.75rem', borderRadius: '10px', background: '#f8fafc', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#64748b' }}>
            <User size={15} style={{ margin: '0 auto' }} />
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {currentUser?.name || 'Loading user...'}
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
              Role: {currentUser?.role}
            </div>
          </div>
        </div>

        {/* Multi-Tenant Switcher Widget (Superadmin ONLY) */}
        {isSuperadmin && (
          <div style={{ marginTop: '1rem', padding: '0.75rem', borderRadius: '12px', background: '#f8fafc', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'flex', justifyBetween: 'space-between', alignItems: 'center' }}>
              <span>Global Org Switcher</span>
              <Building2 size={13} color="#4f46e5" />
            </div>
            
            <select 
              className="form-input" 
              style={{ fontSize: '0.85rem', padding: '0.45rem 0.65rem', background: '#ffffff', fontWeight: '600' }}
              value={activeTenant?.id || ''}
              onChange={(e) => {
                if (e.target.value === 'NEW_TENANT') {
                  setShowTenantModal(true);
                } else {
                  onSwitchTenant(e.target.value);
                }
              }}
            >
              {(tenants || []).map(t => (
                <option key={t.id} value={t.id}>{t.name} ({t.slug})</option>
              ))}
              <option value="NEW_TENANT">+ Create New Tenant...</option>
            </select>
          </div>
        )}

        {/* Navigation Menu */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '1.25rem' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', padding: '0 0.6rem 0.3rem 0.6rem', letterSpacing: '0.05em' }}>
            Navigation
          </div>

          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  width: '100%',
                  textAlign: 'left',
                  background: isActive ? 'rgba(79, 70, 229, 0.08)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                  transition: 'all 0.15s ease'
                }}
              >
                <Icon size={18} color={isActive ? 'var(--primary)' : '#64748b'} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Quick Action & Status Footer */}
      <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <Button className="w-full flex gap-2 mb-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-2.5 shadow-sm" onClick={onNewFormClick}>
          <PlusCircle size={17} /> Create Webform
        </Button>

        <Button variant="outline" className="w-full flex gap-2 text-rose-600 hover:bg-rose-50 hover:text-rose-700 border-slate-200 shadow-sm" onClick={onLogout}>
          <LogOut size={16} /> Logout
        </Button>
      </div>

      {/* CREATE NEW TENANT MODAL */}
      {showTenantModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '1rem'
        }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '1.75rem', background: '#ffffff', borderRadius: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Building2 size={18} color="#4f46e5" /> Create Tenant Organization
              </h3>
              <button className="btn-icon" onClick={() => setShowTenantModal(false)}><X size={16} /></button>
            </div>

            <form onSubmit={handleCreateTenantSubmit}>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">Organization / Tenant Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Acme Corp, Global Tech" 
                  required
                  value={newTenantName}
                  onChange={(e) => setNewTenantName(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowTenantModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">+ Add Tenant</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </aside>
  );
}
