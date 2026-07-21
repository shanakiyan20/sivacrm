import React from 'react';
import { FormInput, Users, BarChart3, ExternalLink, PlusCircle, Sparkles } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onNewFormClick }) {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 2rem',
      borderBottom: '1px solid var(--border-color)',
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer' }} onClick={() => setActiveTab('dashboard')}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
        }}>
          <FormInput size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: '800', lineHeight: 1.1 }}>
            Siva<span style={{ color: '#6366f1' }}>CRM</span>
          </h1>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '500' }}>
            Lead Capture & Pipeline Suite
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255, 255, 255, 0.03)', padding: '0.35rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
        <button
          onClick={() => setActiveTab('dashboard')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.1rem',
            borderRadius: '8px',
            fontSize: '0.88rem',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            background: activeTab === 'dashboard' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'dashboard' ? '#fff' : 'var(--text-muted)',
            transition: 'all 0.2s ease'
          }}
        >
          <BarChart3 size={17} /> Overview
        </button>

        <button
          onClick={() => setActiveTab('forms')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.1rem',
            borderRadius: '8px',
            fontSize: '0.88rem',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            background: activeTab === 'forms' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'forms' ? '#fff' : 'var(--text-muted)',
            transition: 'all 0.2s ease'
          }}
        >
          <FormInput size={17} /> Webform Builder
        </button>

        <button
          onClick={() => setActiveTab('leads')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.1rem',
            borderRadius: '8px',
            fontSize: '0.88rem',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            background: activeTab === 'leads' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'leads' ? '#fff' : 'var(--text-muted)',
            transition: 'all 0.2s ease'
          }}
        >
          <Users size={17} /> Leads Pipeline
        </button>

        <button
          onClick={() => setActiveTab('tester')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.1rem',
            borderRadius: '8px',
            fontSize: '0.88rem',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            background: activeTab === 'tester' ? 'var(--secondary)' : 'transparent',
            color: activeTab === 'tester' ? '#fff' : 'var(--text-muted)',
            transition: 'all 0.2s ease'
          }}
        >
          <Sparkles size={17} /> Live Form Tester
        </button>
      </nav>

      {/* Quick Action Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button className="btn-primary" onClick={onNewFormClick}>
          <PlusCircle size={17} /> Create Webform
        </button>
      </div>
    </header>
  );
}
