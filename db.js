import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'crm_db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const initialData = {
  users: [
    { id: "usr_super", username: "admin", password: "admin123", name: "System Administrator", role: "superadmin", tenantId: null },
    { id: "usr_acme", username: "acme", password: "acme123", name: "Acme Sales Manager", role: "tenant", tenantId: "tenant_acme" },
    { id: "usr_apex", username: "apex", password: "apex123", name: "Apex Rep", role: "tenant", tenantId: "tenant_apex" }
  ],
  tenants: [
    {
      id: "tenant_acme",
      name: "Acme Enterprise",
      slug: "acme",
      apiKey: "sk_live_acme_98765",
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString()
    },
    {
      id: "tenant_apex",
      name: "Apex Global Software",
      slug: "apex",
      apiKey: "sk_live_apex_54321",
      createdAt: new Date(Date.now() - 15 * 86400000).toISOString()
    }
  ],
  webforms: [
    {
      id: "form_acme_contact",
      tenantId: "tenant_acme",
      title: "Acme Main Website Inquiry Form",
      description: "Capture inbound enterprise leads directly from Acme Corp landing page.",
      status: "active",
      fields: [
        { id: "name", label: "Full Name", type: "text", required: true, placeholder: "John Doe" },
        { id: "email", label: "Work Email", type: "email", required: true, placeholder: "john@company.com" },
        { id: "phone", label: "Phone Number", type: "tel", required: false, placeholder: "+1 (555) 000-0000" },
        { id: "company", label: "Company Name", type: "text", required: false, placeholder: "Acme Partner" },
        { id: "message", label: "Project Requirements", type: "textarea", required: true, placeholder: "Tell us about your project..." }
      ],
      style: {
        primaryColor: "#4f46e5",
        backgroundColor: "#ffffff",
        textColor: "#0f172a",
        buttonText: "Submit Inquiry",
        borderRadius: "8px"
      },
      settings: {
        successMessage: "Thank you for contacting Acme Enterprise! Our sales team will respond within 2 hours.",
        redirectUrl: "",
        notifyEmail: "sales@acme.com",
        targetStage: "New Lead"
      },
      stats: { views: 230, submissions: 28 },
      createdAt: new Date(Date.now() - 10 * 86400000).toISOString()
    },
    {
      id: "form_apex_demo",
      tenantId: "tenant_apex",
      title: "Apex Product Demo Request",
      description: "Demo booking form for prospective software clients.",
      status: "active",
      fields: [
        { id: "name", label: "Full Name", type: "text", required: true, placeholder: "Jane Smith" },
        { id: "email", label: "Work Email", type: "email", required: true, placeholder: "jane@tech.io" },
        { id: "company", label: "Organization", type: "text", required: true, placeholder: "Tech Global" },
        { id: "team_size", label: "Team Size", type: "select", required: true, options: ["1-10", "11-50", "51-200", "200+"] }
      ],
      style: {
        primaryColor: "#0284c7",
        backgroundColor: "#ffffff",
        textColor: "#0f172a",
        buttonText: "Schedule Live Demo",
        borderRadius: "12px"
      },
      settings: {
        successMessage: "Demo request booked with Apex Global! Check your email for calendar invite.",
        redirectUrl: "",
        notifyEmail: "demo@apexglobal.com",
        targetStage: "New Lead"
      },
      stats: { views: 140, submissions: 19 },
      createdAt: new Date(Date.now() - 5 * 86400000).toISOString()
    }
  ],
  leads: [
    {
      id: "lead_acme_101",
      tenantId: "tenant_acme",
      formId: "form_acme_contact",
      formTitle: "Acme Main Website Inquiry Form",
      name: "David Miller",
      email: "david.m@cloudtech.com",
      phone: "+1 415-555-0188",
      company: "CloudTech Systems",
      status: "New Lead",
      value: 18000,
      customFields: { message: "Require custom enterprise SLA and lead form capture." },
      meta: { referrer: "https://google.com", utm_source: "google_search", utm_medium: "cpc" },
      createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
    },
    {
      id: "lead_acme_102",
      tenantId: "tenant_acme",
      formId: "form_acme_contact",
      formTitle: "Acme Main Website Inquiry Form",
      name: "Elena Rostova",
      email: "elena@fintech.io",
      phone: "+1 212-555-9011",
      company: "FinTech Global",
      status: "Contacted",
      value: 32000,
      customFields: { message: "Interested in annual subscription for 40 users." },
      meta: { referrer: "https://linkedin.com", utm_source: "linkedin", utm_medium: "paid" },
      createdAt: new Date(Date.now() - 12 * 3600000).toISOString()
    },
    {
      id: "lead_apex_201",
      tenantId: "tenant_apex",
      formId: "form_apex_demo",
      formTitle: "Apex Product Demo Request",
      name: "Robert Vance",
      email: "robert@vance.org",
      phone: "+1 312-555-2244",
      company: "Vance Logistics",
      status: "Qualified",
      value: 25000,
      customFields: { team_size: "51-200" },
      meta: { referrer: "Direct", utm_source: "organic", utm_medium: "web" },
      createdAt: new Date(Date.now() - 8 * 3600000).toISOString()
    }
  ]
};

export function getDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    let data = JSON.parse(raw);
    
    let updated = false;
    if (!data.users || data.users.length === 0) {
      data.users = initialData.users;
      updated = true;
    }
    if (!data.tenants || data.tenants.length === 0) {
      data.tenants = initialData.tenants;
      updated = true;
    }
    if (updated) {
      saveDb(data);
    }
    return data;
  } catch (err) {
    console.error("Error reading database:", err);
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
}

export function saveDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}
