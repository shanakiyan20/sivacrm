import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import WebformBuilder from './components/WebformBuilder';
import LeadsManager from './components/LeadsManager';
import PublicFormTester from './components/PublicFormTester';
import EmbedModal from './components/EmbedModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tenants, setTenants] = useState([]);
  const [activeTenant, setActiveTenant] = useState(null);
  
  const [webforms, setWebforms] = useState([]);
  const [selectedForm, setSelectedForm] = useState(null);
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [embedFormModal, setEmbedFormModal] = useState(null);

  // Fetch registered tenants list
  const fetchTenants = async () => {
    try {
      const res = await fetch('/api/tenants');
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
  const fetchTenantData = async (tenantId) => {
    if (!tenantId) return;
    try {
      const headers = { 'X-Tenant-Id': tenantId };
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
    fetchTenants();
  }, []);

  useEffect(() => {
    if (activeTenant) {
      fetchTenantData(activeTenant.id);
      const interval = setInterval(() => fetchTenantData(activeTenant.id), 8000);
      return () => clearInterval(interval);
    }
  }, [activeTenant]);

  const handleSwitchTenant = (tenantId) => {
    const t = tenants.find(item => item.id === tenantId);
    if (t) {
      setActiveTenant(t);
    }
  };

  const handleCreateTenant = async (name) => {
    try {
      const res = await fetch('/api/tenants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
    if (!activeTenant) return;
    try {
      const isExisting = webforms.some(f => f.id === updatedForm.id);
      const url = isExisting ? `/api/webforms/${updatedForm.id}` : '/api/webforms';
      const method = isExisting ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'X-Tenant-Id': activeTenant.id
        },
        body: JSON.stringify(updatedForm)
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData(activeTenant.id);
        setSelectedForm(data.webform);
      }
    } catch (err) {
      console.error('Failed to save webform:', err);
    }
  };

  const handleCreateNewForm = async () => {
    if (!activeTenant) return;
    try {
      const res = await fetch('/api/webforms', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'X-Tenant-Id': activeTenant.id
        },
        body: JSON.stringify({
          title: `${activeTenant.name} Lead Form #${webforms.length + 1}`,
          description: 'Customize this form to capture inbound website leads.'
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData(activeTenant.id);
        setSelectedForm(data.webform);
        setActiveTab('forms');
      }
    } catch (err) {
      console.error('Failed to create form:', err);
    }
  };

  const handleUpdateLead = async (leadId, props) => {
    if (!activeTenant) return;
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'X-Tenant-Id': activeTenant.id
        },
        body: JSON.stringify(props)
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData(activeTenant.id);
      }
    } catch (err) {
      console.error('Failed to update lead:', err);
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!activeTenant) return;
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'DELETE',
        headers: { 'X-Tenant-Id': activeTenant.id }
      });
      const data = await res.json();
      if (data.success) {
        fetchTenantData(activeTenant.id);
      }
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-light)' }}>
      {/* Sidebar with Multi-Tenant Switcher */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onNewFormClick={handleCreateNewForm} 
        tenants={tenants}
        activeTenant={activeTenant}
        onSwitchTenant={handleSwitchTenant}
        onCreateTenant={handleCreateTenant}
      />

      {/* Main Tenant Content */}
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
                No Webforms for {activeTenant?.name}
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Create a webform for this tenant organization to start capturing leads.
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
            onLeadSubmitted={() => activeTenant && fetchTenantData(activeTenant.id)}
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
