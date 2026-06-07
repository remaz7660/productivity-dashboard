let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let time = 1500;
let timer = null;
let running = false;
let sessions = 0;

/* SIDEBAR NAV */

function showPage(page){

document.querySelectorAll(".page")
.forEach(p => p.classList.add("hidden"));

document.getElementById(page)
.classList.remove("hidden");

}

/* DARK MODE */

function toggleDark(){
document.body.classList.toggle("dark");
}

/* TASKS */

renderTasks();

function addTask(){

let input = document.getElementById("taskInput");

if(input.value.trim() === "") return;

tasks.push({text:input.value,completed:false});

input.value = "";

saveTasks();
}

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
renderTasks();
}

function renderTasks(){

let list = document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach((t,i)=>{

let li = document.createElement("li");

let span = document.createElement("span");

span.textContent = t.text;

if(t.completed) span.style.textDecoration="line-through";

span.onclick = ()=>{
t.completed = !t.completed;
saveTasks();
};

let del = document.createElement("button");
del.textContent="❌";

del.onclick = ()=>{
tasks.splice(i,1);
saveTasks();
};

li.appendChild(span);
li.appendChild(del);

list.appendChild(li);

});

updateStats();
}

function updateStats(){

document.getElementById("totalTasks").textContent = tasks.length;

document.getElementById("completedTasks").textContent =
tasks.filter(t=>t.completed).length;

document.getElementById("remainingTasks").textContent =
tasks.filter(t=>!t.completed).length;
}

/* POMODORO */

function updateTimer(){

let m = Math.floor(time/60);
let s = time%60;

document.getElementById("timer").textContent =
`${m}:${s<10?"0":""}${s}`;
}

function startTimer(){

if(running) return;

running = true;

timer = setInterval(()=>{

time--;
updateTimer();

if(time<=0){

clearInterval(timer);
running=false;

sessions++;
document.getElementById("sessions").textContent=sessions;

alert("Done!");

time=1500;
updateTimer();
}

},1000);

}

function pauseTimer(){
clearInterval(timer);
running=false;
}

function resetTimer(){
clearInterval(timer);
running=false;
time=1500;
updateTimer();
}

/* CALENDAR */

function saveDate(){

let date=document.getElementById("selectedDate").value;

if(!date) return;

localStorage.setItem("date",date);

document.getElementById("dateOutput").textContent =
"Selected: "+date;
}

document.getElementById("dateOutput").textContent =
localStorage.getItem("date")
? "Selected: "+localStorage.getItem("date")
: "";

updateTimer();