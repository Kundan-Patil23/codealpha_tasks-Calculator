let current="0";
let previous="";
let operator=null;
let shouldReset=false;

const resultEl=document.getElementById("result");
const expressionEl=document.getElementById("expression");

/* ================= THEME ================= */

const themeBtns=document.querySelectorAll(".theme-btn");

themeBtns.forEach(btn=>{
btn.onclick=()=>{
const t=btn.dataset.theme;
document.body.className=t;
localStorage.setItem("calc_theme",t);
};
});

document.body.classList.add(
localStorage.getItem("calc_theme")||"dark"
);

/* ================= SCIENTIFIC TOGGLE ================= */

const sciBtn=document.getElementById("toggleSci");
const sciPanel=document.getElementById("sciPanel");

if(sciBtn){
sciBtn.onclick=()=>{
sciPanel.classList.toggle("show");
sciPanel.classList.toggle("hidden");
};
}

/* ================= HISTORY ================= */

const historyPanel=document.getElementById("historyPanel");
const historyToggle=document.getElementById("historyToggle");
const historyList=document.getElementById("historyList");
const clearHistoryBtn=document.getElementById("clearHistory");

let history=JSON.parse(localStorage.getItem("calc_history"))||[];

historyToggle.onclick=()=>{
historyPanel.classList.toggle("show");
};

clearHistoryBtn.onclick=()=>{
history=[];
localStorage.removeItem("calc_history");
renderHistory();
};

function addToHistory(text,res){

history.unshift({text,res});

if(history.length>10)history.pop();

localStorage.setItem("calc_history",
JSON.stringify(history));

renderHistory();
}

function renderHistory(){

historyList.innerHTML="";

history.forEach(h=>{
const d=document.createElement("div");

d.className="history-item";
d.textContent=h.text;

d.onclick=()=>{
current=String(h.res);
updateDisplay();
};

historyList.appendChild(d);
});
}

/* ================= DISPLAY ================= */

function updateDisplay(){

resultEl.classList.remove("small","xsmall");

const len=current.length;

if(len>10) resultEl.classList.add("small");
if(len>18) resultEl.classList.add("xsmall");

resultEl.classList.remove("slide");
void resultEl.offsetWidth;
resultEl.classList.add("slide");

resultEl.textContent=current;
}

/* ================= INPUT ================= */

function inputNum(n){

if(current==="0"||shouldReset){
current=n;
shouldReset=false;
}else{
current+=n;
}

updateDisplay();
}

function inputDot(){
if(!current.includes(".")){
current+=".";
updateDisplay();
}
}

/* ================= OPERATORS ================= */

function setOperator(op){
previous=current;
operator=op;
shouldReset=true;
}

/* ================= CALCULATE ================= */

function calculate(){

let a=parseFloat(previous);
let b=parseFloat(current);
let r=0;

switch(operator){

case "+": r=a+b; break;
case "−": r=a-b; break;
case "×": r=a*b; break;

case "÷":
if(b===0){
resultEl.classList.add("shake");
return;
}
r=a/b;
break;
}

addToHistory(
previous+" "+operator+" "+current+" = "+r,r
);

current=String(r);
operator=null;

updateDisplay();
}

/* ================= CLEAR ================= */

function clearAll(){
current="0";
previous="";
operator=null;
updateDisplay();
}

/* ================= EXTRA ================= */

function backspace(){
current=current.slice(0,-1)||"0";
updateDisplay();
}

function toggleSign(){
current=String(parseFloat(current)*-1);
updateDisplay();
}

function percent(){
current=String(parseFloat(current)/100);
updateDisplay();
}

/* ================= SCI FUNCTIONS ================= */

function scientificFunc(f){

let n=parseFloat(current);

switch(f){

case "sin": current=Math.sin(n*Math.PI/180); break;
case "cos": current=Math.cos(n*Math.PI/180); break;
case "tan": current=Math.tan(n*Math.PI/180); break;
case "sqrt": current=Math.sqrt(n); break;
case "log": current=Math.log10(n); break;
case "ln": current=Math.log(n); break;
case "square": current=n*n; break;

}

current=String(current);
updateDisplay();
}

function insertConst(v){

if(v==="pi") current=String(Math.PI);
if(v==="e") current=String(Math.E);

updateDisplay();
}

function factorial(){

let n=parseInt(current);
let r=1;

for(let i=1;i<=n;i++) r*=i;

current=String(r);
updateDisplay();
}

/* ================= BUTTON EVENTS ================= */

document.querySelectorAll(".btn").forEach(btn=>{

btn.onclick=()=>{

const a=btn.dataset.action;

if(a==="num") inputNum(btn.dataset.val);
if(a==="dot") inputDot();
if(a==="operator") setOperator(btn.dataset.op);
if(a==="equals") calculate();
if(a==="clear") clearAll();
if(a==="backspace") backspace();
if(a==="sign") toggleSign();
if(a==="percent") percent();
if(a==="func") scientificFunc(btn.dataset.func);
if(a==="const") insertConst(btn.dataset.val);
if(a==="factorial") factorial();

};
});

/* ================= KEYBOARD ================= */

document.addEventListener("keydown",e=>{

if(e.key>="0"&&e.key<="9") inputNum(e.key);

if(e.key===".") inputDot();

if(e.key==="+") setOperator("+");
if(e.key==="-" ) setOperator("−");
if(e.key==="*") setOperator("×");
if(e.key==="/") setOperator("÷");

if(e.key==="Enter") calculate();
if(e.key==="Backspace") backspace();
if(e.key==="Escape") clearAll();

});

/* INIT */

renderHistory();
updateDisplay();