
const $ = id => document.getElementById(id);

const initialAlumni = [
 {name:"Arun Kumar",batch:"2016-2020",location:"Chennai",profession:"Software Engineer",company:"Tech Solutions",bio:"Frontend developer"},
 {name:"Priya Sharma",batch:"2021-2025",location:"Bangalore",profession:"Data Scientist",company:"DataWorks",bio:"AI and analytics"},
 {name:"Rahul Verma",batch:"2010-2015",location:"Mumbai",profession:"Entrepreneur",company:"Startup Hub",bio:"Building new businesses"},
 {name:"Meena Raj",batch:"2016-2020",location:"Delhi",profession:"Academician",company:"City College",bio:"Teaching and research"},
 {name:"Karthik S",batch:"2021-2025",location:"Hyderabad",profession:"Software Engineer",company:"Cloud Systems",bio:"Web application developer"},
 {name:"Anitha Das",batch:"2010-2015",location:"Chennai",profession:"Healthcare Professional",company:"Care Centre",bio:"Community healthcare"}
];

let alumni = initialAlumni.map(x=>({...x}));
let events = [
 {name:"Annual Alumni Meet",date:"2027-01-20",place:"Chennai",desc:"Reconnect with classmates."},
 {name:"Career Networking Day",date:"2027-02-10",place:"Online",desc:"Meet professionals and recruiters."},
 {name:"Web Development Workshop",date:"2027-03-05",place:"Bangalore",desc:"Learn modern web skills."}
];
let jobs = [
 {title:"Frontend Developer",company:"Tech Solutions",type:"Full-time",location:"Chennai"},
 {title:"Data Analyst Intern",company:"DataWorks",type:"Internship",location:"Bangalore"},
 {title:"UI Designer",company:"Creative Studio",type:"Full-time",location:"Remote"}
];
let mentors = [
 {name:"Arun Kumar",role:"Software Engineer",field:"Web Development"},
 {name:"Priya Sharma",role:"Data Scientist",field:"Data Science"},
 {name:"Rahul Verma",role:"Entrepreneur",field:"Business"}
];
let campaigns = [
 {name:"Student Scholarship Fund",goal:100000,raised:45000},
 {name:"Campus Library Project",goal:80000,raised:32000},
 {name:"Alumni Community Support",goal:50000,raised:18000}
];
let registered = new Set();
let applied = new Set();
let currentProfile = null;
let registerMode = false;

function safe(value){
 return String(value??"").replace(/[&<>"']/g,c=>({
 "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
 }[c]));
}

function card(title,subtitle,description,icon,actions=""){
 return `<article class="info-card">
 <div class="card-icon">${icon}</div>
 <h3>${safe(title)}</h3><strong>${safe(subtitle)}</strong>
 <p>${safe(description)}</p>${actions}</article>`;
}

function renderAlumni(){
 const q=$("searchAlumni").value.toLowerCase();
 const batch=$("batchFilter").value;
 const location=$("locationFilter").value;
 const profession=$("professionFilter").value;
 const filtered=alumni.filter(a=>
  [a.name,a.profession,a.company,a.bio].join(" ").toLowerCase().includes(q)&&
  (!batch||a.batch===batch)&&(!location||a.location===location)&&
  (!profession||a.profession===profession)
 );
 $("alumniList").innerHTML=filtered.length?filtered.map((a,i)=>
 card(a.name,a.profession,`${a.company} · ${a.location} · ${a.batch}. ${a.bio||""}`,"👤",
 `<span class="tag">${safe(a.batch)}</span><div class="card-actions">
 <button class="primary" onclick="contactAlumni(${alumni.indexOf(a)})">Connect</button>
 <button class="secondary" onclick="mentorRequest(${alumni.indexOf(a)})">Request Mentorship</button>
 </div>`)).join(""):'<div class="empty">No alumni found. Try different filters.</div>';
 updateCounts();
}

function contactAlumni(i){
 alert("Connection request noted for "+alumni[i].name+". Demo only.");
}
function mentorRequest(i){
 alert("Mentorship request noted for "+alumni[i].name+". Demo only.");
}

function renderEvents(){
 $("eventList").innerHTML=events.map((e,i)=>card(
 e.name,e.date,`${e.place} — ${e.desc}`,"📅",
 `<div class="card-actions"><button class="primary" onclick="rsvp(${i})">${registered.has(i)?"Registered ✓":"Register / RSVP"}</button></div>`
 )).join("");
 updateCounts();
}
function rsvp(i){
 if(registered.has(i))registered.delete(i);
 else registered.add(i);
 renderEvents();
}

function renderJobs(){
 $("jobList").innerHTML=jobs.map((j,i)=>card(
 j.title,j.company,`${j.type} · ${j.location}`,"💼",
 `<div class="card-actions"><button class="primary" onclick="applyJob(${i})">${applied.has(i)?"Applied ✓":"Apply Now"}</button></div>`
 )).join("");
 updateCounts();
}
function applyJob(i){
 applied.add(i);
 renderJobs();
 alert("Your demo application for "+jobs[i].title+" has been recorded for this session.");
}

function renderMentors(){
 $("mentorList").innerHTML=mentors.map((m,i)=>card(
 m.name,m.role,"Mentorship in "+m.field,"🤝",
 `<div class="card-actions"><button class="primary" onclick="requestMentor(${i})">Request Mentor</button></div>`
 )).join("");
}
function requestMentor(i){
 alert("Mentorship request noted for "+mentors[i].name+". Demo only.");
}

function renderCampaigns(){
 $("campaignList").innerHTML=campaigns.map((c,i)=>{
 const percent=Math.min(100,Math.round(c.raised/c.goal*100));
 return card(c.name,`₹${c.raised.toLocaleString("en-IN")} raised`,
 `Goal: ₹${c.goal.toLocaleString("en-IN")} (${percent}%)`,"💙",
 `<div class="progress"><span style="width:${percent}%"></span></div>
 <div class="card-actions"><button class="primary" onclick="donate(${i})">Contribute ₹500</button></div>`);
 }).join("");
 updateCounts();
}
function donate(i){
 campaigns[i].raised+=500;
 renderCampaigns();
}

function addEvent(){
 const name=prompt("Enter event name:");
 if(!name||!name.trim())return;
 const date=prompt("Enter date (YYYY-MM-DD):","2027-04-01");
 if(!date)return;
 const place=prompt("Enter location:","Chennai")||"Online";
 events.push({name:name.trim(),date,place,desc:"Community networking event"});
 renderEvents();
}
function addJob(){
 const title=prompt("Enter job title:");
 if(!title||!title.trim())return;
 const company=prompt("Enter company name:")||"Alumni Network";
 const type=prompt("Enter type: Full-time or Internship","Internship")||"Internship";
 const location=prompt("Enter location:","Remote")||"Remote";
 jobs.push({title:title.trim(),company,type,location});
 renderJobs();
}
function addCampaign(){
 const name=prompt("Enter campaign name:");
 if(!name||!name.trim())return;
 const goal=Number(prompt("Enter fundraising goal in rupees:","50000"));
 if(!Number.isFinite(goal)||goal<=0){alert("Enter a valid positive goal.");return;}
 campaigns.push({name:name.trim(),goal,raised:0});
 renderCampaigns();
}

$("profileForm").addEventListener("submit",e=>{
 e.preventDefault();
 const p={
 name:$("profileName").value.trim(),
 batch:$("profileBatch").value,
 profession:$("profileProfession").value.trim(),
 location:$("profileLocation").value,
 company:$("profileCompany").value.trim(),
 bio:$("profileBio").value.trim()
 };
 if(!p.name||!p.profession)return;
 if(currentProfile!==null){
  alumni[currentProfile]={...alumni[currentProfile],...p};
 }else{
  alumni.push(p);
 }
 currentProfile=alumni.findIndex(a=>a.name===p.name&&a.batch===p.batch);
 $("profileMessage").textContent="Profile saved in this demo session.";
 renderAlumni();
});

function showLogin(){
 $("loginPanel").hidden=false;
 $("loginPanel").scrollIntoView({behavior:"smooth"});
}
function switchLoginMode(){
 registerMode=!registerMode;
 $("loginTitle").textContent=registerMode?"Create Demo Account":"Welcome Back";
 $("loginSubmit").textContent=registerMode?"Register":"Login";
 $("loginMessage").textContent="";
}
$("loginForm").addEventListener("submit",e=>{
 e.preventDefault();
 const email=$("loginEmail").value;
 $("loginMessage").textContent=registerMode?
 "Demo registration completed for "+email+". No account was created on a server.":
 "Demo login submitted for "+email+". Secure authentication is not configured.";
});

function toggleTheme(){
 document.body.classList.toggle("dark");
}
function downloadReport(){
 const data={alumni,events,jobs,mentors,campaigns};
 const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");
 a.href=url;
 a.download="alumni-network-report.json";
 a.click();
 URL.revokeObjectURL(url);
 $("adminMessage").textContent="Project data export requested.";
}
function resetDemo(){
 if(!confirm("Reset all demo data to the original sample data?"))return;
 alumni=initialAlumni.map(x=>({...x}));
 events=[
 {name:"Annual Alumni Meet",date:"2027-01-20",place:"Chennai",desc:"Reconnect with classmates."},
 {name:"Career Networking Day",date:"2027-02-10",place:"Online",desc:"Meet professionals and recruiters."},
 {name:"Web Development Workshop",date:"2027-03-05",place:"Bangalore",desc:"Learn modern web skills."}
 ];
 jobs=[
 {title:"Frontend Developer",company:"Tech Solutions",type:"Full-time",location:"Chennai"},
 {title:"Data Analyst Intern",company:"DataWorks",type:"Internship",location:"Bangalore"},
 {title:"UI Designer",company:"Creative Studio",type:"Full-time",location:"Remote"}
 ];
 campaigns=[
 {name:"Student Scholarship Fund",goal:100000,raised:45000},
 {name:"Campus Library Project",goal:80000,raised:32000},
 {name:"Alumni Community Support",goal:50000,raised:18000}
 ];
 registered.clear();applied.clear();currentProfile=null;
 renderAll();
 $("adminMessage").textContent="Demo data reset.";
}
function updateCounts(){
 $("alumniCount").textContent=alumni.length;
 $("eventCount").textContent=events.length;
 $("jobCount").textContent=jobs.length;
 $("adminAlumni").textContent=alumni.length;
 $("adminEvents").textContent=events.length;
 $("adminJobs").textContent=jobs.length;
 $("adminCampaigns").textContent=campaigns.length;
}
function renderAll(){
 renderAlumni();renderEvents();renderJobs();renderMentors();renderCampaigns();
}
["searchAlumni","batchFilter","locationFilter","professionFilter"].forEach(id=>{
 $(id).addEventListener("input",renderAlumni);
 $(id).addEventListener("change",renderAlumni);
});
$("menuBtn").addEventListener("click",()=>$("nav").classList.toggle("open"));
$("nav").addEventListener("click",e=>{
 if(e.target.tagName==="A")$("nav").classList.remove("open");
});
renderAll();
