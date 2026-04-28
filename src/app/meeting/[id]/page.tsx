"use client"

import { useState, useCallback, useEffect } from "react"
import { ArrowLeft, CheckCircle2, Circle, List, BrainCircuit, Share2, Download } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ReactFlow, Background, Controls, applyNodeChanges, applyEdgeChanges, NodeChange, EdgeChange, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

export default function MeetingPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<'summary' | 'tasks' | 'mindmap'>('mindmap')
  
  // Mock data that would normally come from the API
  const meeting = {
    title: "Q3 Roadmap Planning",
    date: "Oct 15, 2026",
    clarityScore: 92,
    summary: "The team discussed the Q3 product roadmap. The primary focus is on improving the onboarding experience and launching the new analytics dashboard. John will handle the design phase while Sarah oversees backend integration.",
    tasks: [
      { id: 1, title: 'Design new onboarding flow', assignee: 'John', completed: true },
      { id: 2, title: 'Set up analytics database', assignee: 'Sarah', completed: false },
      { id: 3, title: 'Schedule Q3 kickoff meeting', assignee: 'Unassigned', completed: false }
    ]
  }

  // Mind map state
  const initialNodes: Node[] = [
    { id: '1', data: { label: 'Q3 Roadmap' }, position: { x: 400, y: 150 }, style: { background: 'rgba(139, 92, 246, 0.2)', color: '#fff', border: '1px solid rgba(139, 92, 246, 0.5)', borderRadius: '8px', padding: '10px 20px', fontWeight: 'bold' } },
    { id: '2', data: { label: 'Onboarding' }, position: { x: 200, y: 250 }, style: { background: 'rgba(255, 255, 255, 0.05)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px', padding: '10px 20px' } },
    { id: '3', data: { label: 'Analytics' }, position: { x: 600, y: 250 }, style: { background: 'rgba(255, 255, 255, 0.05)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px', padding: '10px 20px' } },
    { id: '4', data: { label: 'Design (John)' }, position: { x: 100, y: 350 }, style: { background: 'rgba(6, 182, 212, 0.1)', color: '#06b6d4', border: '1px dashed rgba(6, 182, 212, 0.5)', borderRadius: '8px', padding: '8px 16px', fontSize: '12px' } },
    { id: '5', data: { label: 'Backend (Sarah)' }, position: { x: 600, y: 350 }, style: { background: 'rgba(6, 182, 212, 0.1)', color: '#06b6d4', border: '1px dashed rgba(6, 182, 212, 0.5)', borderRadius: '8px', padding: '8px 16px', fontSize: '12px' } },
  ];
  
  const initialEdges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: 'rgba(255,255,255,0.2)' } },
    { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: 'rgba(255,255,255,0.2)' } },
    { id: 'e2-4', source: '2', target: '4', style: { stroke: 'rgba(255,255,255,0.2)' } },
    { id: 'e3-5', source: '3', target: '5', style: { stroke: 'rgba(255,255,255,0.2)' } },
  ];

  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  return (
    <div className="flex flex-col h-screen bg-[#050505]">
      {/* Header */}
      <header className="h-16 border-b border-white/5 glass flex items-center justify-between px-6 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-heading font-bold">{meeting.title}</h1>
            <p className="text-xs text-white/50">{meeting.date}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-sm font-medium">
            Clarity Score: {meeting.clarityScore}%
          </div>
          <button className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Details */}
        <aside className="w-[400px] border-r border-white/5 bg-white/[0.02] flex flex-col shrink-0">
          <div className="flex border-b border-white/5">
            <button 
              onClick={() => setActiveTab('summary')}
              className={`flex-1 py-4 text-sm font-medium relative ${activeTab === 'summary' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
            >
              Summary
              {activeTab === 'summary' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-violet" />}
            </button>
            <button 
              onClick={() => setActiveTab('tasks')}
              className={`flex-1 py-4 text-sm font-medium relative ${activeTab === 'tasks' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
            >
              Tasks
              {activeTab === 'tasks' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-violet" />}
            </button>
            <button 
              onClick={() => setActiveTab('mindmap')}
              className={`flex-1 py-4 text-sm font-medium relative ${activeTab === 'mindmap' ? 'text-white' : 'text-white/50 hover:text-white/80'} md:hidden`}
            >
              Mind Map
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'summary' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <List className="w-4 h-4 text-brand-violet" /> TL;DR
                  </h3>
                  <p className="text-white/70 leading-relaxed text-sm">
                    {meeting.summary}
                  </p>
                </div>
                
                <div className="glass-card p-4 border-brand-violet/20 bg-brand-violet/5">
                  <h4 className="text-sm font-bold text-brand-violet mb-2">Key Insights</h4>
                  <ul className="space-y-2 text-sm text-white/80">
                    <li className="flex gap-2"><span className="text-brand-violet">•</span> Onboarding is top priority</li>
                    <li className="flex gap-2"><span className="text-brand-violet">•</span> Analytics needs new DB structure</li>
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'tasks' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {meeting.tasks.map(task => (
                  <div key={task.id} className="glass-card p-4 flex items-start gap-3">
                    <button className="mt-0.5">
                      {task.completed ? 
                        <CheckCircle2 className="w-5 h-5 text-brand-cyan" /> : 
                        <Circle className="w-5 h-5 text-white/30" />
                      }
                    </button>
                    <div>
                      <p className={`text-sm ${task.completed ? 'text-white/50 line-through' : 'text-white'}`}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px]">
                          {task.assignee.charAt(0)}
                        </div>
                        <span className="text-xs text-white/50">{task.assignee}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
            
            {/* Mind map mobile view */}
            {activeTab === 'mindmap' && (
              <div className="md:hidden h-full flex items-center justify-center text-center text-white/50">
                <p>Mind map is best viewed on a larger screen.</p>
              </div>
            )}
          </div>
        </aside>

        {/* Right Area - Mind Map (Visible on md+) */}
        <div className={`flex-1 relative ${activeTab === 'mindmap' ? 'block' : 'hidden md:block'}`}>
          <div className="absolute top-4 left-4 z-10 glass px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-xl">
            <BrainCircuit className="w-4 h-4 text-brand-violet" /> Interactive Mind Map
          </div>
          
          <div className="w-full h-full bg-[#0a0a0a]">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              fitView
              colorMode="dark"
            >
              <Background color="#fff" gap={16} size={1} opacity={0.05} />
              <Controls className="glass !border-white/10 !bg-white/5" />
            </ReactFlow>
          </div>
        </div>
      </main>
    </div>
  )
}
