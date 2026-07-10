// context.js — PROTOTYPE ONLY.
//
// Everything in this file is sample data and a small scripted script for the
// AI assistant demo. None of it talks to a backend. It's loaded as a plain
// global script before app.jsx (same convention config.js used in the real
// app), so it just assigns onto `window`.
//
// See app.jsx's getSeedData()/SEED_GOOGLE_EVENTS() for where this gets read,
// and matchScriptedResponse() below for how the assistant panel "decides"
// what to do — real tool execution, scripted decision-making.

(function(){

  function todayISO(){
    const d = new Date();
    const off = d.getTimezoneOffset();
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
  }
  function addDays(iso, n){
    const d = new Date(iso + 'T00:00:00');
    d.setDate(d.getDate() + n);
    const off = d.getTimezoneOffset();
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
  }
  function todayWeekdayIdx(){ return (new Date().getDay() + 6) % 7; } // Mon=0..Sun=6

  const today = todayISO();
  const mentorWeekday = (todayWeekdayIdx() + 2) % 7;

  /* ---------- Sample data ---------- */

  window.PROTOTYPE_SEED = {
    categoryCounter: 5,

    meetings: [
      { id: 'seed-m1', name: 'POD Connect',        type: 'pod',      weekday: todayWeekdayIdx(), time: '11:00', duration: 30, cadence: 'weekly' },
      { id: 'seed-m2', name: 'Design Mentor Sync', type: 'mentor',   weekday: mentorWeekday,     time: '15:00', duration: 30, cadence: 'weekly' },
      { id: 'seed-m3', name: 'Sprint Call',        type: 'sprint',   weekday: todayWeekdayIdx(), time: '17:00', duration: 45, cadence: 'fortnightly', parity: 'A' }
    ],

    tasks: [
      {
        id: 'seed-t1', theme: 'discovery', title: 'Prep deck for Demo Walkthrough Sync', status: 'todo', atRisk: false,
        startDate: addDays(today, -1), endDate: today, notes: 'Cover the Smart Day Planner and assistant sections.',
        link: '', closingRemark: '', weight: 2, completedAt: '', estimatedDuration: 45,
        meetingId: 'seed-meet-demo', subtasks: []
      },
      {
        id: 'seed-t2', theme: 'docs', title: 'Review PRD for onboarding flow', status: 'todo', atRisk: false,
        startDate: addDays(today, -2), endDate: today, notes: '', link: '', closingRemark: '',
        weight: 2, completedAt: '', estimatedDuration: 60, subtasks: []
      },
      {
        id: 'seed-t3', theme: 'testing', title: 'Fix pagination bug in weekly report', status: 'todo', atRisk: true,
        startDate: addDays(today, -8), endDate: addDays(today, -5), notes: '', link: '', closingRemark: '',
        weight: 3, completedAt: '', estimatedDuration: 90, subtasks: []
      },
      {
        id: 'seed-t4', theme: 'proto', title: 'Update analytics dashboard mock', status: 'todo', atRisk: false,
        startDate: addDays(today, -4), endDate: addDays(today, -2), notes: '', link: '', closingRemark: '',
        weight: 1, completedAt: '', estimatedDuration: 60, subtasks: []
      },
      {
        id: 'seed-t5', theme: 'docs', title: 'Draft onboarding survey questions', status: 'todo', atRisk: false,
        startDate: today, endDate: addDays(today, 3), notes: '', link: '', closingRemark: '',
        weight: 1, completedAt: '', estimatedDuration: 30, subtasks: []
      },
      {
        id: 'seed-t6', theme: 'discovery', title: 'Competitive audit doc', status: 'todo', atRisk: false,
        startDate: addDays(today, -1), endDate: today, notes: '', link: '', closingRemark: '',
        weight: 1, completedAt: '', estimatedDuration: null, subtasks: []
      },
      {
        id: 'seed-t7', theme: 'docs', title: 'Q3 roadmap slide', status: 'done', atRisk: false,
        startDate: addDays(today, -6), endDate: addDays(today, -1), notes: '',
        closingRemark: 'Shared with leads, no changes needed.', link: '',
        weight: 2, completedAt: addDays(today, -1), estimatedDuration: 120, subtasks: []
      },
      {
        id: 'seed-t8', theme: 'discovery', title: 'User interview synthesis', status: 'progress', atRisk: false,
        startDate: addDays(today, -3), endDate: addDays(today, 1), notes: '', link: '', closingRemark: '',
        weight: 2, completedAt: '', estimatedDuration: 90,
        subtasks: [
          { id: 'seed-st1', title: 'Transcribe interviews', done: true,  startDate: '', endDate: '' },
          { id: 'seed-st2', title: 'Tag recurring themes',   done: true,  startDate: '', endDate: '' },
          { id: 'seed-st3', title: 'Write summary doc',      done: false, startDate: '', endDate: addDays(today, 1) }
        ]
      },
      {
        id: 'seed-t9', theme: 'testing', title: 'Sprint retro notes', status: 'todo', atRisk: false,
        startDate: today, endDate: today, notes: '', link: '', closingRemark: '',
        weight: 1, completedAt: '', estimatedDuration: 20, subtasks: []
      }
    ],

    pendingMeetings: [
      { id: 'seed-pm1', title: '1:1 with design lead', targetDate: addDays(today, 2), notes: 'Need to find a slot next week.' }
    ],

    plannedMeetings: [
      {
        id: 'seed-meet-demo', title: 'Demo Walkthrough Sync', date: today, time: '14:00', duration: 30,
        agenda: ['Walk through Smart Day Planner', 'Show assistant confirm-before-write flow', 'Q&A'],
        notes: '', kind: 'meeting', type: 'other'
      }
    ],

    quickLinks: [
      { id: 'seed-ql1', label: 'Onboarding PRD',        url: 'https://docs.google.com/document/d/placeholder',      type: 'doc',   tag: 'Quick Access' },
      { id: 'seed-ql2', label: 'Weekly metrics sheet',  url: 'https://docs.google.com/spreadsheets/d/placeholder',  type: 'sheet', tag: 'Quick Access' },
      { id: 'seed-ql3', label: 'Buildathon deck',       url: 'https://docs.google.com/presentation/d/placeholder', type: 'slide', tag: 'Archives' },
      { id: 'seed-ql4', label: 'Design assets folder',  url: 'https://drive.google.com/drive/folders/placeholder', type: 'drive', tag: 'Masters' }
    ],
    linkTags: ['Quick Access', 'Archives', 'Masters'],

    stickyNotes: [
      { id: 'seed-sn1', text: 'Ping design lead about the audit doc feedback', createdAt: today }
    ]
  };

  // Sample "synced" Google Calendar events, used only when Link Google Calendar
  // is clicked in the prototype (see the in-app note next to that panel).
  window.PROTOTYPE_GOOGLE_EVENTS = [
    { id: 'gcal-1', title: 'Cross-team sync (sample)', start: today + 'T10:00:00', end: today + 'T10:30:00' },
    { id: 'gcal-2', title: 'Coffee chat (sample)',      start: today + 'T16:00:00', end: today + 'T16:20:00' }
  ];

  /* ---------- Scripted assistant ---------- */
  // Real tool execution (see executeAssistantTool in app.jsx), scripted decision
  // of *which* tool to call. Keyword-matched against a handful of sample prompts —
  // anything else gets an honest "this is a scripted demo" fallback rather than
  // pretending to understand.

  window.SCRIPTED_ASSISTANT_SUGGESTIONS = ["what's overdue?", 'add a task to review the deck', 'plan my day'];

  window.matchScriptedResponse = function(userText){
    const t = (userText || '').toLowerCase();

    if (t.includes('overdue') || t.includes('backlog')) {
      return {
        reply: 'Let me check your open tasks.',
        toolCalls: [{ name: 'get_app_context', input: {} }],
        postRead: function(resultJson){
          try {
            const data = JSON.parse(resultJson);
            const asOf = data.date;
            const overdue = (data.openTasks || []).filter(function(x){ return x.endDate && x.endDate < asOf; });
            if (!overdue.length) return "Nothing's overdue right now — nice.";
            const list = overdue.map(function(x){ return '"' + x.title + '"'; }).join(', ');
            return overdue.length + (overdue.length > 1 ? ' tasks are' : ' task is') + ' overdue: ' + list +
              '. The planner treats these as backlog — filled in oldest-first, using whatever time is left over after today\'s real priorities, not silently ignored.';
          } catch (e) {
            return "Here's your current task list.";
          }
        }
      };
    }

    if (t.includes('add a task') || t.includes('create a task') || t.includes('review the deck')) {
      return {
        reply: "Sure — I'll add that.",
        toolCalls: [{ name: 'create_task', input: { title: 'Review the deck', categoryId: 'docs', estimatedDuration: 45 } }],
        followUp: 'Done — added to Documentation & Reviews. In the full app this would also resolve a due date like "Friday" for real; here that part\'s a scripted stand-in.'
      };
    }

    if (t.includes('plan my day') || t.includes('plan the day') || t.includes('smart plan') || t.includes('schedule my day')) {
      return {
        reply: 'Running the day planner now — this part is completely real, not scripted.',
        toolCalls: [{ name: 'preview_day_plan', input: {} }],
        followUp: "That's today's actual proposed plan: meeting prep first, then today's tasks, then backlog filling in whatever's left. Take a look at the preview that just opened — you can edit it too."
      };
    }

    return {
      reply: "This is a scripted demo, so it only recognizes a few sample prompts — try one of the suggestions below. The full app runs a live, tool-calling Claude connection that can reason about anything you ask, not just these.",
      toolCalls: []
    };
  };

})();
