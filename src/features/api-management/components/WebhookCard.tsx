import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Webhook, WebhookDeliveryLog } from '../types/apiManagement.types';
import { useTestWebhookMutation } from '../services/apiManagementService';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Play, 
  Terminal, 
  ChevronDown, 
  ChevronUp, 
  AlertCircle, 
  CheckCircle, 
  Activity, 
  ShieldAlert,
  Loader2,
  Clock
} from 'lucide-react';
import { cn } from '@/utils/cn';

interface WebhookCardProps {
  webhook: Webhook;
}

export const WebhookCard: React.FC<WebhookCardProps> = ({ webhook }) => {
  const testMutation = useTestWebhookMutation();
  
  // UI Expanders
  const [showLogs, setShowLogs] = useState(false);
  const [testResult, setTestResult] = useState<WebhookDeliveryLog | null>(null);
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const handleTestWebhook = () => {
    setTestResult(null);
    testMutation.mutate({
      webhookId: webhook.id,
      url: webhook.url
    }, {
      onSuccess: (data) => {
        setTestResult(data);
      }
    });
  };

  const toggleExpandLog = (logId: string) => {
    setExpandedLogId(prev => prev === logId ? null : logId);
  };

  return (
    <Card 
      isHoverable={false} 
      className="p-5 border border-white/40 shadow-glass glass-panel text-left space-y-4"
    >
      {/* Header and status */}
      <div className="flex flex-wrap justify-between items-start gap-3">
        <div className="space-y-1 min-w-0 max-w-full">
          <span className="font-mono text-xs font-bold text-gray-900 truncate block">
            {webhook.url}
          </span>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {webhook.events.map(ev => (
              <Badge key={ev} variant="default" className="bg-gray-50 border-gray-150 text-gray-600 lowercase text-[9px] px-1.5 py-0.5">
                {ev}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={webhook.status === 'Active' ? 'success' : 'error'}>
            {webhook.status}
          </Badge>
        </div>
      </div>

      {/* Failing status suggestion banner */}
      {webhook.status === 'Failing' && (
        <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex gap-2 text-rose-700 text-[11px] leading-relaxed">
          <ShieldAlert className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Endpoint is failing connection checks.</span> Last attempt returned 500 error code. Please verify your listener endpoint handles HTTP POST requests.
          </div>
        </div>
      )}

      {/* Webhook Meta detail */}
      <div className="flex justify-between items-center text-[10px] font-bold text-gray-400 border-t border-gray-100/50 pt-3">
        <span>Last Triggered: <span className="text-gray-600">{webhook.lastTriggered}</span></span>
        
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleTestWebhook}
            disabled={testMutation.isPending}
            className="bg-white border-gray-150 text-gray-700 py-1.5 px-3 rounded-xl inline-flex items-center gap-1 text-[10px]"
          >
            {testMutation.isPending ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" /> Ping test...
              </>
            ) : (
              <>
                <Play className="h-3 w-3" /> Test Connection
              </>
            )}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowLogs(!showLogs)}
            className="bg-white border-gray-150 text-gray-700 py-1.5 px-3 rounded-xl inline-flex items-center gap-1 text-[10px]"
          >
            <Activity className="h-3 w-3" /> 
            <span>{showLogs ? 'Hide Logs' : 'View Logs'}</span>
            {showLogs ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </Button>
        </div>
      </div>

      {/* Test Ping result height expander */}
      <AnimatePresence>
        {testResult && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className={cn(
              'p-4 border rounded-2xl space-y-3 mt-1',
              testResult.statusCode === 200 
                ? 'bg-emerald-500/5 border-emerald-200 text-emerald-800' 
                : 'bg-rose-500/5 border-rose-200 text-rose-800'
            )}>
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span className="font-heading font-black text-xs flex items-center gap-1.5">
                  {testResult.statusCode === 200 
                    ? <CheckCircle className="h-4 w-4 text-emerald-500" /> 
                    : <AlertCircle className="h-4 w-4 text-rose-500" />
                  }
                  Test Ping Code: {testResult.statusCode} {testResult.statusCode === 200 ? 'OK' : 'Error'}
                </span>
                <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {testResult.duration}ms latency
                </span>
              </div>

              {/* Payload detail */}
              <div className="space-y-1.5 text-[10px] font-semibold text-left">
                <div className="flex justify-between text-[9px] uppercase tracking-wider text-gray-450">
                  <span>Outgoing payload</span>
                </div>
                <pre className="p-2.5 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl font-mono text-[9px] leading-relaxed overflow-x-auto">
                  {testResult.payload}
                </pre>

                <div className="flex justify-between text-[9px] uppercase tracking-wider text-gray-450 pt-1">
                  <span>Server response body</span>
                </div>
                <pre className="p-2.5 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl font-mono text-[9px] leading-relaxed overflow-x-auto">
                  {testResult.response}
                </pre>
              </div>

              <div className="text-right">
                <button 
                  onClick={() => setTestResult(null)}
                  className="text-[9px] font-black uppercase text-gray-400 hover:text-gray-600 transition-colors"
                >
                  Dismiss test
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logs section timeline height expander */}
      <AnimatePresence>
        {showLogs && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="border-t border-gray-100/50 pt-4 space-y-3 text-left">
              <span className="text-[10px] font-bold text-gray-450 uppercase tracking-widest block">Delivery logs history</span>
              
              {webhook.logs.length === 0 ? (
                <div className="text-xs text-gray-400 italic text-center py-2">No event triggers logged yet.</div>
              ) : (
                <div className="space-y-2">
                  {webhook.logs.map((log) => {
                    const isExpanded = expandedLogId === log.id;
                    return (
                      <div key={log.id} className="border border-gray-100/60 rounded-xl overflow-hidden bg-white/40">
                        {/* Summary Header */}
                        <div 
                          onClick={() => toggleExpandLog(log.id)}
                          className="p-3 flex justify-between items-center gap-3 cursor-pointer hover:bg-gray-50/40 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              'h-2 w-2 rounded-full',
                              log.statusCode === 200 ? 'bg-emerald-500' : 'bg-rose-500'
                            )} />
                            <span className="font-bold text-gray-700 font-mono text-[10px]">{log.event}</span>
                          </div>

                          <div className="flex items-center gap-3 font-bold text-gray-400 text-[10px]">
                            <span className={cn(
                              log.statusCode === 200 ? 'text-emerald-600' : 'text-rose-600'
                            )}>
                              {log.statusCode}
                            </span>
                            <span>{log.timestamp.split(' ')[1]}</span>
                            {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                          </div>
                        </div>

                        {/* Details log JSON panel */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-3 border-t border-gray-100 bg-gray-50/50 text-[9px] space-y-2 leading-none">
                                <div className="flex justify-between text-gray-450">
                                  <span>Time: {log.timestamp}</span>
                                  <span>Latency: {log.duration}ms</span>
                                </div>
                                
                                <div className="space-y-1">
                                  <span className="font-bold text-gray-500 block">Payload</span>
                                  <pre className="p-2 bg-slate-900 text-slate-200 border border-slate-800 rounded-lg font-mono leading-relaxed overflow-x-auto">
                                    {log.payload}
                                  </pre>
                                </div>

                                <div className="space-y-1 pt-1">
                                  <span className="font-bold text-gray-500 block">Response</span>
                                  <pre className="p-2 bg-slate-900 text-slate-200 border border-slate-800 rounded-lg font-mono leading-relaxed overflow-x-auto">
                                    {log.response}
                                  </pre>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </Card>
  );
};
