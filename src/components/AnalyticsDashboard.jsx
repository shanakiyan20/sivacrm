import React from 'react';
import { Eye, Send, TrendingUp, Users, DollarSign, FormInput, ArrowUpRight, Code, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';

export default function AnalyticsDashboard({ stats, webforms, onSelectForm, onEmbedClick, setActiveTab }) {
  if (!stats) return <div className="p-12 text-center text-muted-foreground">Loading analytics...</div>;

  return (
    <div className="animate-fade-in p-8 space-y-8">
      {/* Premium Hero Panel using shadcn Card */}
      <Card className="border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/30 shadow-md">
        <CardContent className="p-8">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold w-fit mb-4">
            <Sparkles size={14} /> Webform Lead Automation System
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">
            SivaCRM Lead Intelligence & Analytics
          </h2>
          <p className="text-slate-600 text-base max-w-2xl leading-relaxed">
            Track incoming website leads, monitor real-time webform conversion rates, copy embed scripts, and manage your sales pipeline in one place.
          </p>
        </CardContent>
      </Card>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Active Webforms</CardTitle>
            <FormInput size={18} className="text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalForms || 0}</div>
            <p className="text-xs text-indigo-600 font-semibold mt-1">Ready for lead capture</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Total Form Views</CardTitle>
            <Eye size={18} className="text-sky-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalViews || 0}</div>
            <p className="text-xs text-sky-600 font-semibold mt-1">Across all embedded forms</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Form Submissions</CardTitle>
            <Send size={18} className="text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stats.totalSubmissions || 0}</div>
            <p className="text-xs text-emerald-600 font-semibold mt-1">Inbound form leads</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Avg Conversion Rate</CardTitle>
            <TrendingUp size={18} className="text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stats.conversionRate || 0}%</div>
            <p className="text-xs text-amber-600 font-semibold mt-1">Views to lead conversion</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold text-muted-foreground">Pipeline Value</CardTitle>
            <DollarSign size={18} className="text-sky-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">${(stats.pipelineValue || 0).toLocaleString()}</div>
            <p className="text-xs text-sky-600 font-semibold mt-1">Total lead opportunity</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Leads Stage Breakdown & Performance Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pipeline Stage Breakdown */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Users size={18} className="text-indigo-600" /> Lead Pipeline Stages
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats.leadsByStatus && Object.entries(stats.leadsByStatus).map(([stage, count]) => {
              const pct = stats.totalLeads > 0 ? Math.round((count / stats.totalLeads) * 100) : 0;
              return (
                <div key={stage} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">{stage}</span>
                    <span className="text-slate-500">{count} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        background: stage === 'New Lead' ? '#6366f1' :
                                    stage === 'Contacted' ? '#0284c7' :
                                    stage === 'Qualified' ? '#f59e0b' :
                                    stage === 'Won' ? '#10b981' : '#ef4444'
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
            
            <Button 
              variant="outline" 
              className="w-full mt-4 flex items-center justify-center gap-2"
              onClick={() => setActiveTab('leads')}
            >
              Open Kanban Board <ArrowUpRight size={16} />
            </Button>
          </CardContent>
        </Card>

        {/* Webform Performance Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <FormInput size={18} className="text-sky-600" /> Webform Conversion Stats
              </CardTitle>
            </div>
            <Button variant="outline" size="sm" onClick={() => setActiveTab('forms')}>
              Manage Forms
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Form Title</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead>Submissions</TableHead>
                  <TableHead>Conv. Rate</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {webforms.map(form => {
                  const views = form.stats?.views || 0;
                  const subs = form.stats?.submissions || 0;
                  const rate = views > 0 ? ((subs / views) * 100).toFixed(1) : '0.0';
                  return (
                    <TableRow key={form.id}>
                      <TableCell className="font-semibold text-slate-800">
                        <div>{form.title}</div>
                        <div className="text-xs text-muted-foreground font-normal">ID: {form.id}</div>
                      </TableCell>
                      <TableCell>{views}</TableCell>
                      <TableCell className="text-emerald-600 font-semibold">{subs}</TableCell>
                      <TableCell>
                        <span className="badge badge-qualified">{rate}%</span>
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="outline" size="sm" onClick={() => onEmbedClick(form)}>
                          <Code size={14} className="mr-1" /> Embed
                        </Button>
                        <Button size="sm" onClick={() => { onSelectForm(form); setActiveTab('forms'); }}>
                          Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
