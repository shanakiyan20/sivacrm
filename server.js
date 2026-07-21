import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDb, saveDb } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Tenant-Id']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'dist')));

// Helper to extract active tenant ID from request header or query parameter
const getTenantId = (req) => {
  return req.get('X-Tenant-Id') || req.query.tenantId || 'tenant_acme';
};

// -------------------------------------------------------------
// TENANTS MANAGEMENT API
// -------------------------------------------------------------

// List all registered tenants
app.get('/api/tenants', (req, res) => {
  const db = getDb();
  res.json({ success: true, tenants: db.tenants || [] });
});

// Create new tenant organization
app.post('/api/tenants', (req, res) => {
  const db = getDb();
  const { name, slug } = req.body;
  
  if (!name) {
    return res.status(400).json({ success: false, message: 'Tenant name is required' });
  }

  const tenantSlug = slug || name.toLowerCase().replace(/[^a-z0-9]/g, '_');
  const existing = db.tenants.find(t => t.slug === tenantSlug);
  if (existing) {
    return res.status(400).json({ success: false, message: 'Tenant with this slug already exists' });
  }

  const newTenant = {
    id: `tenant_${Date.now()}`,
    name,
    slug: tenantSlug,
    apiKey: `sk_live_${tenantSlug}_${Math.random().toString(36).substring(2, 9)}`,
    createdAt: new Date().toISOString()
  };

  db.tenants.push(newTenant);
  saveDb(db);

  res.status(201).json({ success: true, tenant: newTenant });
});

// -------------------------------------------------------------
// WEBFORM API (TENANT ISOLATED)
// -------------------------------------------------------------

app.get('/api/webforms', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  const forms = db.webforms.filter(f => f.tenantId === tenantId);
  res.json({ success: true, webforms: forms, tenantId });
});

app.get('/api/webforms/:id', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  const form = db.webforms.find(f => f.id === req.params.id && f.tenantId === tenantId);
  if (!form) {
    return res.status(404).json({ success: false, message: 'Webform not found for tenant' });
  }
  res.json({ success: true, webform: form });
});

app.post('/api/webforms', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  const { title, description, fields, style, settings } = req.body;
  
  const newForm = {
    id: `form_${Date.now()}`,
    tenantId: tenantId,
    title: title || 'Untitled Lead Capture Form',
    description: description || '',
    status: 'active',
    fields: fields || [
      { id: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Your Name' },
      { id: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@company.com' }
    ],
    style: style || {
      primaryColor: '#4f46e5',
      backgroundColor: '#ffffff',
      textColor: '#0f172a',
      buttonText: 'Submit Inquiry',
      borderRadius: '8px'
    },
    settings: settings || {
      successMessage: 'Thank you! We will get back to you shortly.',
      redirectUrl: '',
      notifyEmail: 'sales@company.com',
      targetStage: 'New Lead'
    },
    stats: { views: 0, submissions: 0 },
    createdAt: new Date().toISOString()
  };

  db.webforms.unshift(newForm);
  saveDb(db);

  res.status(201).json({ success: true, webform: newForm });
});

app.put('/api/webforms/:id', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  const index = db.webforms.findIndex(f => f.id === req.params.id && f.tenantId === tenantId);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Webform not found' });
  }

  db.webforms[index] = {
    ...db.webforms[index],
    ...req.body,
    id: req.params.id,
    tenantId: tenantId
  };

  saveDb(db);
  res.json({ success: true, webform: db.webforms[index] });
});

app.delete('/api/webforms/:id', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  db.webforms = db.webforms.filter(f => !(f.id === req.params.id && f.tenantId === tenantId));
  saveDb(db);
  res.json({ success: true, message: 'Webform deleted successfully' });
});

// -------------------------------------------------------------
// PUBLIC LEAD CAPTURE ENDPOINTS
// -------------------------------------------------------------

app.get('/api/public/v1/form/:formId', (req, res) => {
  const db = getDb();
  const form = db.webforms.find(f => f.id === req.params.formId);
  if (!form || form.status !== 'active') {
    return res.status(404).json({ success: false, message: 'Form unavailable' });
  }
  res.json({ success: true, form });
});

app.post('/api/public/v1/view/:formId', (req, res) => {
  const db = getDb();
  const form = db.webforms.find(f => f.id === req.params.formId);
  if (form) {
    form.stats.views = (form.stats.views || 0) + 1;
    saveDb(db);
  }
  res.json({ success: true });
});

app.post('/api/public/v1/capture/:formId', (req, res) => {
  const db = getDb();
  const form = db.webforms.find(f => f.id === req.params.formId);
  
  if (!form) {
    return res.status(404).json({ success: false, message: 'Invalid form ID' });
  }

  const payload = req.body;
  const name = payload.name || payload.fullName || 'Anonymous Lead';
  const email = payload.email || '';
  const phone = payload.phone || payload.tel || '';
  const company = payload.company || '';

  if (!email && form.fields.some(f => f.id === 'email' && f.required)) {
    return res.status(400).json({ success: false, message: 'Email address is required.' });
  }

  const customFields = {};
  Object.keys(payload).forEach(key => {
    if (!['name', 'email', 'phone', 'company', 'referrer', 'utm_source', 'utm_medium', 'utm_campaign'].includes(key)) {
      customFields[key] = payload[key];
    }
  });

  const newLead = {
    id: `lead_${Date.now()}`,
    tenantId: form.tenantId, // Auto scoped to parent form's tenant
    formId: form.id,
    formTitle: form.title,
    name: name,
    email: email,
    phone: phone,
    company: company,
    status: form.settings.targetStage || 'New Lead',
    value: 5000,
    customFields: customFields,
    meta: {
      referrer: payload.referrer || req.get('Referer') || 'Direct',
      utm_source: payload.utm_source || 'webform',
      utm_medium: payload.utm_medium || 'inbound',
      utm_campaign: payload.utm_campaign || 'lead_capture'
    },
    createdAt: new Date().toISOString()
  };

  db.leads.unshift(newLead);
  form.stats.submissions = (form.stats.submissions || 0) + 1;
  saveDb(db);

  console.log(`[SivaCRM Lead Captured] Tenant: ${form.tenantId} | Form: "${form.title}" | Lead: ${name} (${email})`);

  res.status(201).json({
    success: true,
    message: form.settings.successMessage || 'Submitted successfully!',
    redirectUrl: form.settings.redirectUrl || null,
    leadId: newLead.id
  });
});

// -------------------------------------------------------------
// LEADS PIPELINE API (TENANT ISOLATED)
// -------------------------------------------------------------

app.get('/api/leads', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  let leads = db.leads.filter(l => l.tenantId === tenantId);

  const { status, search } = req.query;
  if (status && status !== 'all') {
    leads = leads.filter(l => l.status === status);
  }
  if (search) {
    const q = search.toLowerCase();
    leads = leads.filter(l => 
      l.name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, leads, tenantId });
});

app.patch('/api/leads/:id', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  const lead = db.leads.find(l => l.id === req.params.id && l.tenantId === tenantId);
  if (!lead) {
    return res.status(404).json({ success: false, message: 'Lead not found for tenant' });
  }

  Object.assign(lead, req.body);
  saveDb(db);
  res.json({ success: true, lead });
});

app.delete('/api/leads/:id', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  db.leads = db.leads.filter(l => !(l.id === req.params.id && l.tenantId === tenantId));
  saveDb(db);
  res.json({ success: true, message: 'Lead deleted' });
});

// -------------------------------------------------------------
// ANALYTICS API (TENANT ISOLATED)
// -------------------------------------------------------------

app.get('/api/analytics', (req, res) => {
  const tenantId = getTenantId(req);
  const db = getDb();
  
  const tenantForms = db.webforms.filter(f => f.tenantId === tenantId);
  const tenantLeads = db.leads.filter(l => l.tenantId === tenantId);

  const totalForms = tenantForms.length;
  const totalViews = tenantForms.reduce((sum, f) => sum + (f.stats?.views || 0), 0);
  const totalSubmissions = tenantForms.reduce((sum, f) => sum + (f.stats?.submissions || 0), 0);
  const conversionRate = totalViews > 0 ? ((totalSubmissions / totalViews) * 100).toFixed(1) : 0;
  
  const totalLeads = tenantLeads.length;
  const pipelineValue = tenantLeads.reduce((sum, l) => sum + (l.value || 0), 0);
  
  const leadsByStatus = {
    'New Lead': tenantLeads.filter(l => l.status === 'New Lead').length,
    'Contacted': tenantLeads.filter(l => l.status === 'Contacted').length,
    'Qualified': tenantLeads.filter(l => l.status === 'Qualified').length,
    'Won': tenantLeads.filter(l => l.status === 'Won').length,
    'Lost': tenantLeads.filter(l => l.status === 'Lost').length
  };

  res.json({
    success: true,
    tenantId,
    stats: {
      totalForms,
      totalViews,
      totalSubmissions,
      conversionRate,
      totalLeads,
      pipelineValue,
      leadsByStatus
    }
  });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'), (err) => {
    if (err) res.status(200).send('SivaCRM API Running.');
  });
});

app.listen(PORT, () => {
  console.log(`🚀 SivaCRM Multi-Tenant API Server running on http://localhost:${PORT}`);
});
