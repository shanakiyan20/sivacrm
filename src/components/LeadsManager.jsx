import React, { useState } from 'react';
import { Users, Search, Kanban, Table, Trash2, Mail, Phone, Building, Calendar, X } from 'lucide-react';

const STAGES = ['New Lead', 'Contacted', 'Qualified', 'Won', 'Lost'];

export default function LeadsManager({ leads, onUpdateLead, onDeleteLead, webforms }) {
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'table'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStage, setFilterStage] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStage = filterStage === 'all' || lead.status === filterStage;
    return matchesSearch && matchesStage;
  });

  const getBadgeClass = (status) => {
    switch(status) {
      case 'New Lead': return 'badge-new';
      case 'Contacted': return 'badge-contacted';
      case 'Qualified': return 'badge-qualified';
      case 'Won': return 'badge-won';
      case 'Lost': return 'badge-lost';
      default: return 'badge-new';
    }
  };

  const handleStageChange = async (leadId, newStatus) => {
    await onUpdateLead(leadId, { status: newStatus });
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '2rem' }}>
      
      {/* Header Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>Leads Pipeline & Capture Management</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Track and process inbound website leads automatically captured into SivaCRM.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* Search Input */}
          <div style={{ position: 'relative', width: '220px' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search leads..." 
              style={{ paddingLeft: '2.2rem', fontSize: '0.85rem' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter Stage */}
          <select 
            className="form-input" 
            style={{ width: '150px', fontSize: '0.85rem' }}
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
          >
            <option value="all">All Stages</option>
            {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {/* View Mode Switcher */}
          <div style={{ display: 'flex', background: '#f1f5f9', padding: '0.2rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <button 
              className="btn-icon" 
              style={{ width: '32px', height: '32px', background: viewMode === 'kanban' ? '#ffffff' : 'transparent', color: viewMode === 'kanban' ? 'var(--primary)' : 'var(--text-muted)', boxShadow: viewMode === 'kanban' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}
              onClick={() => setViewMode('kanban')}
              title="Kanban Board View"
            >
              <Kanban size={16} />
            </button>
            <button 
              className="btn-icon" 
              style={{ width: '32px', height: '32px', background: viewMode === 'table' ? '#ffffff' : 'transparent', color: viewMode === 'table' ? 'var(--primary)' : 'var(--text-muted)', boxShadow: viewMode === 'table' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}
              onClick={() => setViewMode('table')}
              title="Table Data View"
            >
              <Table size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* KANBAN BOARD VIEW */}
      {viewMode === 'kanban' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', minHeight: '600px', overflowX: 'auto' }}>
          {STAGES.map(stage => {
            const stageLeads = filteredLeads.filter(l => l.status === stage);
            const totalStageValue = stageLeads.reduce((sum, l) => sum + (l.value || 0), 0);

            return (
              <div key={stage} style={{ padding: '1rem', borderRadius: '14px', background: '#f1f5f9', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
                
                {/* Stage Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid #cbd5e1' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span className={`badge ${getBadgeClass(stage)}`}>{stage}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '700' }}>({stageLeads.length})</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                    ${totalStageValue.toLocaleString()}
                  </span>
                </div>

                {/* Lead Cards List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
                  {stageLeads.length === 0 ? (
                    <div style={{ padding: '2rem 0.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.78rem', fontStyle: 'italic' }}>
                      No leads in stage
                    </div>
                  ) : (
                    stageLeads.map(lead => (
                      <div 
                        key={lead.id} 
                        style={{
                          padding: '1rem',
                          borderRadius: '10px',
                          background: '#ffffff',
                          border: '1px solid #e2e8f0',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                        }}
                        onClick={() => setSelectedLead(lead)}
                      >
                        <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0f172a', marginBottom: '0.2rem' }}>
                          {lead.name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <Building size={13} color="#0284c7" /> {lead.company || 'Individual Lead'}
                        </div>

                        <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.65rem' }}>
                          Form: <span style={{ color: '#0f172a', fontWeight: '500' }}>{lead.formTitle || lead.formId}</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid #f1f5f9', fontSize: '0.75rem' }}>
                          <span style={{ fontWeight: '700', color: '#047857' }}>${(lead.value || 0).toLocaleString()}</span>
                          <span style={{ color: 'var(--text-muted)' }}>{new Date(lead.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* TABLE DATA VIEW */}
      {viewMode === 'table' && (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.75rem' }}>Lead Name</th>
                  <th style={{ padding: '0.75rem' }}>Email & Phone</th>
                  <th style={{ padding: '0.75rem' }}>Company</th>
                  <th style={{ padding: '0.75rem' }}>Source Webform</th>
                  <th style={{ padding: '0.75rem' }}>Status Stage</th>
                  <th style={{ padding: '0.75rem' }}>Value</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map(lead => (
                  <tr key={lead.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.85rem 0.75rem', fontWeight: '600', color: '#0f172a' }}>{lead.name}</td>
                    <td style={{ padding: '0.85rem 0.75rem' }}>
                      <div style={{ fontSize: '0.82rem', color: '#334155' }}>{lead.email}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{lead.phone || 'N/A'}</div>
                    </td>
                    <td style={{ padding: '0.85rem 0.75rem', color: 'var(--text-muted)' }}>{lead.company || '-'}</td>
                    <td style={{ padding: '0.85rem 0.75rem', fontSize: '0.8rem', color: '#64748b' }}>{lead.formTitle}</td>
                    <td style={{ padding: '0.85rem 0.75rem' }}>
                      <select 
                        className={`badge ${getBadgeClass(lead.status)}`}
                        style={{ border: 'none', background: 'transparent', cursor: 'pointer', outline: 'none' }}
                        value={lead.status}
                        onChange={(e) => handleStageChange(lead.id, e.target.value)}
                      >
                        {STAGES.map(s => <option key={s} value={s} style={{ background: '#fff', color: '#0f172a' }}>{s}</option>)}
                      </select>
                    </td>
                    <td style={{ padding: '0.85rem 0.75rem', fontWeight: '700', color: '#047857' }}>${(lead.value || 0).toLocaleString()}</td>
                    <td style={{ padding: '0.85rem 0.75rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                        <button className="btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }} onClick={() => setSelectedLead(lead)}>
                          Details
                        </button>
                        <button className="btn-icon" style={{ width: '28px', height: '28px', color: '#ef4444' }} onClick={() => onDeleteLead(lead.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* LEAD DETAILS MODAL */}
      {selectedLead && (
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
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '580px', padding: '2rem', background: '#ffffff', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className={`badge ${getBadgeClass(selectedLead.status)}`} style={{ marginBottom: '0.5rem' }}>
                  {selectedLead.status}
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>{selectedLead.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>ID: {selectedLead.id}</p>
              </div>
              <button className="btn-icon" onClick={() => setSelectedLead(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Mail size={13} /> Email</div>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem', color: '#0f172a' }}>{selectedLead.email}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Phone size={13} /> Phone</div>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem', color: '#0f172a' }}>{selectedLead.phone || 'Not provided'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Building size={13} /> Company</div>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem', color: '#0f172a' }}>{selectedLead.company || 'Not provided'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={13} /> Submitted On</div>
                  <div style={{ fontWeight: '600', fontSize: '0.9rem', color: '#0f172a' }}>{new Date(selectedLead.createdAt).toLocaleString()}</div>
                </div>
              </div>

              {/* Form Custom Fields */}
              {selectedLead.customFields && Object.keys(selectedLead.customFields).length > 0 && (
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: '700' }}>Form Submission Answers:</h4>
                  {Object.entries(selectedLead.customFields).map(([key, val]) => (
                    <div key={key} style={{ marginBottom: '0.4rem', fontSize: '0.85rem' }}>
                      <span style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{key.replace('_', ' ')}: </span>
                      <span style={{ color: '#0f172a', fontWeight: '600' }}>{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Metadata */}
              {selectedLead.meta && (
                <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '10px', fontSize: '0.78rem', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
                  <div><strong>Referrer Source:</strong> {selectedLead.meta.referrer}</div>
                  <div><strong>UTM Source / Campaign:</strong> {selectedLead.meta.utm_source} / {selectedLead.meta.utm_campaign}</div>
                </div>
              )}

              {/* Stage buttons */}
              <div>
                <label className="form-label">Move Lead Stage:</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {STAGES.map(stage => (
                    <button 
                      key={stage} 
                      className={`btn-secondary ${selectedLead.status === stage ? 'btn-primary' : ''}`}
                      style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem' }}
                      onClick={() => handleStageChange(selectedLead.id, stage)}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button className="btn-secondary" onClick={() => setSelectedLead(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
