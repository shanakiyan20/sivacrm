import React, { useState } from 'react';
import { Plus, Trash2, Save, Code, Check, Eye, Palette, Settings, Layers } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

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
    <div className="animate-fade-in p-8 space-y-6">
      
      {/* Header Toolbar */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Webform Lead Capture Builder</h2>
          <p className="text-sm text-muted-foreground">
            Customize your form fields, branding colors, embed snippet, and target lead stage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select 
            className="form-input w-56 font-semibold"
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

          <Button variant="outline" onClick={() => onEmbedClick(formData)}>
            <Code size={16} className="mr-1" /> Get Embed Code
          </Button>

          <Button onClick={handleSaveForm}>
            {savedStatus ? <><Check size={16} className="mr-1" /> Saved!</> : <><Save size={16} className="mr-1" /> Save Webform</>}
          </Button>
        </div>
      </div>

      {/* Main Grid: Builder Left & Live Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT COLUMN: Controls Card */}
        <Card>
          <CardContent className="p-6 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Form Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.title} 
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div>
                <label className="form-label">Form Subtitle / Description</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.description || ''} 
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>

            {/* Subtabs Selector */}
            <div className="flex bg-slate-100 p-1 border border-slate-200 rounded-lg">
              <Button 
                variant={activeSubTab === 'fields' ? 'secondary' : 'ghost'} 
                size="sm" 
                className={`flex-1 h-8 ${activeSubTab === 'fields' ? 'bg-white shadow-sm' : ''}`}
                onClick={() => setActiveSubTab('fields')}
              >
                <Layers size={14} className="mr-1" /> Fields ({formData.fields.length})
              </Button>
              <Button 
                variant={activeSubTab === 'style' ? 'secondary' : 'ghost'} 
                size="sm" 
                className={`flex-1 h-8 ${activeSubTab === 'style' ? 'bg-white shadow-sm' : ''}`}
                onClick={() => setActiveSubTab('style')}
              >
                <Palette size={14} className="mr-1" /> Styling
              </Button>
              <Button 
                variant={activeSubTab === 'settings' ? 'secondary' : 'ghost'} 
                size="sm" 
                className={`flex-1 h-8 ${activeSubTab === 'settings' ? 'bg-white shadow-sm' : ''}`}
                onClick={() => setActiveSubTab('settings')}
              >
                <Settings size={14} className="mr-1" /> Settings
              </Button>
            </div>

            {/* SUBTAB 1: FIELDS MANAGER */}
            {activeSubTab === 'fields' && (
              <div className="space-y-4">
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {formData.fields.map((field, idx) => (
                    <div key={field.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 space-y-3 relative">
                      <div className="flex justify-between items-center">
                        <span className="badge badge-new uppercase tracking-wider text-[10px]">{field.type}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-7 w-7 text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                          onClick={() => handleRemoveField(idx)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-bold text-slate-500 block mb-1">Field Label</label>
                          <input 
                            type="text" 
                            className="form-input py-1.5 px-3 text-xs" 
                            value={field.label} 
                            onChange={(e) => handleUpdateField(idx, { label: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-slate-500 block mb-1">Placeholder</label>
                          <input 
                            type="text" 
                            className="form-input py-1.5 px-3 text-xs" 
                            value={field.placeholder || ''} 
                            onChange={(e) => handleUpdateField(idx, { placeholder: e.target.value })}
                          />
                        </div>
                      </div>

                      <label className="flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer font-medium select-none">
                        <input 
                          type="checkbox" 
                          checked={field.required} 
                          onChange={(e) => handleUpdateField(idx, { required: e.target.checked })}
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        /> Required field
                      </label>
                    </div>
                  ))}
                </div>

                {/* Add Field Toolbar */}
                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-slate-500 block">Add New Field:</span>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleAddField('text')}>+ Text</Button>
                    <Button variant="outline" size="sm" onClick={() => handleAddField('email')}>+ Email</Button>
                    <Button variant="outline" size="sm" onClick={() => handleAddField('tel')}>+ Phone</Button>
                    <Button variant="outline" size="sm" onClick={() => handleAddField('select')}>+ Dropdown</Button>
                    <Button variant="outline" size="sm" onClick={() => handleAddField('textarea')}>+ Text Area</Button>
                  </div>
                </div>
              </div>
            )}

            {/* SUBTAB 2: STYLING & COLORS */}
            {activeSubTab === 'style' && (
              <div className="space-y-4">
                <div>
                  <label className="form-label">Primary Accent / Button Color</label>
                  <div className="flex gap-3 items-center">
                    <input 
                      type="color" 
                      value={formData.style.primaryColor || '#4f46e5'} 
                      onChange={(e) => setFormData({ ...formData, style: { ...formData.style, primaryColor: e.target.value } })}
                      className="w-10 h-10 border-0 rounded-lg cursor-pointer shadow-sm"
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
                  <div className="flex gap-3 items-center">
                    <input 
                      type="color" 
                      value={formData.style.backgroundColor || '#ffffff'} 
                      onChange={(e) => setFormData({ ...formData, style: { ...formData.style, backgroundColor: e.target.value } })}
                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer shadow-sm"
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
                  <div className="flex gap-3 items-center">
                    <input 
                      type="color" 
                      value={formData.style.textColor || '#0f172a'} 
                      onChange={(e) => setFormData({ ...formData, style: { ...formData.style, textColor: e.target.value } })}
                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer shadow-sm"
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
              <div className="space-y-4">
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

          </CardContent>
        </Card>

        {/* RIGHT COLUMN: Live Form Preview Card */}
        <Card className="bg-slate-50 border border-slate-200">
          <CardHeader className="flex flex-row justify-between items-center border-b pb-4">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Eye size={16} className="text-sky-600" /> Live Interactive Preview
            </CardTitle>
            <span className="badge badge-contacted">Realtime Sync</span>
          </CardHeader>
          <CardContent className="p-6">
            
            <div style={{
              background: formData.style?.backgroundColor || '#ffffff',
              color: formData.style?.textColor || '#0f172a',
              borderRadius: formData.style?.borderRadius || '12px',
              padding: '2rem',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
              border: '1px solid #e2e8f0'
            }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '0.35rem', color: formData.style?.textColor || '#0f172a' }}>
                {formData.title || 'Form Title'}
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                {formData.description}
              </p>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                {formData.fields.map(field => (
                  <div key={field.id} className="space-y-1.5">
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: formData.style?.textColor || '#0f172a' }}>
                      {field.label} {field.required && <span className="text-rose-500">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea 
                        className="form-input" 
                        rows={3} 
                        placeholder={field.placeholder} 
                        style={{ background: '#fff', color: formData.style?.textColor || '#0f172a', borderColor: '#cbd5e1' }} 
                        disabled
                      />
                    ) : field.type === 'select' ? (
                      <select className="form-input" style={{ background: '#fff', color: formData.style?.textColor || '#0f172a', borderColor: '#cbd5e1' }} disabled>
                        <option value="">-- Select an option --</option>
                        {(field.options || []).map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input 
                        type={field.type} 
                        className="form-input" 
                        placeholder={field.placeholder} 
                        style={{ background: '#fff', color: formData.style?.textColor || '#0f172a', borderColor: '#cbd5e1' }} 
                        disabled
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
                    marginTop: '0.5rem',
                    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.25)'
                  }}
                >
                  {formData.style?.buttonText || 'Submit'}
                </button>
              </form>
            </div>

          </CardContent>
        </Card>

      </div>
    </div>
  );
}
