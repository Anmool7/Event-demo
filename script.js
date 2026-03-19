let username="", college="", role="";
let registrations=[];
let selectedEvent="";

let events=[
  {name:"Cultural Fest", date:"10 Apr", location:"Hall", desc:"Fun Event", status:"Active", img:"https://picsum.photos/300/200"},
  {name:"Tech Talk", date:"15 Apr", location:"Lab", desc:"AI Event", status:"Active", img:"https://picsum.photos/301/200"}
];

// LOGIN
function loginUser(){
  username=document.getElementById("username").value;
  college=document.getElementById("college").value;
  role=document.getElementById("role").value;

  if(!username || !college){ showToast("Enter details"); return;}

  document.getElementById("login").classList.add("d-none");

  document.getElementById("navUser").innerText = username+" | "+college;

  if(role==="student"){
    document.getElementById("studentDashboard").classList.remove("d-none");
    document.getElementById("welcomeText").innerText = "Welcome "+username+" ("+college+")";
    renderEvents();
  } else {
    document.getElementById("adminDashboard").classList.remove("d-none");
    updateTable();
    updateStats();
  }
}

// RENDER EVENTS
function renderEvents(){
  const grid=document.getElementById("eventsGrid");
  grid.innerHTML="";

  events.forEach(e=>{
    let badge = e.status==="Active" ? "badge-active" : "badge-completed";

    grid.innerHTML+=`
    <div class="col-md-4 mb-4">
      <div class="card p-3">
        <img src="${e.img}">
        <h5 class="mt-2">${e.name}</h5>
        <span class="badge ${badge}">${e.status}</span>
        <p>${e.date} | ${e.location}</p>
        <button class="btn btn-primary w-100"
        ${e.status==="Completed"?"disabled":""}
        onclick="openModal('${e.name}')">
        ${e.status==="Completed"?"Closed":"Register"}
        </button>
      </div>
    </div>`;
  });
}

// SEARCH
function filterEvents(){
  let val=document.getElementById("eventSearch").value.toLowerCase();
  document.querySelectorAll("#eventsGrid .col-md-4").forEach(card=>{
    card.style.display = card.innerText.toLowerCase().includes(val) ? "" : "none";
  });
}

// MODAL
function openModal(name){
  selectedEvent=name;
  document.getElementById("modalText").innerText="Register for "+name+" ?";
  let modal=new bootstrap.Modal(document.getElementById("confirmModal"));
  modal.show();

  document.getElementById("confirmBtn").onclick=function(){
    registrations.push({
  user: username,
  event: selectedEvent.trim()
});

    showToast("Registered!");
    modal.hide();
    showMyEvents();
  };
}

// MY EVENTS
function showMyEvents(){
  let list=document.getElementById("myRegistrations");
  list.innerHTML="";
  registrations.filter(r=>r.user===username).forEach(r=>{
    list.innerHTML+=`<li class="list-group-item">${r.event}</li>`;
  });
}

// ADMIN ADD
function addEvent(){
  let e={
    name:eventName.value,
    date:eventDate.value,
    location:eventLocation.value,
    desc:eventDesc.value,
    status:"Active",
    img:eventImg.value || "https://picsum.photos/302/200"
  };
  events.push(e);
  updateTable();
  updateStats();
  showToast("Event Added");
}

// TABLE
function updateTable(){
  let table=document.getElementById("eventTable");
  table.innerHTML="";

  events.forEach((e,i)=>{
    table.innerHTML+=`
    <tr>
      <td>${e.name}</td>
      <td>${e.date}</td>
      <td>${e.status}</td>
      <td>
        <button onclick="editEvent(${i})" class="btn btn-sm btn-warning me-1">Edit</button>
        <button onclick="viewParticipants('${e.name}')" class="btn btn-sm btn-secondary me-1">Participants</button>
        <button onclick="toggle(${i})" class="btn btn-sm btn-info me-1">Toggle</button>
        <button onclick="del(${i})" class="btn btn-sm btn-danger">Delete</button>
      </td>
    </tr>`;
  });
}


// TOGGLE
function toggle(i){
  events[i].status = events[i].status==="Active"?"Completed":"Active";
  updateTable();
}

// DELETE
function del(i){
  events.splice(i,1);
  updateTable();
  updateStats();
}

//Edit
function editEvent(i){
  let e = events[i];

  let name = prompt("Edit Event Name:", e.name);
  let date = prompt("Edit Date:", e.date);
  let location = prompt("Edit Location:", e.location);
  let desc = prompt("Edit Description:", e.desc);
  let img = prompt("Edit Image URL:", e.img);

  if(name && date && location && desc){
    e.name = name;
    e.date = date;
    e.location = location;
    e.desc = desc;
    if(img) e.img = img;

    updateTable();
    renderEvents();
    showToast("Event Updated ✅");
  }
}

//participants
function viewParticipants(eventName){
  let users = registrations
    .filter(r => r.event.trim() === eventName.trim())
    .map(r => r.user);

  let text = users.length 
    ? users.map(u => "• " + u).join("<br>")
    : "No participants yet ❌";

  document.getElementById("modalText").innerHTML =
    `<h5>${eventName}</h5><br>${text}`;

  let modal = new bootstrap.Modal(document.getElementById("confirmModal"));
  modal.show();
}




// STATS
function updateStats(){
  totalEvents.innerText=events.length;
  totalRegs.innerText=registrations.length;
}

// CSV
function downloadCSV(){
  let csv="User,Event\n";
  registrations.forEach(r=>csv+=`${r.user},${r.event}\n`);
  let blob=new Blob([csv]);
  let a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="report.csv";
  a.click();
}

// TOAST
function showToast(msg){
  let t=document.createElement("div");
  t.className="toast";
  t.innerText=msg;
  document.getElementById("toastBox").appendChild(t);
  setTimeout(()=>t.remove(),3000);
}
