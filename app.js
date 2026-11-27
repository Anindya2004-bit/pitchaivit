const $ = (id) => document.getElementById(id);

const topics = [
  {key:"study", words:["study","notes","revision","exam","learning","lab report","viva"], label:"learning and academic work", problem:"Students often spend more time organizing information than acting on it. Important material can be scattered, hard to revisit, and difficult to turn into consistent progress.", solution:"The platform brings the key steps into one focused workflow, helping learners organize information, identify what needs attention, and take a clear next action.", impact:"It can reduce avoidable friction in the learning process and make preparation more structured, repeatable, and accessible."},
  {key:"campus", words:["college","campus","notice","university","student"], label:"campus life", problem:"Students receive useful campus information across different channels. Important updates, deadlines, and opportunities can be missed in the noise.", solution:"A student-first hub turns scattered updates into clear, searchable information with useful summaries and next steps.", impact:"It makes campus communication easier to act on and helps students spend less time searching for information."},
  {key:"transport", words:["bus","crowd","transport","commute","route","traffic"], label:"student mobility", problem:"Students often make travel decisions without knowing how crowded a bus or route is likely to be, leading to uncertainty and wasted time.", solution:"A community-powered tracker collects simple crowd reports and presents route-level updates so commuters can make better-informed choices.", impact:"It can improve everyday travel decisions, reduce uncertainty, and create useful local mobility insights."},
  {key:"health", words:["health","wellness","fitness","medical","care"], label:"health and wellbeing", problem:"People may struggle to find timely, understandable information that helps them make consistent everyday wellbeing decisions.", solution:"A simple, accessible tool organizes relevant information and turns it into practical guidance and clear next steps.", impact:"It can support awareness, encourage healthier routines, and make useful information easier to access."},
  {key:"safety", words:["safety","safe","emergency","security","women"], label:"personal safety", problem:"In uncertain situations, people need clear information and practical ways to make safer decisions, but existing support can feel fragmented.", solution:"The concept puts useful safety information and simple response steps into an easy-to-use, accessible experience.", impact:"It can strengthen preparedness, improve access to support, and encourage more informed decisions."},
  {key:"finance", words:["finance","money","budget","expense","payment","saving"], label:"personal finance", problem:"Tracking spending and planning limited budgets can be difficult when financial information is scattered or hard to interpret.", solution:"A lightweight tool organizes expenses into understandable categories and highlights practical patterns and planning opportunities.", impact:"It can build financial awareness and help users make more intentional day-to-day money decisions."},
  {key:"environment", words:["environment","waste","recycle","pollution","climate","energy","water"], label:"environmental sustainability", problem:"Small environmental issues are easy to overlook when people lack convenient ways to report them, understand patterns, or take action.", solution:"The idea makes local environmental information easier to record, understand, and turn into practical community actions.", impact:"It can encourage participation, surface local patterns, and support more sustainable everyday choices."},
  {key:"ai", words:["ai","artificial intelligence","machine learning","smart","prediction"], label:"AI-enabled workflows", problem:"People face repetitive information-heavy tasks that take time and can make it harder to focus on decisions that matter.", solution:"An AI-assisted workflow helps organize relevant inputs, surface useful patterns, and present results in a simple interface. The prototype can begin with transparent, clearly scoped functionality.", impact:"It can make complex workflows feel more approachable while demonstrating a practical, responsible use of emerging technology."},
  {key:"app", words:["app","website","web tool","platform"], label:"a practical digital workflow", problem:"A common task is often spread across too many steps or tools, making the experience slower and less consistent than it needs to be.", solution:"A focused digital product brings the essential steps together in one straightforward experience designed around the user's actual workflow.", impact:"It can save effort, improve consistency, and provide a foundation that can be tested and improved with real users."}
];

function titleCase(s){return s.replace(/\b\w/g,c=>c.toUpperCase());}
function cleanIdea(s){return s.trim().replace(/\s+/g," ").replace(/[.!?]+$/,"");}
function pickTopic(text){
  const lower=text.toLowerCase();
  let best=null, score=0;
  for(const t of topics){const n=t.words.reduce((a,w)=>a+(lower.includes(w)?(w.includes(" ")?2:1):0),0);if(n>score){best=t;score=n;}}
  if(best)return best;
  const words=(text.match(/[a-zA-Z]{4,}/g)||[]).filter(w=>!["this","that","with","from","will","help","make","using","which","their","they","have","simple","project","idea"].includes(w.toLowerCase()));
  const custom=words.slice(0,2).join(" ");
  return {key:"custom",label:custom?custom.toLowerCase()+" use case":"everyday problem-solving",problem:"The target users face a specific friction point that is not always handled well by the tools or processes currently available. This can lead to wasted effort, inconsistent outcomes, or missed opportunities.",solution:"The project proposes a focused solution built around the user's real workflow. It starts with a small, testable core feature and makes the result easy to understand and act on.",impact:"By solving one clearly defined problem well, the project can deliver measurable value and create a strong base for future improvements."};
}
function inferNoun(text,topic){
  const explicit=text.match(/(?:called|named)\s+["“]?([A-Za-z][A-Za-z0-9 ]{2,35})/i);
  if(explicit)return titleCase(explicit[1].trim());
  const map={study:"StudyFlow",campus:"CampusBrief",transport:"RoutePulse",health:"WellNest",safety:"SafeCircle",finance:"PocketPilot",environment:"EcoTrack",ai:"SmartAssist",app:"QuickConnect"};
  return map[topic.key]||"IdeaForge";
}
function makeKit(raw,audience,tone){
  const idea=cleanIdea(raw), topic=pickTopic(idea), name=inferNoun(idea,topic);
  const isJudge=audience==="College Hackathon Judge", isInterview=audience==="Internship Interviewer";
  const user=isInterview?"users and teams":isJudge?"students on campus":"the people who face this problem";
  const opening=isInterview?"I enjoy turning practical problems into simple, testable products.":isJudge?"Imagine making a common student challenge easier to solve.":"The opportunity is to solve a real problem with a focused, usable product.";
  let tagline=tone==="Impact-Focused"?"Small friction. Meaningful everyday impact.":tone==="Technical & Structured"?"A focused workflow, built to be tested and improved.":"A simpler way to turn a common challenge into action.";
  if(topic.key==="transport")tagline="Know before you go. Make every commute clearer.";
  if(topic.key==="campus")tagline="Less searching. More time for campus life.";
  if(topic.key==="study")tagline="Turn scattered study material into clear next steps.";
  const problem=topic.problem;
  const solution=topic.solution;
  const significance=topic.impact;
  let pitch=`${opening} ${name} is a project focused on ${topic.label}. ${problem.split(".")[0]}. Our solution is to ${solution.charAt(0).toLowerCase()+solution.slice(1)} We would start with a focused prototype, test it with ${user}, and improve it using feedback and clear success measures. The goal is a practical product that creates value users can actually experience.`;
  if(tone==="Technical & Structured")pitch=`${name} addresses ${topic.label} through a focused, user-centered workflow. The problem is straightforward: ${problem.split(".")[0].toLowerCase()}. The proposed system ${solution.charAt(0).toLowerCase()+solution.slice(1)} We would validate the core flow with a small prototype, measure task completion and user feedback, then iterate based on evidence.`;
  if(tone==="Impact-Focused")pitch=`${opening} ${name} focuses on ${topic.label}. ${problem.split(".")[0]}. By offering a clear and accessible way to respond, ${name} aims to make the next step easier for real people. We will begin with a focused prototype, listen to users, and measure whether it saves time, reduces friction, or improves decisions.`;
  const audienceLine=isJudge?"For a hackathon, we would demonstrate the complete core journey with a small, working prototype.":isInterview?"I would contribute by breaking the problem into manageable features, building the core flow, and validating it through feedback.":"The next step is to validate the riskiest assumption with a small pilot and a clear success metric.";
  const slides=[
    ["The Problem",`${problem} Define the first user group and show one real example of the pain point.`],
    ["The Solution",`${solution} Walk through the main user journey and the one feature that delivers the most value.`],
    ["How It Works","Show the input, the core processing or workflow, and the result the user receives. Build a small prototype first, then test it with real users."],
    ["Why It Matters",`${significance} Close with a pilot plan, a measurable success metric, and the next feature you would build.`]
  ];
  const qas=[
    ["What makes this different from existing alternatives?",`The focus is on one specific user problem and a simple end-to-end experience. Rather than claiming to replace every existing tool, the first version will do the core job clearly and use feedback to identify what genuinely differentiates it.`],
    ["How will you know whether it works?",`We will test it with a small group of ${user}, observe whether they can complete the main task, and collect feedback. A useful first metric is task completion or time saved, supported by repeat-use feedback.`],
    [isJudge?"What can you realistically build next?":isInterview?"What would your role be in building it?":"What is the biggest risk in this idea?",isJudge?audienceLine:isInterview?`I would define the user flow, prioritize a minimum viable feature set, implement and test the core experience, and communicate trade-offs clearly.`:`The biggest risk is building before confirming the actual user need. A short discovery phase and a limited pilot can test that assumption before investing in more features.`]
  ];
  return {name,tagline,pitch,problem,solution,significance,slides,qas,audienceLine};
}
function generate(textOverride){
  const idea=textOverride??$("idea").value;
  if(!idea.trim()){ $("idea").focus(); $("idea").classList.add("invalid"); setTimeout(()=>$("idea").classList.remove("invalid"),900); return; }
  const kit=makeKit(idea,$("audience").value,$("tone").value);
  $("project-title").textContent=kit.name;
  $("tagline").textContent=kit.tagline;
  $("pitch").textContent=kit.pitch;
  $("problem").textContent=kit.problem;
  $("solution").textContent=kit.solution;
  $("significance").textContent=kit.significance;
  $("slide-list").innerHTML=kit.slides.map((s,i)=>`<div class="slide"><div class="slide-num">0${i+1}</div><div><h4>${s[0]}</h4><p>${s[1]}</p></div></div>`).join("");
  $("qa-list").innerHTML=kit.qas.map((q,i)=>`<div class="qa-item"><h4><span style="color:#fbbf24;font-family:monospace;margin-right:7px">Q0${i+1}</span>${q[0]}</h4><p>${q[1]}</p></div>`).join("");
  $("empty").classList.add("hidden");$("dashboard").classList.remove("hidden");
  $("status").innerHTML="<i></i> PITCH KIT GENERATED";
  $("dashboard").scrollIntoView({behavior:"smooth",block:"nearest"});
}
$("generate").addEventListener("click",()=>generate());
$("clear").addEventListener("click",()=>{$("idea").value="";$("dashboard").classList.add("hidden");$("empty").classList.remove("hidden");$("status").innerHTML="<i></i> READY WHEN YOU ARE";$("idea").focus();});
document.querySelectorAll(".sample").forEach(btn=>btn.addEventListener("click",()=>{$("idea").value=btn.dataset.sample;generate(btn.dataset.sample);}));
$("copy").addEventListener("click",async()=>{const text=$("pitch").textContent;try{await navigator.clipboard.writeText(text);$("copy").innerHTML="✓ <span>Copied</span>";}catch(e){const el=document.createElement("textarea");el.value=text;document.body.appendChild(el);el.select();document.execCommand("copy");el.remove();$("copy").innerHTML="✓ <span>Copied</span>";}setTimeout(()=>$("copy").innerHTML="▢ <span>Copy pitch</span>",1600);});
$("idea").addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter")generate();});
