import React, { useState } from 'react';
import { Send, HelpCircle, Bot, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';

interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  status: 'Open' | 'Resolved';
  lastUpdated: string;
}

const mockTickets: SupportTicket[] = [
  { id: 'TCK-4819', subject: 'Refund validation on cancelled air freight', category: 'Billing', status: 'Open', lastUpdated: '2026-07-04' },
  { id: 'TCK-4780', subject: 'Frankfurt Customs hold verification details', category: 'Compliance', status: 'Open', lastUpdated: '2026-07-03' },
  { id: 'TCK-4601', subject: 'Shopify address field sync error', category: 'Integrations', status: 'Resolved', lastUpdated: '2026-06-25' },
];

export const Support: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: 'Hello! I am the Airbeez Operations Assistant. Query me regarding container tracking nodes, custom codes, or billing details.' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response logic
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    let botReply = "I am processing your query. For active transits, please quote the Shipment ID (e.g. SH-98124 or SH-98119).";
    if (userMsg.toLowerCase().includes('sh-98119') || userMsg.toLowerCase().includes('hold')) {
      botReply = "Shipment SH-98119 is held at Frankfurt Customs. Action Required: Please upload the missing Commercial Invoice and tax number registration copies in the Document Center to proceed.";
    } else if (userMsg.toLowerCase().includes('sh-98124') || userMsg.toLowerCase().includes('transit')) {
      botReply = "Shipment SH-98124 is currently in transit. The cargo flight departed JFK Hub NY on schedule. Expected delivery in London Heathrow on July 8, 2026.";
    } else if (userMsg.toLowerCase().includes('wallet') || userMsg.toLowerCase().includes('balance')) {
      botReply = "Your wallet balance is $2,450.75 USD. You can add more pre-funded shipping credits at any time in the Wallet Ledger section.";
    }

    setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    setIsTyping(false);
  };

  const columns = [
    { key: 'id', header: 'Ticket ID', render: (row: SupportTicket) => <span className="font-bold text-primary-950">{row.id}</span> },
    { key: 'subject', header: 'Subject Title', render: (row: SupportTicket) => <span className="text-gray-700 font-semibold">{row.subject}</span> },
    { key: 'category', header: 'Category', render: (row: SupportTicket) => <span className="text-gray-500 font-semibold text-xs">{row.category}</span> },
    { key: 'lastUpdated', header: 'Last Updated', render: (row: SupportTicket) => <span className="text-gray-400 font-semibold">{row.lastUpdated}</span> },
    { key: 'status', header: 'Status', render: (row: SupportTicket) => (
        <Badge variant={row.status === 'Open' ? 'warning' : 'success'}>
          {row.status}
        </Badge>
      )
    },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h1 className="text-2xl font-bold font-heading text-primary-950 tracking-tight my-0">Operations Helpdesk</h1>
        <p className="text-sm text-gray-500 font-medium">Contact support, create customs SLA tickets, or talk with the operations chatbot</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: AI Support Chatbot */}
        <Card isHoverable={false} className="lg:col-span-5 flex flex-col h-[520px] justify-between p-5">
          <div className="border-b border-gray-50 pb-3 flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
              <Bot className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-sm text-primary-950">Airbeez Operations Assistant</h3>
              <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online &bull; Instant SLA Response
              </span>
            </div>
          </div>

          {/* Message scroll panel */}
          <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-3 pr-1">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed font-semibold ${
                  msg.sender === 'bot' 
                    ? 'bg-gray-100 text-gray-700 self-start' 
                    : 'bg-primary-600 text-white self-end'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="bg-gray-100 text-gray-400 self-start max-w-[85%] rounded-2xl p-3 text-xs font-semibold animate-pulse">
                Assistant is checking cargo database...
              </div>
            )}
          </div>

          {/* Form input */}
          <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-gray-50 pt-4">
            <div className="flex-1">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about SH-98119, wallet balance..."
                className="w-full text-xs font-semibold px-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-hidden focus:border-primary-500 focus:bg-white"
              />
            </div>
            <Button type="submit" size="sm" className="px-3">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </Card>

        {/* Right Column: Support Tickets list */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Card isHoverable={false} className="flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-gray-50 pb-2">
              <h3 className="font-heading font-bold text-base text-primary-950 flex items-center gap-1.5">
                <MessageSquare className="h-4.5 w-4.5 text-primary-600" /> Active Operations Tickets
              </h3>
              <Button variant="outline" size="sm" className="text-xs">
                Create Ticket
              </Button>
            </div>
            <Table columns={columns} data={mockTickets} emptyMessage="No support tickets registered." />
          </Card>
        </div>
      </div>
    </div>
  );
};
