import React, { useState } from 'react';
import { Sparkles, ArrowRight, ExternalLink } from 'lucide-react';

export default function PublicFormTester({ webforms, onLeadSubmitted, setActiveTab }) {
  const [selectedFormId, setSelectedFormId] = useState(webforms[0]?.id || '');

  const selectedForm = webforms.find(f => f.id === selectedFormId) || webforms[0];
  const iframeSrc = selectedForm ? `${window.location.origin}/public-form.html?formId=${selectedForm.id}&utm_source=live_tester&utm_medium=crm_sandbox` : '';

  return (
    <div className="animate-fade-in" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles color="#0284c7" /> Live Webform Sandbox & Tester
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Test submitting lead data through your public webforms to verify real-time CRM capture and pipeline updates.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select 
            className="form-input" 
            style={{ width: '240px', fontSize: '0.85rem' }}
            value={selectedFormId}
            onChange={(e) => setSelectedFormId(e.target.value)}
          >
            {webforms.map(f => (
              <option key={f.id} value={f.id}>{f.title}</option>
            ))}
          </select>

          <a 
            href={iframeSrc} 
            target="_blank" 
            rel="noreferrer" 
            className="btn-secondary" 
            style={{ textDecoration: 'none', fontSize: '0.85rem' }}
          >
            <ExternalLink size={16} /> Open Public URL
          </a>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Left Side: Embedded Form */}
        <div className="glass-panel" style={{ padding: '1.5rem', background: '#f1f5f9' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>
            Public Webform View (Iframe Render)
          </h3>
          {selectedForm ? (
            <iframe 
              src={iframeSrc} 
              style={{ width: '100%', height: '520px', border: 'none', borderRadius: '12px', background: '#ffffff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              title="Live Form Sandbox"
            />
          ) : (
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No form selected</div>
          )}
        </div>

        {/* Right Side: Verification Instructions */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>
              How to Verify Lead Capture:
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#e0e7ff', color: '#4338ca', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>1</div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: '600' }}>Fill Out the Form on the Left</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Enter test details (e.g. John Doe, john@test.com) and click Submit.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#e0f2fe', color: '#0369a1', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>2</div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: '600' }}>Check Database API Capture</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>The API endpoint <code style={{ color: '#0284c7' }}>POST /api/public/v1/capture/:formId</code> receives and validates the lead.</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#d1fae5', color: '#047857', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>3</div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: '#0f172a', fontWeight: '600' }}>Inspect in Leads Pipeline</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Click the button below to jump directly to your CRM Kanban board and view the new lead card.</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.5rem' }}>Ready to view leads?</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Newly submitted test leads will automatically be placed in the <strong>New Lead</strong> stage.
            </p>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { onLeadSubmitted(); setActiveTab('leads'); }}>
              Open Leads Kanban Pipeline <ArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
