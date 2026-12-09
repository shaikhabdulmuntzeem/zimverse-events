const events = [
  {id:"creative",name:"Creative Connect",category:"NETWORKING",date:"2027-01-18",place:"Parbhani, Maharashtra",description:"A friendly meet-up for creative minds, students and entrepreneurs.",image:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"},
  {id:"celebration",name:"The Celebration Edit",category:"CELEBRATION",date:"2027-02-08",place:"Parbhani, Maharashtra",description:"A thoughtfully planned celebration filled with music and good moments.",image:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80"},
  {id:"business",name:"Business & Beyond",category:"SEMINAR",date:"2027-03-12",place:"Parbhani, Maharashtra",description:"An informative gathering for ideas, learning and new connections.",image:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"}
];
const $ = (selector) => document.querySelector(selector);
const storageKey = "zimverseEventBookings";
const readBookings = () => { try { return JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch { return []; } };
const formatDate = value => new Date(value + "T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});

function renderEvents(){
  $("#eventGrid").innerHTML = events.map(event => `
    <article class="event-card">
      <div class="event-image" style="background-image:url('${event.image}')"><span class="event-tag">${event.category}</span></div>
      <div class="event-info"><h3>${event.name}</h3><p>${event.description}</p>
      <div class="event-meta"><span>◷ ${formatDate(event.date)}</span><span>⌖ ${event.place}</span></div>
      <button class="book-event" data-event="${event.id}">BOOK THIS EVENT ↗</button></div>
    </article>`).join("");
  $("#eventSelect").innerHTML = '<option value="">Select an event</option>' + events.map(e=>`<option value="${e.name}">${e.name}</option>`).join("");
}
$("#eventGrid").addEventListener("click", e => {
  const button=e.target.closest("[data-event]");
  if(!button) return;
  const event=events.find(item=>item.id===button.dataset.event);
  $("#eventSelect").value=event.name;
  $("#booking").scrollIntoView({behavior:"smooth"});
});
$("#bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  data.id=Date.now();
  const bookings=readBookings(); bookings.push(data);
  localStorage.setItem(storageKey,JSON.stringify(bookings));
  $("#formMessage").textContent=`Thank you, ${data.name}! Your demo booking request has been saved.`;
  e.currentTarget.reset();
});
function renderAdmin(){
  const bookings=readBookings();
  $("#totalBookings").textContent=bookings.length;
  $("#totalGuests").textContent=bookings.reduce((sum,b)=>sum+Number(b.guests||0),0);
  $("#bookingRows").innerHTML=bookings.length ? bookings.map(b=>`<tr><td>${escapeHTML(b.name)}</td><td>${escapeHTML(b.event)}</td><td>${formatDate(b.date)}</td><td>${escapeHTML(b.guests)}</td></tr>`).join("") : '<tr><td colspan="4">No bookings yet.</td></tr>';
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
$("#openAdmin").addEventListener("click",()=>{$("#adminModal").classList.add("show");$("#adminModal").setAttribute("aria-hidden","false");renderAdmin();});
function closeAdmin(){$("#adminModal").classList.remove("show");$("#adminModal").setAttribute("aria-hidden","true");}
$("#closeAdmin").addEventListener("click",closeAdmin);
$("#adminModal").addEventListener("click",e=>{if(e.target.id==="adminModal")closeAdmin();});
$("#clearBookings").addEventListener("click",()=>{if(confirm("Delete all demo bookings from this browser?")){localStorage.removeItem(storageKey);renderAdmin();}});
$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$("#nav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#nav").classList.remove("open");});
$("#year").textContent=new Date().getFullYear();
const dateInput=document.querySelector('input[name="date"]');
dateInput.min=new Date().toISOString().slice(0,10);
renderEvents();
