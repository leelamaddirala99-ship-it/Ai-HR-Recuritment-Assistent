async function analyzeCandidate() {

const name = document.getElementById("name").value;
const skills = document.getElementById("skills").value;
const experience = document.getElementById("experience").value;
const output = document.getElementById("output");

if(!name || !skills || !experience){
output.innerHTML = "⚠️ Please fill all fields.";
return;
}

output.innerHTML = "🤖 AI is analyzing candidate...";

try {

const response = await fetch(
"https://api.groq.com/openai/v1/chat/completions",
{
method: "POST",

headers: {
"Content-Type": "application/json",
"Authorization": `Bearer ${API_KEY}`
},

body: JSON.stringify({
model: "llama-3.3-70b-versatile",

messages: [
{
role: "system",
content: "You are an expert HR Recruitment Assistant."
},
{
role: "user",
content: `
Analyze this candidate.

Name: ${name}

Skills:
${skills}

Experience:
${experience}

Give:
1. Candidate Score (out of 10)
2. Strengths
3. Missing Skills
4. Suitable Job Role
5. Hiring Recommendation
`
}
]
})
}
);

const data = await response.json();

if(data.error){
output.innerHTML = "❌ " + data.error.message;
return;
}

output.innerHTML =
data.choices[0].message.content;

}
catch(error){

output.innerHTML =
"❌ Error: " + error.message;

}

}



async function generateQuestions() {

const skills =
document.getElementById("skills").value;

const output =
document.getElementById("output");

if(!skills){
output.innerHTML =
"⚠️ Enter candidate skills first.";
return;
}

output.innerHTML =
"🤖 Generating interview questions...";

try {

const response = await fetch(
"https://api.groq.com/openai/v1/chat/completions",
{
method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization":`Bearer ${API_KEY}`
},

body:JSON.stringify({

model:"llama-3.3-70b-versatile",

messages:[
{
role:"system",
content:"You are an HR Interview Expert."
},
{
role:"user",
content:`
Generate 10 professional interview questions
for a candidate with these skills:

${skills}

Questions should be technical and practical.
`
}
]

})
}
);

const data = await response.json();

if(data.error){
output.innerHTML = "❌ " + data.error.message;
return;
}

output.innerHTML =
data.choices[0].message.content;

}
catch(error){

output.innerHTML =
"❌ Error: " + error.message;

}

}