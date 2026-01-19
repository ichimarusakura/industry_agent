
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, MessageSquarePlus, Trash2, Paperclip, Database, X, FileText, CheckCircle2, Search, UploadCloud } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { KNOWLEDGE_DOCS } from '../mockData';

interface Attachment {
  id: string;
  name: string;
  type: string;
  source: 'local' | 'knowledge';
}

const AIModule: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string; attachments?: Attachment[] }[]>([
    { role: 'ai', content: '您好！我是招商产业助手。您可以直接拖拽文件到此处，或点击下方按钮上传本地资料及选择知识库文档。' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isKnowledgePickerOpen, setIsKnowledgePickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleFileUpload = (files: FileList | File[]) => {
    const newAttachments: Attachment[] = Array.from(files).map(f => ({
      id: Math.random().toString(36).substr(2, 9),
      name: f.name,
      type: f.name.split('.').pop()?.toUpperCase() || 'FILE',
      source: 'local'
    }));
    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const toggleKnowledgeDoc = (doc: any) => {
    const exists = attachments.find(a => a.id === doc.id);
    if (exists) {
      setAttachments(prev => prev.filter(a => a.id !== doc.id));
    } else {
      setAttachments(prev => [...prev, { id: doc.id, name: doc.name, type: doc.type, source: 'knowledge' }]);
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  const handleSend = async () => {
    if ((!input.trim() && attachments.length === 0) || isLoading) return;

    const userMessage = input.trim();
    const currentAttachments = [...attachments];
    
    setInput('');
    setAttachments([]);
    setMessages(prev => [...prev, { role: 'user', content: userMessage || '请基于所附文件进行分析', attachments: currentAttachments }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let contextPrefix = "";
      if (currentAttachments.length > 0) {
        contextPrefix = `[上下文：用户选定了参考资料：${currentAttachments.map(a => a.name).join(', ')}。请结合这些资料的背景知识回答问题。]\n\n`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contextPrefix + (userMessage || "请分析这些文件的内容并给出建议。"),
        config: {
          systemInstruction: "你是一个专业的招商引资和产业分析专家。如果用户有关联资料，你应该假设你已经'阅读'了这些文件并据此提供深度分析。回答需客观、专业、数据驱动。",
        },
      });

      setMessages(prev => [...prev, { role: 'ai', content: response.text || "未能获取有效回复。" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "系统响应超时，请确认网络连接或减少附件数量后重试。" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredDocs = KNOWLEDGE_DOCS.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex overflow-hidden p-6 gap-6 animate-fade-scale relative">
      <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => e.target.files && handleFileUpload(e.target.files)} multiple />

      {/* Sidebar History */}
      <div className="w-80 flex flex-col gap-4">
        <div className="bg-white/80 rounded-[2rem] p-6 border border-slate-100 shadow-sm flex flex-col flex-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black text-slate-800 tracking-wide">对话历史</h3>
            <button className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
             {['长三角纺织业外迁分析', '2024年产业扶持政策整理', '重点装备企业入驻评估'].map((h, i) => (
               <button key={i} className="w-full text-left p-4 rounded-2xl hover:bg-slate-50 text-xs font-bold text-slate-400 transition-all border border-transparent hover:border-slate-100 truncate">
                  {h}
               </button>
             ))}
          </div>
          <button onClick={() => setMessages([{ role: 'ai', content: '新会话已开启，请问有什么可以帮您？' }])} className="mt-4 flex items-center justify-center space-x-2 w-full py-4 bg-blue-50 text-blue-600 rounded-2xl font-black text-xs hover:bg-blue-100 transition-all active:scale-95 shadow-sm shadow-blue-100">
             <MessageSquarePlus className="w-4 h-4" />
             <span>开启新对话</span>
          </button>
        </div>
      </div>

      {/* Chat Area with Drag & Drop */}
      <div 
        className={`flex-1 flex flex-col bg-white/40 rounded-[2.5rem] border ${isDragging ? 'border-blue-400 ring-4 ring-blue-50' : 'border-slate-100/50'} shadow-inner relative overflow-hidden transition-all duration-300`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        {isDragging && (
          <div className="absolute inset-0 z-50 bg-blue-600/10 backdrop-blur-sm flex flex-col items-center justify-center border-4 border-dashed border-blue-400 m-4 rounded-[2rem] animate-in fade-in zoom-in-95">
             <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl mb-4">
                <UploadCloud className="w-10 h-10 text-white" />
             </div>
             <p className="text-blue-600 font-black text-lg">松开以上传资料</p>
             <p className="text-blue-400 text-sm font-bold mt-2">支持 PDF, Word, Excel, Images</p>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
              <div className={`flex items-start max-w-[80%] space-x-4 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${msg.role === 'user' ? 'bg-blue-600' : 'bg-white border border-slate-100'}`}>
                  {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-blue-600" />}
                </div>
                <div className="flex flex-col space-y-2">
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className={`flex flex-wrap gap-2 mb-1 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.attachments.map(att => (
                        <div key={att.id} className="flex items-center space-x-2 bg-slate-100/80 backdrop-blur-sm border border-slate-200 px-3 py-1.5 rounded-xl text-[10px] font-bold text-slate-500 shadow-sm">
                          <FileText className="w-3 h-3 text-blue-500" />
                          <span className="max-w-[100px] truncate">{att.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className={`p-5 rounded-3xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-blue-200' : 'bg-white border border-slate-100 text-slate-700'}`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-blue-300" />
                </div>
                <div className="p-5 rounded-3xl bg-white border border-slate-100 text-slate-300 text-sm italic">正在深入解析关联资料并撰写建议...</div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Improved Input Area */}
        <div className="px-8 pb-8 pt-2">
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4 animate-in slide-in-from-bottom-2 fade-in">
              {attachments.map(att => (
                <div key={att.id} className="group relative flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-2xl text-[11px] font-bold shadow-lg shadow-blue-100">
                  <FileText className="w-3.5 h-3.5 opacity-80" />
                  <span className="max-w-[150px] truncate">{att.name}</span>
                  <button onClick={() => removeAttachment(att.id)} className="ml-2 hover:scale-125 transition-transform text-white/60 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {attachments.length > 0 && (
                <button onClick={() => setAttachments([])} className="text-[10px] text-slate-400 font-bold hover:text-red-500 uppercase tracking-widest px-2 transition-colors">清除全部</button>
              )}
            </div>
          )}

          <div className="relative group flex items-center space-x-4">
            <div className="flex items-center space-x-2 shrink-0">
               <button 
                title="上传本地文件"
                onClick={() => fileInputRef.current?.click()} 
                className="w-14 h-14 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-blue-600 transition-all shadow-sm hover:shadow-md active:scale-90"
               >
                  <Paperclip className="w-6 h-6" />
               </button>
               <button 
                title="从知识库选取"
                onClick={() => setIsKnowledgePickerOpen(true)} 
                className="w-14 h-14 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-cyan-600 transition-all shadow-sm hover:shadow-md active:scale-90"
               >
                  <Database className="w-6 h-6" />
               </button>
            </div>
            
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={attachments.length > 0 ? "针对选中资料进行提问或分析..." : "请输入您的问题..."}
                className="w-full bg-white border border-slate-100 rounded-full py-5 pl-8 pr-16 shadow-2xl shadow-slate-200/30 focus:outline-none focus:ring-4 focus:ring-blue-100/30 focus:border-blue-400 transition-all text-sm font-medium"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-3 top-2.5 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200 disabled:bg-slate-300 disabled:shadow-none"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
          <p className="text-center mt-4 text-[9px] text-slate-300 font-black uppercase tracking-[0.2em] opacity-60">Professional Investment AI Engine · Industry Context Aware</p>
        </div>
      </div>

      {/* Knowledge Picker Refined */}
      {isKnowledgePickerOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-md animate-in fade-in" onClick={() => setIsKnowledgePickerOpen(false)}></div>
          <div className="relative w-full max-w-xl bg-white border border-slate-100 rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in slide-in-from-bottom-10 duration-500">
             <div className="p-10 pb-6">
                <div className="flex items-center justify-between mb-8">
                   <div>
                     <h4 className="text-xl font-black text-slate-800 tracking-tight">知识库选取</h4>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-[0.1em] mt-1">Select Domain Context</p>
                   </div>
                   <button onClick={() => setIsKnowledgePickerOpen(false)} className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full hover:bg-red-50 hover:text-red-500 transition-all">
                      <X className="w-5 h-5" />
                   </button>
                </div>

                <div className="relative mb-8">
                  <Search className="absolute left-5 top-4 w-5 h-5 text-slate-300" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="按文档名称快速检索..." 
                    className="w-full bg-slate-50 border-transparent rounded-[1.5rem] py-4 pl-14 pr-6 text-xs font-black placeholder:text-slate-300 focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-100 transition-all" 
                  />
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2 mb-6">
                   {filteredDocs.length > 0 ? filteredDocs.map(doc => {
                     const isSelected = !!attachments.find(a => a.id === doc.id);
                     return (
                       <div 
                        key={doc.id} 
                        onClick={() => toggleKnowledgeDoc(doc)}
                        className={`group flex items-center justify-between p-5 rounded-[1.8rem] border-2 cursor-pointer transition-all ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-50 hover:bg-slate-50 hover:border-blue-100'}`}
                       >
                         <div className="flex items-center space-x-5">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600'}`}>
                               <FileText className="w-6 h-6" />
                            </div>
                            <div>
                               <p className={`text-sm font-black transition-colors ${isSelected ? 'text-white' : 'text-slate-800'}`}>{doc.name}</p>
                               <div className="flex items-center space-x-3 mt-1.5">
                                 <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${isSelected ? 'bg-white/10 text-white/80' : 'bg-slate-50 text-slate-400'}`}>{doc.type}</span>
                                 <span className={`text-[10px] font-bold ${isSelected ? 'text-white/60' : 'text-slate-300'}`}>· {doc.cat}</span>
                               </div>
                            </div>
                         </div>
                         {isSelected ? (
                           <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                             <CheckCircle2 className="w-4 h-4 text-blue-600" />
                           </div>
                         ) : (
                           <div className="w-6 h-6 border-2 border-slate-100 rounded-full group-hover:border-blue-200 transition-all"></div>
                         )}
                       </div>
                     );
                   }) : (
                     <div className="py-12 text-center text-slate-300 font-bold text-xs uppercase tracking-widest">未找到相关文档</div>
                   )}
                </div>
             </div>
             <div className="p-10 pt-6 bg-slate-50/80 backdrop-blur-sm flex items-center justify-between border-t border-slate-100">
                <div className="flex flex-col">
                  <span className="text-sm font-black text-slate-800">已选 {attachments.filter(a => a.source === 'knowledge').length} 个文档</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Ready for context injection</span>
                </div>
                <button 
                  onClick={() => setIsKnowledgePickerOpen(false)}
                  className="px-10 py-4 bg-blue-600 text-white text-xs font-black rounded-2xl shadow-xl shadow-blue-200 active:scale-95 transition-all hover:bg-blue-700"
                >
                  确认并导入上下文
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIModule;
