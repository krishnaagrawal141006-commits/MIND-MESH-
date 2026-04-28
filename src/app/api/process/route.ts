import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { transcript } = body;

    if (!transcript) {
      return NextResponse.json({ error: 'Transcript is required' }, { status: 400 });
    }

    // In a real application, you would call OpenAI here using process.env.OPENAI_API_KEY.
    // For this example, we mock the AI response based on the prompt instructions.
    
    const mockSummary = "The team discussed the Q3 product roadmap. The primary focus is on improving the onboarding experience and launching the new analytics dashboard. John will handle the design phase while Sarah oversees backend integration. The launch target is end of August.";
    
    const mockBulletPoints = [
      "Q3 product roadmap focus: Onboarding & Analytics",
      "John to design onboarding flow",
      "Sarah to build analytics backend",
      "Target launch date: Late August"
    ];

    const mockTasks = [
      { id: 't1', title: 'Design new onboarding flow', assignee: 'John', completed: false },
      { id: 't2', title: 'Set up analytics database', assignee: 'Sarah', completed: false },
      { id: 't3', title: 'Schedule Q3 kickoff meeting', assignee: 'Unassigned', completed: false }
    ];

    const mockMindmap = {
      nodes: [
        { id: '1', data: { label: 'Q3 Roadmap' }, position: { x: 250, y: 0 }, className: 'mindmap-node root' },
        { id: '2', data: { label: 'Onboarding' }, position: { x: 100, y: 100 }, className: 'mindmap-node' },
        { id: '3', data: { label: 'Analytics' }, position: { x: 400, y: 100 }, className: 'mindmap-node' },
        { id: '4', data: { label: 'Design (John)' }, position: { x: 100, y: 200 }, className: 'mindmap-node task' },
        { id: '5', data: { label: 'Backend (Sarah)' }, position: { x: 400, y: 200 }, className: 'mindmap-node task' },
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2', animated: true },
        { id: 'e1-3', source: '1', target: '3', animated: true },
        { id: 'e2-4', source: '2', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
      ]
    };

    const mockClarityScore = 85;

    return NextResponse.json({
      summary: mockSummary,
      bulletPoints: mockBulletPoints,
      tasks: mockTasks,
      mindmap: mockMindmap,
      clarityScore: mockClarityScore
    });

  } catch (error) {
    console.error('Error processing transcript:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
