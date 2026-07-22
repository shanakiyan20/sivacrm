import React, { useState } from 'react';
import { Code, Copy, Check, ExternalLink, X, Monitor, Share2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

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
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-white shadow-xl animate-fade-in border-slate-200">
        
        <CardHeader className="flex flex-row justify-between items-center border-b pb-4">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2 text-slate-900">
              <Code size={20} className="text-indigo-600" /> Embed & Share Webform
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">Form: {form.title}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}><X size={18} /></Button>
        </CardHeader>

        <CardContent className="p-6 space-y-5">
          {/* Option 1: JS Embed */}
          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                <Monitor size={16} className="text-sky-600" /> JavaScript Auto Embed Snippet
              </span>
              <Button size="sm" variant="outline" className="h-8" onClick={() => copyToClipboard(scriptSnippet, 'script')}>
                {copiedScript ? <><Check size={14} className="text-emerald-500 mr-1" /> Copied!</> : <><Copy size={14} className="mr-1" /> Copy Script</>}
              </Button>
            </div>
            <p className="text-xs text-slate-500">
              Paste this single-line script on WordPress, Wix, Webflow, or any HTML website.
            </p>
            <pre className="bg-slate-900 p-3 rounded-lg text-xs text-sky-400 overflow-x-auto">
              <code>{scriptSnippet}</code>
            </pre>
          </div>

          {/* Option 2: Iframe Embed */}
          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                <Code size={16} className="text-amber-500" /> HTML Iframe Snippet
              </span>
              <Button size="sm" variant="outline" className="h-8" onClick={() => copyToClipboard(iframeSnippet, 'iframe')}>
                {copiedIframe ? <><Check size={14} className="text-emerald-500 mr-1" /> Copied!</> : <><Copy size={14} className="mr-1" /> Copy Iframe</>}
              </Button>
            </div>
            <pre className="bg-slate-900 p-3 rounded-lg text-xs text-amber-400 overflow-x-auto">
              <code>{iframeSnippet}</code>
            </pre>
          </div>

          {/* Option 3: Direct Link */}
          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                <Share2 size={16} className="text-emerald-600" /> Direct Shareable Link
              </span>
              <div className="flex gap-2">
                <a href={publicUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-white border rounded-lg hover:bg-slate-50 text-slate-700 shadow-sm transition-all text-decoration-none h-8">
                  <ExternalLink size={13} /> Open
                </a>
                <Button size="sm" variant="outline" className="h-8" onClick={() => copyToClipboard(publicUrl, 'url')}>
                  {copiedUrl ? <><Check size={14} className="text-emerald-500 mr-1" /> Copied!</> : <><Copy size={14} className="mr-1" /> Copy Link</>}
                </Button>
              </div>
            </div>
            <input type="text" className="form-input text-xs bg-white" readOnly value={publicUrl} />
          </div>

        </CardContent>

        <div className="flex justify-end p-4 border-t gap-2 bg-slate-50 rounded-b-lg">
          <Button onClick={onClose}>Done</Button>
        </div>

      </Card>
    </div>
  );
}
