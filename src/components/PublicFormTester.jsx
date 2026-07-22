import React, { useState } from 'react';
import { Sparkles, ArrowRight, ExternalLink } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function PublicFormTester({ webforms, onLeadSubmitted, setActiveTab }) {
  const [selectedFormId, setSelectedFormId] = useState(webforms[0]?.id || '');

  const selectedForm = webforms.find(f => f.id === selectedFormId) || webforms[0];
  const iframeSrc = selectedForm ? `${window.location.origin}/public-form.html?formId=${selectedForm.id}&utm_source=live_tester&utm_medium=crm_sandbox` : '';

  return (
    <div className="animate-fade-in p-8 space-y-6">
      
      {/* Header Toolbar */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="text-sky-600 animate-pulse" /> Live Webform Sandbox & Tester
          </h2>
          <p className="text-sm text-muted-foreground">
            Test submitting lead data through your public webforms to verify real-time CRM capture and pipeline updates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select 
            className="form-input w-60 font-semibold"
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
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm rounded-lg text-decoration-none"
          >
            <ExternalLink size={16} /> Open Public URL
          </a>
        </div>
      </div>

      {/* Split sandbox columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Side: Embedded View */}
        <Card className="bg-slate-50 border border-slate-200">
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-sm font-bold text-slate-900">
              Public Webform View (Iframe Render)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            {selectedForm ? (
              <iframe 
                src={iframeSrc} 
                className="w-full h-[520px] border-0 rounded-xl bg-white shadow-sm"
                title="Live Form Sandbox"
              />
            ) : (
              <div className="py-12 text-center text-muted-foreground">No form selected</div>
            )}
          </CardContent>
        </Card>

        {/* Right Side: Instructions Card */}
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-900">
              How to Verify Lead Capture:
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold flex items-center justify-center text-sm flex-shrink-0">1</div>
              <div>
                <h4 className="text-sm font-semibold text-slate-800">Fill Out the Form on the Left</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Enter test details (e.g. John Doe, john@test.com) and click Submit.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-sky-50 border border-sky-200 text-sky-700 font-bold flex items-center justify-center text-sm flex-shrink-0">2</div>
              <div>
                <h4 className="text-sm font-semibold text-slate-800">Check Database API Capture</h4>
                <p className="text-xs text-muted-foreground mt-0.5">The public API endpoint receives the lead, checks validation, and saves it.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold flex items-center justify-center text-sm flex-shrink-0">3</div>
              <div>
                <h4 className="text-sm font-semibold text-slate-800">Inspect in Leads Pipeline</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Click the button below to switch to the CRM Leads view and locate your new lead card.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-2 mt-6">
              <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-wide">Test Actions</h4>
              <p className="text-xs text-slate-500">
                Newly submitted sandbox test leads will automatically enter the **New Lead** pipeline stage.
              </p>
              <Button className="w-full flex items-center justify-center gap-2 mt-2" onClick={() => { onLeadSubmitted(); setActiveTab('leads'); }}>
                Open Leads Kanban Pipeline <ArrowRight size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
