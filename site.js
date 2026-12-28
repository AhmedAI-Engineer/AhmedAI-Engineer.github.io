'use strict';

const projects = [
  {
    "id": "deaf-connect",
    "title": "Deaf Connect AI",
    "app": "https://deaf-connect-ai-website.vercel.app/",
    "repo": "https://github.com/AhmedAI-Engineer/Deaf-Connect",
    "post": "https://www.linkedin.com/feed/update/urn:li:activity:7498663839807451136/",
    "tools": [
      "TensorFlow",
      "MediaPipe",
      "FastAPI",
      "Streamlit",
      "Web Speech API"
    ],
    "stats": [
      [
        "85–95%",
        "Test accuracy"
      ],
      [
        "16",
        "Supported signs"
      ]
    ],
    "method": [
      "MediaPipe follows 21 landmarks on each hand. Their 3D coordinates give the model 126 values per frame.",
      "A five-layer Keras network identifies a sign. A six-frame stability filter and a cooldown help avoid repeated predictions.",
      "Ten sentence templates turn sign sequences into phrases. The app can read them aloud or transcribe the other person’s speech."
    ],
    "note": "Try the three-sign sequences in the demo. The last line is a sample request body for the /build-sentence endpoint.",
    "sample": "who → can → help\n“Who can help me?”\n\ngo → store → now\n“Let’s go to the store now.”\n\nSupported signs\naccident, breathe, can, drink, family, go, help, lonely, mother, now, store, support, we, what, who, wrong\n\n{ \"words\": [\"family\", \"support\", \"now\"] }"
  },
  {
    "id": "neuroscan",
    "title": "NeuroScan AI",
    "app": "https://neuro-scan-ai-kappa.vercel.app/",
    "repo": "https://github.com/AhmedAI-Engineer/NeuroScan-AI",
    "post": "https://www.linkedin.com/feed/update/urn:li:activity:7500164158752178178/",
    "tools": [
      "MobileNetV2",
      "TensorFlow.js",
      "FastAPI",
      "React",
      "Docker"
    ],
    "stats": [
      [
        "82.1%",
        "Test accuracy"
      ],
      [
        "0.82",
        "Macro F1 score"
      ]
    ],
    "method": [
      "I fine-tuned MobileNetV2 and evaluated it on 1,600 held-out MRI scans across four categories.",
      "I converted the Keras weights to TensorFlow.js and checked that predictions matched across 32 test cases.",
      "The React interface runs inference in the browser. The project also includes a FastAPI backend and Docker configuration."
    ],
    "note": "Use one of the four bundled examples in the live research demo. The project is an educational classifier and is unsuitable for clinical decisions.",
    "sample": "Example categories\n• Glioma\n• Meningioma\n• No tumor\n• Pituitary\n\nModel input\n224 × 224 pixels, RGB\nScale each color value by 1/255."
  },
  {
    "id": "career-copilot",
    "title": "AI Career Copilot",
    "app": "https://ahmedai-engineer.github.io/AI-Career-Copilot-multi-agent-system/",
    "repo": "https://github.com/AhmedAI-Engineer/AI-Career-Copilot-multi-agent-system",
    "post": "https://www.linkedin.com/feed/update/urn:li:activity:7502831216019005440/",
    "tools": [
      "LangGraph",
      "LangChain",
      "Groq Llama 3.3",
      "PDF.js",
      "FastAPI"
    ],
    "stats": [
      [
        "4",
        "LangGraph nodes"
      ],
      [
        "60 / 100",
        "Routing threshold"
      ]
    ],
    "method": [
      "PDF.js reads the résumé in the browser. The first agent analyzes the candidate’s experience, and the second scores it against the job.",
      "A score of at least 60 routes to a cover letter writer. A lower score sends the candidate to a skills advisor.",
      "The app supports a built-in demo, an optional Groq model and Markdown export. A FastAPI endpoint exposes the analysis workflow."
    ],
    "note": "Try the résumé and job description together, or use the built-in examples to explore both outcomes.",
    "sample": "SAMPLE RÉSUMÉ\nAhmed Awan — AI/ML Engineer\nSkills — Python, LangGraph, LangChain, FastAPI, TensorFlow, YOLOv8, OpenCV, Docker\nProjects — Deaf Connect AI, NeuroScan AI, AI Plant Disease Doctor\n\nJOB DESCRIPTION\nJunior AI engineer working on computer vision applications. Required skills include Python, FastAPI, LangGraph, YOLO, OpenCV and Docker."
  },
  {
    "id": "plant-doctor",
    "title": "AI Plant Disease Doctor",
    "app": "https://ahmedai-engineer.github.io/AI-Plant-Disease-DOCTOR-with-ChatBot-Assistance/",
    "repo": "https://github.com/AhmedAI-Engineer/AI-Plant-Disease-DOCTOR-with-ChatBot-Assistance",
    "post": "https://www.linkedin.com/feed/update/urn:li:activity:7327412865236131840/",
    "tools": [
      "YOLOv8",
      "PyTorch",
      "Gemini 2.0 Flash",
      "Streamlit",
      "FastAPI"
    ],
    "stats": [
      [
        "89.5%",
        "Precision"
      ],
      [
        "77.4%",
        "mAP at 0.50 IoU"
      ]
    ],
    "method": [
      "I trained YOLOv8 to identify leaf spot, powdery mildew, rust, blight and healthy leaves.",
      "The interface draws boxes around detected regions and maps each result to an entry in a structured information file.",
      "The live app includes five example scans and a chat interface with an optional Gemini model."
    ],
    "note": "Select a sample leaf in the web app, then try one of these prompts in the chat.",
    "sample": "Which class did the model detect?\n\nWhat visible features distinguish rust from leaf spot?\n\nExplain the bounding boxes on the image."
  },
  {
    "id": "face-attendance",
    "title": "Smart Face Attendance System",
    "app": "https://ahmedai-engineer.github.io/smart-face-attendance-system/",
    "repo": "https://github.com/AhmedAI-Engineer/smart-face-attendance-system",
    "post": "https://www.linkedin.com/feed/update/urn:li:activity:7333248037940527104/",
    "tools": [
      "DeepFace",
      "OpenCV",
      "face-api.js",
      "Streamlit",
      "FastAPI"
    ],
    "stats": [
      [
        "128",
        "Descriptor dimensions"
      ],
      [
        "1",
        "Entry per person per day"
      ]
    ],
    "method": [
      "The app supports webcam enrollment, uploaded photos and sample check-ins. The web version uses 128-dimensional face descriptors.",
      "The attendance log normalizes names and checks the calendar date before writing a new entry to the CSV file.",
      "I built a Streamlit panel and a FastAPI server using DeepFace alongside the browser demo."
    ],
    "note": "Illustrative CSV output. In the demo, repeat a sample check-in on the same day to test the duplicate check.",
    "sample": "Name,Timestamp\nsample user,2026-12-12 09:05:14\ndemo visitor,2026-12-12 09:07:42"
  },
  {
    "id": "youtube-gesture",
    "title": "Hand Gesture YouTube Controller",
    "app": null,
    "repo": "https://github.com/AhmedAI-Engineer/Hand-Gesture-YouTube-Controller",
    "post": "https://www.linkedin.com/feed/update/urn:li:activity:7322235031785996289/",
    "tools": [
      "OpenCV",
      "MediaPipe",
      "PyAutoGUI",
      "Python"
    ],
    "stats": [
      [
        "5",
        "Gesture commands"
      ],
      [
        "1",
        "Tracked hand"
      ]
    ],
    "method": [
      "OpenCV reads webcam frames. MediaPipe tracks one hand, taking the side of the hand into account when locating the thumb.",
      "Play and mute trigger once when a gesture begins. Volume and track controls use separate cooldowns to limit repeated commands.",
      "PyAutoGUI sends the commands to the desktop player. The code handles failed frames and releases the webcam on exit."
    ],
    "note": "This is a desktop application. The video walkthrough shows the five commands, and the repository contains the source code.",
    "sample": "1 finger   Play or pause     K\n2 fingers  Mute or unmute    M\n3 fingers  Volume up         0.35 s cooldown\n4 fingers  Volume down       0.35 s cooldown\n5 fingers  Next track        1.20 s cooldown\n\nRun locally\ngit clone https://github.com/AhmedAI-Engineer/Hand-Gesture-YouTube-Controller.git\ncd Hand-Gesture-YouTube-Controller\npython -m pip install -r requirements.txt\npython main.py"
  },
  {
    "id": "lifepilot-ai",
    "title": "LifePilot AI",
    "app": "https://lifepilot-ai-five.vercel.app",
    "repo": "https://github.com/AhmedAI-Engineer/LifePilot-AI",
    "post": null,
    "tools": ["Next.js 16", "TypeScript", "FastAPI", "LangGraph", "PostgreSQL + pgvector", "Redis"],
    "stats": [["Next.js 16", "React + Tailwind 4 frontend"], ["Plan → Approve", "Agent workflow"]],
    "method": [
      "A LangGraph assistant plans each request, then authorises and executes tool calls. Every call is stored, validated, permission-checked and run through one function.",
      "Calls always need approval, and bulk actions need it unless autonomy is set to Automatic. The Ask mode holds every change for review.",
      "Replies stream as NDJSON over HTTP, and a WebSocket keeps the interface and notifications live. Data lives in PostgreSQL with pgvector, with optional Redis."
    ],
    "note": "The demo runs the full app, frontend and FastAPI backend. Demo data is temporary and can reset, so run the Docker setup from the repository for persistent data.",
    "sample": "Run with Docker\ncp .env.example .env\ndocker compose up --build\n\nThen open http://localhost:3000"
  },
  {
    "id": "careerpilot-apex",
    "title": "CareerPilot APEX",
    "app": "https://careerpilot-apex.vercel.app",
    "repo": "https://github.com/AhmedAI-Engineer/CareerPilot-APEX",
    "post": "https://www.linkedin.com/feed/update/urn:li:share:7543222745413881856/",
    "tools": ["Python", "FastAPI", "Vite", "Docker", "Chrome Extension", "Gemini", "Groq"],
    "stats": [["6", "ATS vendors simulated"], ["20+", "Live job channels"]],
    "method": [
      "An exact ATS simulator applies Workday, Taleo, Greenhouse, Lever, Ashby and iCIMS parsing rules and scores a résumé across six weighted dimensions.",
      "A live job radar pulls from more than 16 keyless channels and can scan any company careers page for embedded ATS feeds or JobPosting data.",
      "A universal router connects eight AI providers, including Gemini, Groq, DeepSeek and OpenRouter, and a Chrome extension brings it to the job board."
    ],
    "note": "The demo runs the full app, frontend and FastAPI backend. AI features use a built-in heuristic mode until a provider key is added, and demo data is temporary.",
    "sample": "Run locally\ncp .env.example .env\ndocker compose up --build"
  }
];

const one = (query, parent=document) => parent.querySelector(query);
const many = (query, parent=document) => Array.from(parent.querySelectorAll(query));
const header = one('header');
const menu = one('.menu');
const nav = many('nav a');
const areas = nav.map(a => one(a.hash)).concat(one('footer'));
const cards = many('.work-card');
const dialog = one('dialog');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');

function setMenu(open) {
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.addEventListener('click',e=>{
  const open=!header.classList.contains('open');
  setMenu(open);
  if (open && e.detail===0) requestAnimationFrame(()=>nav[0].focus());
});
document.addEventListener('click', e=>{
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout',e=>{if (!header.contains(e.relatedTarget)) setMenu(false)});
matchMedia('(max-width:760px)').addEventListener('change',()=>setMenu(false));

let pending=false;
function updateSection() {
  pending=false;
  const active = areas.filter(section=>section.getBoundingClientRect().top <= innerHeight*.37).pop();
  nav.forEach(a=>{
    if (active && a.hash==='#'+active.id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
function queueUpdate(){
  if (!pending) requestAnimationFrame(updateSection);
  pending=true;
}
window.addEventListener('scroll',queueUpdate,{passive:true});
window.addEventListener('resize',queueUpdate);
updateSection();
one('#year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver((entries,observer)=>{
    for (const e of entries) if(e.isIntersecting){
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  },{rootMargin:'0px 0px -3% 0px'});
  document.body.classList.add('reveal');
  many('.appear').forEach(item=>reveal.observe(item));
}
const filters = many('[data-filter]');
filters.forEach(button => button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  filters.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
  let count=0;
  for (const card of cards) {
    card.hidden = category!=='all' && !card.dataset.categories.split(' ').includes(category);
    if (!card.hidden) {
      if(motion.matches && card.animate) card.animate([
        {transform:'translateY(10px)',opacity:.35},{transform:'translateY(0)',opacity:1}
      ],{duration:300,delay:count*35,easing:'ease-out',fill:'backwards'});
      count++;
    }
  }
  one('#results').textContent=count+' project'+(count===1?'':'s')+' shown';
  queueUpdate();
}));

function textNode(tag,txt){
  const el = document.createElement(tag);
  el.textContent=txt;
  return el;
}
function link(name,url){
  const a=textNode('a',name);
  a.href=url;
  a.target='_blank';
  a.rel='noopener noreferrer';
  a.append(one('.talk svg').cloneNode(true));
  return a;
}
// Small, deterministic demonstrations of rules documented in the projects.
// Only the separate linked applications run the trained models.
function renderExample(id) {
  const host=one('.example');
  host.replaceChildren();
  if(id==='lifepilot-ai'||id==='careerpilot-apex'){host.hidden=true;return;}
  const eyebrow=textNode('div','Interactive example');
  eyebrow.className='micro';
  const heading=textNode('h3','');
  const output=textNode('output','');
  output.setAttribute('aria-live','polite');
  const note=textNode('p','');
  host.hidden=false;
  host.append(eyebrow,heading);
  const steps=document.createElement('div');
  steps.className='steps';
  function choice(name,action){
    const b=textNode('button',name);
    b.type='button';
    b.addEventListener('click',action);
    steps.appendChild(b);
    return b;
  }
  if(id==='deaf-connect'){
    heading.textContent='Translate a three-sign sequence';
    const signs=[
      ['Who → Can → Help','Who can help me?'],
      ['Go → Store → Now','Let’s go to the store now.'],
      ['Accident → Now → Help','There is an accident, help now!'],
      ['Breathe → Help → Now','I can’t breathe, help me now!']
    ];
    const select=document.createElement('select');
    select.setAttribute('aria-label','Three-sign sequence');
    signs.forEach(([sequence],i)=>select.add(new Option(sequence,String(i))));
    const update=()=> {output.textContent='“'+signs[select.selectedIndex][1]+'”'};
    select.addEventListener('change',update);
    host.append(select);
    note.textContent='These examples use the project’s sentence templates.';
    update();
  } else if(id==='career-copilot'){
    const slider=document.createElement('input');
    slider.type='range';
    slider.min=0;
    slider.max=100;
    slider.value=74;
    slider.setAttribute('aria-label','Example job match score');
    const update=()=>{
      const score=Number(slider.value);
      heading.textContent='Match score · '+score+' / 100';
      output.textContent=score>=60?'Cover letter writer':'Skill gap advisor';
      note.textContent=score>=60?'A score of 60 or higher routes to the writing agent.':'Below 60, the advisor suggests which skills to develop.';
    };
    slider.addEventListener('input',update);
    host.append(slider);
    update();
  } else if(id==='youtube-gesture'){
    heading.textContent='Choose a finger count';
    const labels=[['Play or pause','K · Triggers when the gesture begins.'],['Mute or unmute','M · Triggers when the gesture begins.'],['Volume up','A 0.35-second cooldown limits repeats.'],['Volume down','A 0.35-second cooldown limits repeats.'],['Next track','A 1.2-second cooldown limits repeats.']];
    labels.forEach(([name,desc],i)=>{
      const b=choice(String(i+1),()=>{
        many('button',steps).forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
        output.textContent=name;
        note.textContent=desc;
      });
      b.setAttribute('aria-label',(i+1)+(i?' fingers':' finger'));
    });
    host.append(steps);
    steps.firstChild.click();
  } else if(id==='face-attendance'){
    heading.textContent='Try a daily attendance check';
    let day=1, marked=false;
    function refresh(){
      output.textContent='Day '+day+' · No entry yet';
      note.textContent='Check in twice, then advance to a new day. This uses a sample profile.';
    }
    choice('Check in',()=>{
      output.textContent='Day '+day+' · '+(marked?'Already checked in':'Check-in recorded');
      note.textContent=marked?'The existing entry stays unchanged.':'The sample profile has one entry today.';
      marked=true;
    });
    choice('Next day',()=>{day++;marked=false;refresh()});
    host.append(steps);
    refresh();
  } else {
    host.hidden=true;
    return;
  }
  host.append(output,note);
}

let index = 0;
function openProject(i){
  index=i;
  const p=projects[index];
  const card=cards[i];
  one('#case-number').textContent='Project '+String(i+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
  one('#case-title').textContent=p.title;
  one('.description').textContent=one('p',card).textContent;
  const links=one('.project-links');
  links.replaceChildren();
  if(p.app) links.append(link('Live demo',p.app));
  if(p.post) links.append(link((i<3||i>=6)?'LinkedIn':'Video demo',p.post));
  links.append(link('GitHub',p.repo));
  one('.stat-pair').replaceChildren(...p.stats.map(([value,caption])=>{
    const item=document.createElement('div');
    item.append(textNode('strong',value),textNode('span',caption));
    return item;
  }));
  one('.method').replaceChildren(...p.method.map(t=>textNode('li',t)));
  one('.tags').replaceChildren(...p.tools.map(t=>textNode('span',t)));
  renderExample(p.id);
  one('.sample').open=false;
  one('.sample p').textContent=p.note;
  one('.sample pre').textContent=p.sample;
  one('.sample .feedback').textContent='';
  one('.next-case').hidden=cards.filter(c=>!c.hidden).length<2;
  if (!dialog.open) dialog.showModal();
  one('.close').focus({preventScroll:true});
  dialog.scrollTop=0;
}
function step(n) {
  let i=index;
  do i=(i+n+cards.length)%cards.length; while(cards[i].hidden);
  if (i!==index) openProject(i);
}
many('[data-index]').forEach(btn=>btn.addEventListener('click',()=>openProject(Number(btn.dataset.index))));
one('.next-case').addEventListener('click',()=>step(1));
one('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{
  if (e.target.matches('input, select, textarea') || e.altKey || e.metaKey) return;
  if(e.key==='ArrowRight')step(1);
  if(e.key==='ArrowLeft')step(-1);
});

many('[data-copy]').forEach(btn=>{
  let timer;
  const email = btn.dataset.copy==='email';
  const feedback=one('.feedback',btn.parentElement);
  btn.addEventListener('click',async()=>{
    const content=one(email?'.email-line a':'.sample pre');
    clearTimeout(timer);
    try{
      await navigator.clipboard.writeText(content.textContent.trim());
      feedback.textContent=email?'Email copied':'Sample copied';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(content);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent='Text selected. Use Copy on your device.';
    }
    timer=setTimeout(()=>{feedback.textContent=''},3500);
  });
});
