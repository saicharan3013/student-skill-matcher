function showSection(id){
document.querySelectorAll(".section")
.forEach(sec=>sec.style.display="none");

document.getElementById(id)
.style.display="flex";
}

const students=[];

function getVal(id){
return document.getElementById(id).value;
}

/* STEP NAVIGATION + PROGRESS */

function nextStep(step){

document.querySelectorAll(".reg-step")
.forEach(s=>s.style.display="none");

document.getElementById("step"+step)
.style.display="block";

/* PROGRESS BAR */

const bar=document.getElementById("progressBar");

bar.style.width=(step*33)+"%";
bar.innerText="Step "+step+" / 3";
}

/* REGISTER */

function registerUser(){

const username=
getVal("username").trim();

if(students.some(s=>s.username===username)){
alert("Username already exists ❌");
return;
}

const type1=getVal("contactType1");
const type2=getVal("contactType2");
const contact1=getVal("contact1");
const contact2=getVal("contact2");

if(!type1||!type2||!contact1||!contact2){
alert("Provide two contact methods");
return;
}

if(type1===type2){
alert("Choose different contact methods");
return;
}

const teach=getVal("teach")
.split(",")
.map(s=>s.trim().toLowerCase())
.filter(Boolean);

const learn=getVal("learn")
.split(",")
.map(s=>s.trim().toLowerCase())
.filter(Boolean);

students.push({
username,
password:getVal("password"),
name:getVal("name"),
teach,
learn,
contacts:[
{type:type1,value:contact1},
{type:type2,value:contact2}
],
note:getVal("note")
});

alert("Registered Successfully ✅");

document.querySelectorAll(
"#register input, #register textarea"
).forEach(el=>el.value="");

document.getElementById("contactType1").selectedIndex=0;
document.getElementById("contactType2").selectedIndex=0;

nextStep(1);
}

/* MATCHING */

function searchMatch(){

const user=getVal("searchUser");

const current=
students.find(s=>s.username===user);

const result=
document.getElementById("matchResults");

result.innerHTML="";

if(!current){
result.innerHTML=
"<p>Oops! No match found yet. Try again later.</p>";
return;
}

let found=false;

students.forEach(other=>{

if(other.username!==current.username){

const teachMatch=
current.teach.some(skill=>
other.learn.includes(skill));

const learnMatch=
current.learn.some(skill=>
other.teach.includes(skill));

if(teachMatch||learnMatch){

found=true;

result.innerHTML+=`

<div class="match-card">

<h5>${other.name}</h5>
<p>@${other.username}</p>

<p><b>Teaches:</b>
${other.teach.join(", ")}</p>

<p><b>Learns:</b>
${other.learn.join(", ")}</p>

${other.note?
`<p>Note: ${other.note}</p>`:""}

<button class="btn btn-primary"
onclick='showContact(
${JSON.stringify(other.contacts)}
)'>Contact</button>

</div>`;
}
}
});

if(!found){
result.innerHTML=
"<p>Oops! No match found yet. Try again later.</p>";
}
}

/* CONTACT */

function showContact(contacts){

let msg="Contact Details:\n";

contacts.forEach(c=>{
msg+=c.type+": "+c.value+"\n";
});

alert(msg);
}
