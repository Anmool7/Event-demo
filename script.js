let username="", role="", college="";
let registrations=[];
let events=[
  {name:"Cultural Fest", date:"10th April", location:"Auditorium", desc:"Annual cultural festival", status:"Active", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiTbsn0CMCeIXmUy330r8nuVTjU6jOybFppQ&s"},
  {name:"Tech Talk", date:"15th April", location:"Lab 101", desc:"AI and ML session", status:"Active", img:"https://images.unsplash.com/photo-1519389950473-47ba0277781c"},
  {name:"Sports Meet", date:"20th April", location:"Playground", desc:"Annual sports meet", status:"Active", img:"https://imgv2-2-f.scribdassets.com/img/document/975124249/original/6c7373f92c/1?v=1"}
];

let selectedEvent="";

// ===== LOGIN =====
function loginUser(){
  username=document.getElementById("username").value;
  college=document.getElementById("college").value;
  role=document.getElementById("role").value;
  if(!username || !college){ alert("Enter name & college!"); return;}
  document.getElementById("login").classList.add("d-none");
  role==="student"? showStudentDashboard(): showAdminDashboard();
}

// ===== STUDENT DASHBOARD =====
function showStudentDashboard(){ document.getElementById("studentDashboard").classList.remove("d-none"); renderEvents(); renderMyRegistrations(); }

function filterEvents(){
  const filter=document.getElementById("eventSearch").value.toLowerCase();
  const grid=document.getElementById("eventsGrid");
  grid.innerHTML="";
  events.filter(e=> e.name.toLowerCase().includes(filter) || e.date.includes(filter))
        .forEach((event,index)=>renderEventCard(event,index));
}

function renderEvents(){
  const grid=document.getElementById("eventsGrid");
  grid.innerHTML="";
  events.forEach((event,index)=>renderEventCard(event,index));
}

function renderEventCard(event,index){
  const grid=document.getElementById("eventsGrid");
  const card=document.createElement("div");
  card.className="col-md-4 mb-4";
  card.innerHTML=`<div class="card p-3 shadow-sm">
    <img src="${event.img}" alt="${event.name}">
    <h5 class="mt-2">${event.name}</h5>
    <p>${event.date} | ${event.location}</p>
    <p>${event.desc}</p>
    <button class="btn btn-primary w-100" onclick="confirmRegistration('${event.name}')">Register</button>
  </div>`;
  grid.appendChild(card);
}

function confirmRegistration(eventName){
  selectedEvent=eventName;
  document.getElementById("modalBody").innerText=`Do you want to register for ${eventName}?`;
  const modal=new bootstrap.Modal(document.getElementById("confirmModal"));
  modal.show();
  document.getElementById("confirmBtn").onclick=function(){
    registrations.push({name:username,event:selectedEvent});
    alert(`Registered for ${selectedEvent}`);
    modal.hide();
    renderMyRegistrations();
  };
}

function renderMyRegistrations(){
  const list=document.getElementById("myRegistrations");
  list.innerHTML="";
  registrations.filter(r=>r.name===username).forEach(r=>{
    const li=document.createElement("li");
    li.className="list-group-item";
    li.innerText=`${r.event}`;
    list.appendChild(li);
  });
}

// ===== ADMIN DASHBOARD =====
function showAdminDashboard(){
  document.getElementById("adminDashboard").classList.remove("d-none");
  updateEventTable(); updateRegistrationTable(); updateStats();
}

function addEvent(){
  const name=document.getElementById("eventName").value;
  const date=document.getElementById("eventDate").value;
  const location=document.getElementById("eventLocation").value;
  const desc=document.getElementById("eventDesc").value;
  const img=document.getElementById("eventImg").value||"https://via.placeholder.com/300x150";
  if(!name||!date||!location||!desc){ alert("Fill all fields"); return;}
  events.push({name,date,location,desc,status:"Active", img});
  clearEventInputs();
  updateEventTable(); updateStats(); renderEvents();
}

function clearEventInputs(){
  document.getElementById("eventName").value="";
  document.getElementById("eventDate").value="";
  document.getElementById("eventLocation").value="";
  document.getElementById("eventDesc").value="";
  document.getElementById("eventImg").value="";
}

function updateEventTable(){
  const tbody=document.querySelector("#eventTable tbody");
  tbody.innerHTML="";
  events.forEach((e,index)=>{
    const tr=document.createElement("tr");
    tr.innerHTML=`<td>${e.name}</td>
      <td>${e.date}</td>
      <td>${e.location}</td>
      <td>${e.status}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editEvent(${index})">Edit</button>
        <button class="btn btn-sm btn-danger me-1" onclick="deleteEvent(${index})">Delete</button>
        <button class="btn btn-sm btn-info me-1" onclick="toggleStatus(${index})">Toggle Status</button>
        <button class="btn btn-sm btn-secondary" onclick="viewStudents('${e.name}')">View Students</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function editEvent(index){
  const e=events[index];
  const newName=prompt("Event name:",e.name);
  const newDate=prompt("Event date:",e.date);
  const newLocation=prompt("Location:",e.location);
  const newDesc=prompt("Description:",e.desc);
  const newImg=prompt("Image URL:",e.img);
  if(newName && newDate && newLocation && newDesc && newImg){
    e.name=newName;e.date=newDate;e.location=newLocation;e.desc=newDesc;e.img=newImg;
    updateEventTable(); renderEvents();
  }
}

function deleteEvent(index){ if(confirm("Delete this event?")){events.splice(index,1); updateEventTable(); updateStats(); renderEvents();} }
function toggleStatus(index){ events[index].status=events[index].status==="Active"?"Completed":"Active"; updateEventTable(); }

function viewStudents(eventName){
  const studentList=registrations.filter(r=>r.event===eventName).map(r=>r.name).join(", ");
  alert(`Students registered for ${eventName}: ${studentList||"None"}`);
  updateRegistrationTable();
}

function updateRegistrationTable(){
  const tbody=document.querySelector("#registrationTable tbody");
  tbody.innerHTML="";
  registrations.forEach(r=>{
    const tr=document.createElement("tr");
    tr.innerHTML=`<td>${r.name}</td><td>${r.event}</td>`;
    tbody.appendChild(tr);
  });
}

function updateStats(){
  document.getElementById("totalEvents").innerText=events.length;
  document.getElementById("totalRegs").innerText=registrations.length;
}

function downloadCSV(){
  let csv="Name,Event\n";
  registrations.forEach(r=>csv+=`${r.name},${r.event}\n`);
  const blob=new Blob([csv],{type:"text/csv"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a"); a.href=url; a.download="registrations.csv"; a.click();
}
