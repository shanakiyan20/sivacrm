import React from 'react';
import { Eye, Send, TrendingUp, Users, DollarSign, FormInput, ArrowUpRight, Code, Sparkles } from 'lucide-react';

export default function AnalyticsDashboard({ stats, webforms, onSelectForm, onEmbedClick, setActiveTab }) {
  if (!stats) return <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading analytics...</div>;

  return (
    <div className="animate-fade-in" style={{ padding: '2rem' }}>
      {/* Light Hero Welcome Banner */}
      <div className="glass-panel" style={{
        padding: '2rem',
        marginBottom: '2rem',
        background: 'linear-gradient(135deg, #ffffff, #eff6ff)',
        border: '1px solid #c7d2fe',
        boxShadow: '0 4px 20px rgba(79, 70, 229, 0.06)'
      }}>
        <div style={{ maxWidth: '720px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.25rem 0.75rem', borderRadius: '20px', background: '#e0e7ff', color: '#4338ca', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.75rem' }}>
            <Sparkles size={14} /> Webform Lead Automation System
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>
            SivaCRM Lead Intelligence & Analytics
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Track incoming website leads, monitor real-time webform conversion rates, copy embed scripts, and manage your sales pipeline in one place.
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Active Webforms</span>
            <FormInput size={20} color="#4f46e5" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>{stats.totalForms || 0}</div>
          <div style={{ fontSize: '0.75rem', color: '#4338ca', marginTop: '0.25rem', fontWeight: '600' }}>Ready for lead capture</div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Total Form Views</span>
            <Eye size={20} color="#0284c7" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>{stats.totalViews || 0}</div>
          <div style={{ fontSize: '0.75rem', color: '#0369a1', marginTop: '0.25rem', fontWeight: '600' }}>Across all embedded forms</div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Form Submissions</span>
            <Send size={20} color="#10b981" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>{stats.totalSubmissions || 0}</div>
          <div style={{ fontSize: '0.75rem', color: '#047857', marginTop: '0.25rem', fontWeight: '600' }}>Inbound form leads</div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Avg Conversion Rate</span>
            <TrendingUp size={20} color="#f59e0b" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>{stats.conversionRate || 0}%</div>
          <div style={{ fontSize: '0.75rem', color: '#b45309', marginTop: '0.25rem', fontWeight: '600' }}>Views to lead conversion</div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Pipeline Value</span>
            <DollarSign size={20} color="#38bdf8" />
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>${(stats.pipelineValue || 0).toLocaleString()}</div>
          <div style={{ fontSize: '0.75rem', color: '#0284c7', marginTop: '0.25rem', fontWeight: '600' }}>Total lead opportunity</div>
        </div>
      </div>

      {/* Main Row: Leads Stage Breakdown & Performance Table */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Pipeline Stage Breakdown */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={18} color="#4f46e5" /> Lead Pipeline Stages
          </h3>
          {stats.leadsByStatus && Object.entries(stats.leadsByStatus).map(([stage, count]) => {
            const pct = stats.totalLeads > 0 ? Math.round((count / stats.totalLeads) * 100) : 0;
            return (
              <div key={stage} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                  <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{stage}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{count} leads ({pct}%)</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: stage === 'New Lead' ? '#6366f1' :
                                stage === 'Contacted' ? '#0284c7' :
                                stage === 'Qualified' ? '#f59e0b' :
                                stage === 'Won' ? '#10b981' : '#ef4444',
                    borderRadius: '4px',
                    transition: 'width 0.4s ease'
                  }}></div>
                </div>
              </div>
            );
          })}
          <button 
            className="btn-secondary" 
            style={{ width: '100%', marginTop: '1rem', justifyContent: 'center' }}
            onClick={() => setActiveTab('leads')}
          >
            Open Kanban Board <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Webform Performance Table */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FormInput size={18} color="#0284c7" /> Webform Lead Conversion Stats
            </h3>
            <button className="btn-secondary" onClick={() => setActiveTab('forms')} style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
              Manage Forms
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.75rem' }}>Form Title</th>
                  <th style={{ padding: '0.75rem' }}>Views</th>
                  <th style={{ padding: '0.75rem' }}>Submissions</th>
                  <th style={{ padding: '0.75rem' }}>Conv. Rate</th>
                  <th style={{ padding: '0.75rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {webforms.map(form => {
                  const views = form.stats?.views || 0;
                  const subs = form.stats?.submissions || 0;
                  const rate = views > 0 ? ((subs / views) * 100).toFixed(1) : '0.0';
                  return (
                    <tr key={form.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '0.85rem 0.75rem' }}>
                        <div style={{ fontWeight: '600', color: '#0f172a' }}>{form.title}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {form.id}</div>
                      </td>
                      <td style={{ padding: '0.85rem 0.75rem', fontWeight: '600' }}>{views}</td>
                      <td style={{ padding: '0.85rem 0.75rem', fontWeight: '600', color: '#047857' }}>{subs}</td>
                      <td style={{ padding: '0.85rem 0.75rem' }}>
                        <span className="badge badge-qualified">{rate}%</span>
                      </td>
                      <td style={{ padding: '0.85rem 0.75rem', textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                          <button className="btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }} onClick={() => onEmbedClick(form)}>
                            <Code size={14} /> Embed
                          </button>
                          <button className="btn-primary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }} onClick={() => { onSelectForm(form); setActiveTab('forms'); }}>
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
