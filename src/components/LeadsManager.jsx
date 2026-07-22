import React, { useState } from 'react';
import { Users, Search, Kanban, Table as TableIcon, Trash2, Mail, Phone, Building, Calendar, X } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';

const STAGES = ['New Lead', 'Contacted', 'Qualified', 'Won', 'Lost'];

export default function LeadsManager({ leads, onUpdateLead, onDeleteLead, webforms }) {
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' or 'table'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStage, setFilterStage] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStage = filterStage === 'all' || lead.status === filterStage;
    return matchesSearch && matchesStage;
  });

  const getBadgeClass = (status) => {
    switch(status) {
      case 'New Lead': return 'badge-new';
      case 'Contacted': return 'badge-contacted';
      case 'Qualified': return 'badge-qualified';
      case 'Won': return 'badge-won';
      case 'Lost': return 'badge-lost';
      default: return 'badge-new';
    }
  };

  const handleStageChange = async (leadId, newStatus) => {
    await onUpdateLead(leadId, { status: newStatus });
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  return (
    <div className="animate-fade-in p-8 space-y-6">
      
      {/* Header Toolbar */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Leads Pipeline & Capture Management</h2>
          <p className="text-sm text-muted-foreground">
            Track and process inbound website leads automatically captured into SivaCRM.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search Input */}
          <div className="relative w-56">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              className="form-input pl-9" 
              placeholder="Search leads..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter Stage */}
          <select 
            className="form-input w-40"
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
          >
            <option value="all">All Stages</option>
            {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {/* View Switcher */}
          <div className="flex bg-slate-100 p-1 border border-slate-200 rounded-lg">
            <Button 
              variant={viewMode === 'kanban' ? 'secondary' : 'ghost'} 
              size="sm" 
              className={`px-3 py-1.5 h-8 ${viewMode === 'kanban' ? 'bg-white shadow-sm' : ''}`}
              onClick={() => setViewMode('kanban')}
            >
              <Kanban size={15} className="mr-1" /> Kanban
            </Button>
            <Button 
              variant={viewMode === 'table' ? 'secondary' : 'ghost'} 
              size="sm" 
              className={`px-3 py-1.5 h-8 ${viewMode === 'table' ? 'bg-white shadow-sm' : ''}`}
              onClick={() => setViewMode('table')}
            >
              <TableIcon size={15} className="mr-1" /> Table
            </Button>
          </div>
        </div>
      </div>

      {/* KANBAN BOARD VIEW */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 min-h-[600px] items-start">
          {STAGES.map(stage => {
            const stageLeads = filteredLeads.filter(l => l.status === stage);
            const totalStageValue = stageLeads.reduce((sum, l) => sum + (l.value || 0), 0);

            return (
              <div 
                key={stage} 
                className="bg-slate-50 border border-slate-200/60 rounded-xl p-3 flex flex-col min-h-[480px] transition-colors"
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.background = '#eef2ff';
                }}
                onDragLeave={(e) => {
                  e.currentTarget.style.background = '#f8fafc';
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.background = '#f8fafc';
                  const leadId = e.dataTransfer.getData("text/plain");
                  if (leadId) {
                    handleStageChange(leadId, stage);
                  }
                }}
              >
                
                {/* Stage Header */}
                <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <span className={`badge ${getBadgeClass(stage)}`}>{stage}</span>
                    <span className="text-xs text-muted-foreground font-bold">({stageLeads.length})</span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    ${totalStageValue.toLocaleString()}
                  </span>
                </div>

                {/* Lead Cards List */}
                <div className="flex flex-col gap-3 flex-grow">
                  {stageLeads.length === 0 ? (
                    <div className="py-8 text-center text-xs text-muted-foreground italic">
                      No leads in stage
                    </div>
                  ) : (
                    stageLeads.map(lead => (
                      <div
                        key={lead.id}
                        draggable="true"
                        onDragStart={(e) => {
                          e.dataTransfer.setData("text/plain", lead.id);
                          e.currentTarget.style.opacity = '0.5';
                        }}
                        onDragEnd={(e) => {
                          e.currentTarget.style.opacity = '1';
                        }}
                        onClick={() => setSelectedLead(lead)}
                        className="cursor-pointer transition-all duration-150 active:scale-[0.98]"
                      >
                        <Card className="hover:shadow-md transition-all border-slate-200 bg-white">
                          <CardContent className="p-4 space-y-2">
                            <div className="font-bold text-sm text-slate-800 line-clamp-1">{lead.name}</div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Building size={12} className="text-sky-600" /> 
                              <span className="truncate">{lead.company || 'Individual Lead'}</span>
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Form: <span className="font-semibold text-slate-700">{lead.formTitle || lead.formId}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-[11px]">
                              <span className="font-bold text-emerald-600">${(lead.value || 0).toLocaleString()}</span>
                              <span className="text-slate-400">{new Date(lead.createdAt).toLocaleDateString()}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ))
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* TABLE DATA VIEW */}
      {viewMode === 'table' && (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lead Name</TableHead>
                  <TableHead>Email & Phone</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Source Webform</TableHead>
                  <TableHead>Status Stage</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.map(lead => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-bold text-slate-800">{lead.name}</TableCell>
                    <TableCell>
                      <div className="text-sm text-slate-700">{lead.email}</div>
                      <div className="text-xs text-muted-foreground">{lead.phone || 'N/A'}</div>
                    </TableCell>
                    <TableCell className="text-slate-600">{lead.company || '-'}</TableCell>
                    <TableCell className="text-xs text-slate-500">{lead.formTitle}</TableCell>
                    <TableCell>
                      <select 
                        className={`badge ${getBadgeClass(lead.status)} border-0 cursor-pointer outline-none bg-transparent`}
                        value={lead.status}
                        onChange={(e) => handleStageChange(lead.id, e.target.value)}
                      >
                        {STAGES.map(s => <option key={s} value={s} className="bg-white text-slate-800">{s}</option>)}
                      </select>
                    </TableCell>
                    <TableCell className="font-bold text-emerald-600">${(lead.value || 0).toLocaleString()}</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedLead(lead)}>
                        Details
                      </Button>
                      <Button variant="outline" size="sm" className="text-rose-600 border-rose-100 hover:bg-rose-50" onClick={() => onDeleteLead(lead.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* LEAD DETAILS MODAL */}
      {selectedLead && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg bg-white shadow-xl animate-fade-in border-slate-200">
            <CardHeader className="flex flex-row justify-between items-start border-b pb-4">
              <div>
                <span className={`badge ${getBadgeClass(selectedLead.status)} mb-1.5`}>
                  {selectedLead.status}
                </span>
                <CardTitle className="text-xl font-bold text-slate-900">{selectedLead.name}</CardTitle>
                <CardDescription className="text-xs">ID: {selectedLead.id}</CardDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedLead(null)}>
                <X size={18} />
              </Button>
            </CardHeader>

            <CardContent className="p-6 space-y-4">
              
              <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200/60 p-4 rounded-xl text-sm">
                <div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Mail size={12} /> Email</div>
                  <div className="font-bold text-slate-800 truncate">{selectedLead.email}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Phone size={12} /> Phone</div>
                  <div className="font-bold text-slate-800">{selectedLead.phone || 'Not provided'}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Building size={12} /> Company</div>
                  <div className="font-bold text-slate-800 truncate">{selectedLead.company || 'Not provided'}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1"><Calendar size={12} /> Submitted</div>
                  <div className="font-bold text-slate-800">{new Date(selectedLead.createdAt).toLocaleString()}</div>
                </div>
              </div>

              {/* Form Custom Fields */}
              {selectedLead.customFields && Object.keys(selectedLead.customFields).length > 0 && (
                <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl">
                  <h4 className="text-xs font-bold text-indigo-600 mb-2 uppercase tracking-wide">Form Submission Answers</h4>
                  <div className="space-y-1.5">
                    {Object.entries(selectedLead.customFields).map(([key, val]) => (
                      <div key={key} className="text-xs">
                        <span className="text-slate-500 capitalize">{key.replace('_', ' ')}: </span>
                        <span className="font-semibold text-slate-800">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Referrer & Tracking */}
              {selectedLead.meta && (
                <div className="bg-slate-50 border border-slate-200/60 p-3 rounded-xl text-[11px] text-slate-500 space-y-1">
                  <div><strong>Referrer Source:</strong> {selectedLead.meta.referrer}</div>
                  <div><strong>UTM Source / Campaign:</strong> {selectedLead.meta.utm_source} / {selectedLead.meta.utm_campaign}</div>
                </div>
              )}

              {/* Move Stage Buttons */}
              <div className="space-y-2">
                <label className="form-label text-xs">Update Lead Pipeline Stage</label>
                <div className="flex gap-2 flex-wrap">
                  {STAGES.map(stage => (
                    <Button 
                      key={stage} 
                      variant={selectedLead.status === stage ? 'default' : 'outline'}
                      size="sm"
                      className="text-xs"
                      onClick={() => handleStageChange(selectedLead.id, stage)}
                    >
                      {stage}
                    </Button>
                  ))}
                </div>
              </div>

            </CardContent>

            <div className="flex justify-end p-4 border-t gap-2 bg-slate-50 rounded-b-lg">
              <Button variant="outline" onClick={() => setSelectedLead(null)}>Close</Button>
            </div>
          </Card>
        </div>
      )}

    </div>
  );
}
