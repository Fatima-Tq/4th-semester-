import React from 'react';
import {
  Search,
  Edit3,
  MoreHorizontal,
  Phone,
  Video,
  Send,
  Paperclip,
  Smile,
  CheckCheck
} from 'lucide-react';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import useAuthStore from '../../store/authStore';

export default function MessageCenter() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [selectedUser, setSelectedUser] = React.useState(null);
  const [msgContent, setMsgContent] = React.useState('');

  const { data: usersData } = useQuery({
    queryKey: ['users'],
    queryFn: () => api.get('/users')
  });

  const { data: msgsData, isLoading: isMsgsLoading } = useQuery({
    queryKey: ['messages'],
    queryFn: () => api.get('/messages'),
    refetchInterval: 5000 // Poll every 5 seconds for new messages
  });

  const sendMutation = useMutation({
    mutationFn: (newMsg) => api.post('/messages', newMsg),
    onSuccess: () => {
      setMsgContent('');
      queryClient.invalidateQueries(['messages']);
    }
  });

  const allUsers = usersData?.data?.users || [];
  const allMessages = msgsData?.data?.messages || [];

  const handleSend = (e) => {
    e.preventDefault();
    if (!msgContent.trim() || !selectedUser) return;
    sendMutation.mutate({ receiver_id: selectedUser.id, content: msgContent });
  };

  // Filter messages for current conversation
  const currentChatMessages = allMessages.filter(m =>
    (m.sender_id === user.id && m.receiver_id === selectedUser?.id) ||
    (m.sender_id === selectedUser?.id && m.receiver_id === user.id)
  );

  return (
    <div className="h-[calc(100vh-160px)] flex gap-6 animate-in fade-in zoom-in duration-500">
      {/* Sidebar - Staff List */}
      <div className="w-96 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-50">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Staff Chat</h2>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search staff..."
              className="w-full bg-slate-50 border-none rounded-2xl py-3 pl-12 pr-4 text-sm outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {allUsers.filter(u => u.id !== user.id).map((staff) => (
            <div
              key={staff.id}
              onClick={() => setSelectedUser(staff)}
              className={`p-4 border-b border-slate-50 cursor-pointer transition-all flex gap-4 ${selectedUser?.id === staff.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'hover:bg-slate-50'}`}
            >
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-bold text-primary">
                {staff.email[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-800 truncate">{staff.email}</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase">{staff.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {selectedUser ? (
        <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold">
                {selectedUser.email[0].toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{selectedUser.email}</h3>
                <p className="text-[10px] text-teal-500 font-bold">Active Chat</p>
              </div>
            </div>
          </div>

          <div className="flex-1 p-8 overflow-y-auto bg-slate-50/30 flex flex-col gap-4">
            {currentChatMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender_id === user.id ? 'flex-row-reverse' : ''} gap-4`}>
                <div className={`p-4 rounded-2xl max-w-md ${msg.sender_id === user.id ? 'bg-primary text-white rounded-br-none shadow-lg' : 'bg-white text-slate-700 rounded-bl-none shadow-sm border border-slate-100'}`}>
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <span className={`text-[9px] mt-2 block ${msg.sender_id === user.id ? 'text-white/70' : 'text-slate-400'}`}>
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-6 border-t border-slate-50">
            <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 bg-transparent border-none outline-none text-sm px-4"
                value={msgContent}
                onChange={(e) => setMsgContent(e.target.value)}
              />
              <button
                type="submit"
                className="p-4 bg-primary text-white rounded-xl shadow-lg hover:bg-primary-dark transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 italic">
          Select a staff member to start chatting
        </div>
      )}
    </div>
  );
}
