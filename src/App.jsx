import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import WebformBuilder from './components/WebformBuilder';
import LeadsManager from './components/LeadsManager';
import PublicFormTester from './components/PublicFormTester';
import EmbedModal from './components/EmbedModal';
import Login from './components/Login';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Auth Session State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('sivacrm_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [tenants, setTenants] = useState([]);
  const [activeTenant, setActiveTenant] = useState(null);
  
  const [webforms, setWebforms] = useState([]);
  const [selectedForm, setSelectedForm] = useState(null);
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [embedFormModal, setEmbedFormModal] = useState(null);

  // Auth helper headers for API isolation
  const getAuthHeaders = () => {
    if (!currentUser) return {};
    return {
      'X-User-Role': currentUser.role,
      'X-User-Tenant-Id': currentUser.tenantId || '',
      'X-Tenant-Id': activeTenant?.id || currentUser.tenantId || 'tenant_acme'
    };
  };

  // Fetch registered tenants (Superadmin ONLY)
  const fetchTenants = async () => {
    if (!currentUser || currentUser.role !== 'superadmin') return;
    try {
      const res = await fetch('/api/tenants', { headers: getAuthHeaders() });
      const data = await res.json();
      if (data.success && data.tenants.length > 0) {
        setTenants(data.tenants);
        if (!activeTenant) {
          setActiveTenant(data.tenants[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching tenants:', err);
    }
  };

  // Fetch tenant-isolated CRM data
  const fetchTenantData = async () => {
    if (!currentUser) return;
    try {
      const headers = getAuthHeaders();
      const [formsRes, leadsRes, statsRes] = await Promise.all([
        fetch('/api/webforms', { headers }),
        fetch('/api/leads', { headers }),
        fetch('/api/analytics', { headers })
      ]);

      const formsData = await formsRes.json();
      const leadsData = await leadsRes.json();
      const statsData = await statsRes.json();

      if (formsData.success) {
        setWebforms(formsData.webforms);
        if (formsData.webforms.length > 0) {
          setSelectedForm(formsData.webforms[0]);
        } else {
          setSelectedForm(null);
        }
      }
      if (leadsData.success) {
        setLeads(leadsData.leads);
      }
      if (statsData.success) {
        setStats(statsData.stats);
      }
    } catch (err) {
      console.error('Error fetching tenant CRM data:', err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'superadmin') {
        fetchTenants();
      } else {
        // If tenant user, lock active tenant to their assigned tenantId
        setActiveTenant({ id: currentUser.tenantId, name: 'My Org' });
      }
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser && activeTenant) {
      fetchTenantData();
      const interval = setInterval(fetchTenantData, 8000);
      return () => clearInterval(interval);
    }
  }, [currentUser, activeTenant]);

  const handleLoginSuccess = (user) => {
    localStorage.setItem('sivacrm_user', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('sivacrm_user');
    setCurrentUser(null);
    setActiveTenant(null);
    setWebforms([]);
    setLeads([]);
    setStats(null);
    setActiveTab('dashboard');
  };

  const handleSwitchTenant = (tenantId) => {
    if (currentUser?.role !== 'superadmin') return;
    const t = tenants.find(item => item.id === tenantId);
    if (t) {
      setActiveTenant(t);
    }
  };

  const handleCreateTenant = async (name) => {
    if (currentUser?.role !== 'superadmin') return;
    try {
      const res = await fetch('/api/tenants', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...getAuthHeaders()
        },
        body: JSON.stringify({ name })
      });
      const data = await res.json();
      if (data.success) {
        await fetchTenants();
        setActiveTenant(data.tenant);
      }
    } catch (err) {
      console.error('Failed to create tenant:', err);
    }
  };

  const handleSaveForm = async (updatedForm) => {
    if (!currentUser) return;
    try {
      const isExisting = webforms.some(f => f.id === updatedForm.id);
      const url = isExisting ? `/api/webforms/${updatedForm.id}` : '/api/webforms';
      const method = isExisting ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          ...getAuthHeaders()
        },
        body: JSON.stringify(updatedForm)
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData();
        setSelectedForm(data.webform);
      }
    } catch (err) {
      console.error('Failed to save webform:', err);
    }
  };

  const handleCreateNewForm = async () => {
    if (!currentUser) return;
    try {
      const res = await fetch('/api/webforms', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...getAuthHeaders()
        },
        body: JSON.stringify({
          title: `Inbound Webform #${webforms.length + 1}`,
          description: 'Customize this form to capture website leads.'
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData();
        setSelectedForm(data.webform);
        setActiveTab('forms');
      }
    } catch (err) {
      console.error('Failed to create form:', err);
    }
  };

  const handleUpdateLead = async (leadId, props) => {
    if (!currentUser) return;
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          ...getAuthHeaders()
        },
        body: JSON.stringify(props)
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData();
      }
    } catch (err) {
      console.error('Failed to update lead:', err);
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!currentUser) return;
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData();
      }
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  // Render Login page if user session is not found
  if (!currentUser) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-light)' }}>
      {/* Sidebar with Session & switcher configuration */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onNewFormClick={handleCreateNewForm} 
        tenants={tenants}
        activeTenant={activeTenant}
        onSwitchTenant={handleSwitchTenant}
        onCreateTenant={handleCreateTenant}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Tenant Scoped Dashboard */}
      <main style={{ flexGrow: 1, minWidth: 0, overflowY: 'auto' }}>
        {activeTab === 'dashboard' && (
          <AnalyticsDashboard 
            stats={stats} 
            webforms={webforms} 
            onSelectForm={(form) => setSelectedForm(form)}
            onEmbedClick={(form) => setEmbedFormModal(form)}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'forms' && (
          selectedForm ? (
            <WebformBuilder 
              form={selectedForm} 
              webformsList={webforms}
              onSelectForm={(form) => setSelectedForm(form)}
              onSave={handleSaveForm}
              onEmbedClick={(form) => setEmbedFormModal(form)}
            />
          ) : (
            <div style={{ padding: '4rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem', color: '#0f172a' }}>
                No Webforms Found
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Create a webform to start capturing leads for this organization.
              </p>
              <button className="btn-primary" onClick={handleCreateNewForm}>+ Create First Webform</button>
            </div>
          )
        )}

        {activeTab === 'leads' && (
          <LeadsManager 
            leads={leads} 
            webforms={webforms}
            onUpdateLead={handleUpdateLead}
            onDeleteLead={handleDeleteLead}
          />
        )}

        {activeTab === 'tester' && (
          <PublicFormTester 
            webforms={webforms} 
            onLeadSubmitted={fetchTenantData}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Embed Code Modal */}
      {embedFormModal && (
        <EmbedModal 
          form={embedFormModal} 
          onClose={() => setEmbedFormModal(null)} 
        />
      )}
    </div>
  );
}
