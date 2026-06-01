const faq = {

"what is ai":
"Artificial Intelligence enables machines to mimic human intelligence.",

"what is machine learning":
"Machine Learning is a branch of AI where systems learn from data.",

"what is deep learning":
"Deep Learning uses neural networks to solve complex problems.",

"what is nlp":
"NLP allows computers to understand and process human language.",

"what is codealpha internship":
"CodeAlpha Internship provides real-world project experience and certification."

};

function getResponse(){

let input=document.getElementById("userInput");
let text=input.value.trim();

if(text==="") return;

let chatBox=document.getElementById("chatBox");

chatBox.innerHTML +=
`<div class="message user">${text}</div>`;

let answer="Sorry, I don't know that yet.";

for(let key in faq){
if(text.toLowerCase().includes(key)){
answer=faq[key];
break;
}
}

setTimeout(()=>{
chatBox.innerHTML +=
`<div class="message bot">${answer}</div>`;

chatBox.scrollTop=chatBox.scrollHeight;
},500);

input.value="";
}