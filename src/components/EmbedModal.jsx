import React, { useState } from 'react';
import { Code, Copy, Check, ExternalLink, X, Monitor, Share2 } from 'lucide-react';

export default function EmbedModal({ form, onClose }) {
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedIframe, setCopiedIframe] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const origin = window.location.origin;
  const publicUrl = `${origin}/public-form.html?formId=${form.id}`;
  
  const scriptSnippet = `<script src="${origin}/embed.js" data-sivacrm-form="${form.id}" data-sivacrm-host="${origin}"></script>`;
  const iframeSnippet = `<iframe src="${publicUrl}&embed=true" style="width:100%; height:520px; border:none; border-radius:12px;" title="${form.title}"></iframe>`;

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'script') {
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } else if (type === 'iframe') {
      setCopiedIframe(true);
      setTimeout(() => setCopiedIframe(false), 2000);
    } else if (type === 'url') {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(15, 23, 42, 0.4)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1rem'
    }}>
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '640px', padding: '2rem', background: '#ffffff', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Code size={20} color="#4f46e5" /> Embed & Share Webform
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Form: {form.title}</p>
          </div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        {/* Option 1: JavaScript Embed */}
        <div style={{ marginBottom: '1.25rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontWeight: '700', fontSize: '0.9rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Monitor size={16} color="#0284c7" /> JavaScript Auto Embed Snippet
            </span>
            <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }} onClick={() => copyToClipboard(scriptSnippet, 'script')}>
              {copiedScript ? <><Check size={14} color="#10b981" /> Copied!</> : <><Copy size={14} /> Copy Script</>}
            </button>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
            Paste this snippet onto WordPress, Wix, Webflow, or any HTML site.
          </p>
          <pre style={{ background: '#0f172a', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: '#38bdf8', overflowX: 'auto' }}>
            <code>{scriptSnippet}</code>
          </pre>
        </div>

        {/* Option 2: Iframe Embed */}
        <div style={{ marginBottom: '1.25rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontWeight: '700', fontSize: '0.9rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Code size={16} color="#f59e0b" /> HTML Iframe Snippet
            </span>
            <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }} onClick={() => copyToClipboard(iframeSnippet, 'iframe')}>
              {copiedIframe ? <><Check size={14} color="#10b981" /> Copied!</> : <><Copy size={14} /> Copy Iframe</>}
            </button>
          </div>
          <pre style={{ background: '#0f172a', padding: '0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: '#fbbf24', overflowX: 'auto' }}>
            <code>{iframeSnippet}</code>
          </pre>
        </div>

        {/* Option 3: Direct Hosted Link */}
        <div style={{ marginBottom: '1.5rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontWeight: '700', fontSize: '0.9rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Share2 size={16} color="#10b981" /> Direct Shareable Link
            </span>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <a href={publicUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem', textDecoration: 'none' }}>
                <ExternalLink size={14} /> Open
              </a>
              <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }} onClick={() => copyToClipboard(publicUrl, 'url')}>
                {copiedUrl ? <><Check size={14} color="#10b981" /> Copied!</> : <><Copy size={14} /> Copy Link</>}
              </button>
            </div>
          </div>
          <input type="text" className="form-input" readOnly value={publicUrl} style={{ fontSize: '0.82rem', background: '#fff' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-primary" onClick={onClose}>Done</button>
        </div>

      </div>
    </div>
  );
}
