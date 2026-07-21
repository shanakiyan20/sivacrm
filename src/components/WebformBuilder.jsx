import React, { useState } from 'react';
import { Plus, Trash2, Save, Code, Check, Eye, Palette, Settings, Layers } from 'lucide-react';

export default function WebformBuilder({ form, onSave, onEmbedClick, webformsList, onSelectForm }) {
  const [formData, setFormData] = useState(form);
  const [activeSubTab, setActiveSubTab] = useState('fields'); // 'fields', 'style', 'settings'
  const [savedStatus, setSavedStatus] = useState(false);

  const handleAddField = (type) => {
    const newId = `field_${Date.now()}`;
    const newField = {
      id: newId,
      label: type === 'select' ? 'Custom Dropdown' : type === 'tel' ? 'Phone Number' : 'New Field',
      type: type,
      required: false,
      placeholder: '',
      options: type === 'select' ? ['Option 1', 'Option 2', 'Option 3'] : []
    };
    setFormData({
      ...formData,
      fields: [...formData.fields, newField]
    });
  };

  const handleUpdateField = (index, updatedProps) => {
    const updatedFields = [...formData.fields];
    updatedFields[index] = { ...updatedFields[index], ...updatedProps };
    setFormData({ ...formData, fields: updatedFields });
  };

  const handleRemoveField = (index) => {
    const updatedFields = formData.fields.filter((_, i) => i !== index);
    setFormData({ ...formData, fields: updatedFields });
  };

  const handleSaveForm = async () => {
    await onSave(formData);
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 2500);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '2rem' }}>
      {/* Header Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>Webform Lead Capture Builder</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Customize your form fields, branding colors, embed snippet, and target lead stage.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select 
            className="form-input" 
            style={{ width: '220px', fontSize: '0.85rem', padding: '0.5rem 0.75rem' }}
            value={formData.id}
            onChange={(e) => {
              const selected = webformsList.find(f => f.id === e.target.value);
              if (selected) {
                setFormData(selected);
                onSelectForm(selected);
              }
            }}
          >
            {webformsList.map(f => (
              <option key={f.id} value={f.id}>{f.title}</option>
            ))}
          </select>

          <button className="btn-secondary" onClick={() => onEmbedClick(formData)}>
            <Code size={16} /> Get Embed Code
          </button>

          <button className="btn-primary" onClick={handleSaveForm}>
            {savedStatus ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Webform</>}
          </button>
        </div>
      </div>

      {/* Main Grid: Builder Left & Live Preview Right */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        
        {/* LEFT COLUMN: Controls */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="form-label">Form Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={formData.title} 
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label className="form-label">Form Subtitle / Instructions</label>
            <input 
              type="text" 
              className="form-input" 
              value={formData.description || ''} 
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Subtabs */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
            <button 
              className="btn-secondary" 
              style={{
                fontSize: '0.8rem', padding: '0.4rem 0.8rem',
                borderColor: activeSubTab === 'fields' ? 'var(--primary)' : 'var(--border-color)',
                color: activeSubTab === 'fields' ? 'var(--primary)' : 'var(--text-muted)',
                background: activeSubTab === 'fields' ? '#e0e7ff' : 'transparent'
              }}
              onClick={() => setActiveSubTab('fields')}
            >
              <Layers size={14} /> Form Fields ({formData.fields.length})
            </button>
            <button 
              className="btn-secondary" 
              style={{
                fontSize: '0.8rem', padding: '0.4rem 0.8rem',
                borderColor: activeSubTab === 'style' ? 'var(--primary)' : 'var(--border-color)',
                color: activeSubTab === 'style' ? 'var(--primary)' : 'var(--text-muted)',
                background: activeSubTab === 'style' ? '#e0e7ff' : 'transparent'
              }}
              onClick={() => setActiveSubTab('style')}
            >
              <Palette size={14} /> Styling & Colors
            </button>
            <button 
              className="btn-secondary" 
              style={{
                fontSize: '0.8rem', padding: '0.4rem 0.8rem',
                borderColor: activeSubTab === 'settings' ? 'var(--primary)' : 'var(--border-color)',
                color: activeSubTab === 'settings' ? 'var(--primary)' : 'var(--text-muted)',
                background: activeSubTab === 'settings' ? '#e0e7ff' : 'transparent'
              }}
              onClick={() => setActiveSubTab('settings')}
            >
              <Settings size={14} /> Form Settings
            </button>
          </div>

          {/* SUBTAB 1: FIELDS MANAGER */}
          {activeSubTab === 'fields' && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem', maxHeight: '420px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                {formData.fields.map((field, idx) => (
                  <div key={field.id} style={{ padding: '0.85rem', borderRadius: '10px', background: '#f8fafc', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span className="badge badge-new" style={{ textTransform: 'uppercase', fontSize: '0.7rem' }}>{field.type}</span>
                      <button className="btn-icon" style={{ width: '28px', height: '28px', color: '#ef4444' }} onClick={() => handleRemoveField(idx)}>
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Field Label</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }} 
                          value={field.label} 
                          onChange={(e) => handleUpdateField(idx, { label: e.target.value })}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Placeholder</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }} 
                          value={field.placeholder || ''} 
                          onChange={(e) => handleUpdateField(idx, { placeholder: e.target.value })}
                        />
                      </div>
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                      <input 
                        type="checkbox" 
                        checked={field.required} 
                        onChange={(e) => handleUpdateField(idx, { required: e.target.checked })}
                      /> Required field
                    </label>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>Add New Field:</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }} onClick={() => handleAddField('text')}>+ Text</button>
                  <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }} onClick={() => handleAddField('email')}>+ Email</button>
                  <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }} onClick={() => handleAddField('tel')}>+ Phone</button>
                  <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }} onClick={() => handleAddField('select')}>+ Dropdown</button>
                  <button className="btn-secondary" style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem' }} onClick={() => handleAddField('textarea')}>+ Text Area</button>
                </div>
              </div>
            </div>
          )}

          {/* SUBTAB 2: STYLING & COLORS */}
          {activeSubTab === 'style' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="form-label">Primary Accent / Button Color</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={formData.style.primaryColor || '#4f46e5'} 
                    onChange={(e) => setFormData({ ...formData, style: { ...formData.style, primaryColor: e.target.value } })}
                    style={{ width: '40px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                  />
                  <input 
                    type="text" 
                    className="form-input" 
                    value={formData.style.primaryColor || '#4f46e5'} 
                    onChange={(e) => setFormData({ ...formData, style: { ...formData.style, primaryColor: e.target.value } })}
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Card Background Color</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={formData.style.backgroundColor || '#ffffff'} 
                    onChange={(e) => setFormData({ ...formData, style: { ...formData.style, backgroundColor: e.target.value } })}
                    style={{ width: '40px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                  />
                  <input 
                    type="text" 
                    className="form-input" 
                    value={formData.style.backgroundColor || '#ffffff'} 
                    onChange={(e) => setFormData({ ...formData, style: { ...formData.style, backgroundColor: e.target.value } })}
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Text Color</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={formData.style.textColor || '#0f172a'} 
                    onChange={(e) => setFormData({ ...formData, style: { ...formData.style, textColor: e.target.value } })}
                    style={{ width: '40px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                  />
                  <input 
                    type="text" 
                    className="form-input" 
                    value={formData.style.textColor || '#0f172a'} 
                    onChange={(e) => setFormData({ ...formData, style: { ...formData.style, textColor: e.target.value } })}
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Button Text</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.style.buttonText || 'Submit Inquiry'} 
                  onChange={(e) => setFormData({ ...formData, style: { ...formData.style, buttonText: e.target.value } })}
                />
              </div>

              <div>
                <label className="form-label">Border Radius</label>
                <select 
                  className="form-input" 
                  value={formData.style.borderRadius || '8px'}
                  onChange={(e) => setFormData({ ...formData, style: { ...formData.style, borderRadius: e.target.value } })}
                >
                  <option value="4px">Square (4px)</option>
                  <option value="8px">Rounded (8px)</option>
                  <option value="16px">Smooth Pill (16px)</option>
                </select>
              </div>
            </div>
          )}

          {/* SUBTAB 3: SETTINGS */}
          {activeSubTab === 'settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="form-label">Success Confirmation Message</label>
                <textarea 
                  className="form-input" 
                  rows={3}
                  value={formData.settings?.successMessage || ''} 
                  onChange={(e) => setFormData({ ...formData, settings: { ...formData.settings, successMessage: e.target.value } })}
                />
              </div>

              <div>
                <label className="form-label">Redirect URL after submission (Optional)</label>
                <input 
                  type="url" 
                  className="form-input" 
                  placeholder="https://yourwebsite.com/thank-you"
                  value={formData.settings?.redirectUrl || ''} 
                  onChange={(e) => setFormData({ ...formData, settings: { ...formData.settings, redirectUrl: e.target.value } })}
                />
              </div>

              <div>
                <label className="form-label">Target Lead Pipeline Stage</label>
                <select 
                  className="form-input" 
                  value={formData.settings?.targetStage || 'New Lead'}
                  onChange={(e) => setFormData({ ...formData, settings: { ...formData.settings, targetStage: e.target.value } })}
                >
                  <option value="New Lead">New Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                </select>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Live Form Preview */}
        <div className="glass-panel" style={{ padding: '1.5rem', background: '#f1f5f9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Eye size={16} color="#0284c7" /> Live Interactive Preview
            </span>
            <span className="badge badge-contacted">Realtime Sync</span>
          </div>

          <div style={{
            background: formData.style?.backgroundColor || '#ffffff',
            color: formData.style?.textColor || '#0f172a',
            borderRadius: formData.style?.borderRadius || '12px',
            padding: '2rem',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
            border: '1px solid var(--border-color)'
          }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '0.35rem', color: formData.style?.textColor || '#0f172a' }}>
              {formData.title || 'Form Title'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              {formData.description}
            </p>

            <form onSubmit={(e) => e.preventDefault()}>
              {formData.fields.map(field => (
                <div key={field.id} style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.35rem', color: formData.style?.textColor || '#0f172a' }}>
                    {field.label} {field.required && <span style={{ color: '#ef4444' }}>*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea 
                      className="form-input" 
                      rows={3} 
                      placeholder={field.placeholder} 
                      style={{ background: '#fff', color: formData.style?.textColor || '#0f172a', borderColor: '#cbd5e1' }} 
                    />
                  ) : field.type === 'select' ? (
                    <select className="form-input" style={{ background: '#fff', color: formData.style?.textColor || '#0f172a', borderColor: '#cbd5e1' }}>
                      <option value="">-- Select an option --</option>
                      {(field.options || []).map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                    </select>
                  ) : (
                    <input 
                      type={field.type} 
                      className="form-input" 
                      placeholder={field.placeholder} 
                      style={{ background: '#fff', color: formData.style?.textColor || '#0f172a', borderColor: '#cbd5e1' }} 
                    />
                  )}
                </div>
              ))}

              <button 
                type="button"
                style={{
                  width: '100%',
                  padding: '0.75rem 1.25rem',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: '#fff',
                  backgroundColor: formData.style?.primaryColor || '#4f46e5',
                  borderRadius: formData.style?.borderRadius || '8px',
                  border: 'none',
                  cursor: 'pointer',
                  marginTop: '0.5rem',
                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.25)'
                }}
              >
                {formData.style?.buttonText || 'Submit'}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
