// ── NAV SCROLL ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ── QUIZ DATA ──
const questions = [
  { text: "Your team is stuck on a tough problem. What do you do?", options: ["Take charge and make a quick decision to move forward", "Gather everyone's input before deciding", "Let the team figure it out — they're capable", "Find a creative solution nobody's thought of yet"] },
  { text: "A team member is underperforming. How do you handle it?", options: ["Have a direct, honest conversation about expectations", "Try to understand what's going on in their personal life first", "Give them more time and see if they improve", "Reassign their tasks to someone stronger"] },
  { text: "You're given a big project with a tight deadline. Your first move?", options: ["Break it into tasks and assign them immediately", "Talk to the team to understand their strengths first", "Research similar projects for inspiration", "Set a vision and let everyone find their role"] },
  { text: "Your project fails. What's your reaction?", options: ["Analyse what went wrong and fix it fast", "Support your team — failure affects morale most", "Accept it and move on to the next thing", "Find the lesson and share it with the whole team"] },
  { text: "How do you motivate your team?", options: ["Set clear goals and reward results", "Build personal connections and show you care", "Give them freedom and trust their judgment", "Paint an exciting vision of where you're all headed"] },
  { text: "A conflict breaks out between two team members. You...", options: ["Step in and make a firm decision to resolve it", "Listen to both sides with full empathy", "Let them sort it out unless it affects the work", "Turn it into a learning moment for the whole team"] },
  { text: "When making a big decision, you rely on...", options: ["Data, logic, and facts", "How it will affect the people involved", "Your gut feeling and instinct", "Long-term vision and impact"] },
  { text: "How do you prefer to communicate with your team?", options: ["Short, clear, direct messages", "Frequent check-ins and open conversations", "Only when necessary — I trust them", "Inspiring talks about goals and the bigger picture"] },
  { text: "Your team wants to try a risky new idea. You...", options: ["Evaluate the risk carefully before committing", "Ask how everyone feels about it first", "Let them run with it — innovation needs risk", "Back it fully if it aligns with the vision"] },
  { text: "What does success mean to you as a leader?", options: ["Hitting every target and delivering results", "Having a team that trusts and respects you", "Creating a space where people thrive independently", "Leaving a lasting impact that goes beyond the project"] }
];

const scores = [0, 0, 0, 0];
let current = 0;
let answers = [];

// ── MODAL ──
function openQuiz() {
  document.getElementById('quiz-modal').classList.add('open');
  showStep('modal-welcome');
  resetQuiz();
}
function closeQuiz() {
  document.getElementById('quiz-modal').classList.remove('open');
}
function closeQuizOutside(e) {
  if (e.target === document.getElementById('quiz-modal')) closeQuiz();
}
function showStep(id) {
  document.querySelectorAll('.modal-step').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function resetQuiz() {
  current = 0; answers = []; scores.fill(0);
}

// ── QUIZ ──
function startQuiz() {
  showStep('modal-quiz');
  renderQuestion();
}
function renderQuestion() {
  const q = questions[current];
  document.getElementById('q-number').textContent = `Question ${current + 1}`;
  document.getElementById('q-text').textContent = q.text;
  document.getElementById('progress-text').textContent = `${current + 1} / ${questions.length}`;
  document.getElementById('progress-fill').style.width = `${((current + 1) / questions.length) * 100}%`;
  const opts = document.getElementById('q-options');
  opts.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.style.animationDelay = `${i * 0.06}s`;
    btn.onclick = () => selectAnswer(i);
    opts.appendChild(btn);
  });
}
function selectAnswer(index) {
  scores[index]++;
  answers.push({ question: questions[current].text, answer: questions[current].options[index] });
  current++;
  if (current < questions.length) { renderQuestion(); }
  else { showStep('modal-loading'); getAIResult(); }
}

// ── AI RESULT ──
async function getAIResult() {
  const dominant = scores.indexOf(Math.max(...scores));
  const styles = ['Decisive Commander', 'Empathetic Coach', 'Delegative Mentor', 'Visionary Leader'];
  const emojis = ['⚡', '🤝', '🕊️', '🌟'];
  const answerSummary = answers.map((a, i) => `Q${i+1}: ${a.question}\nAnswer: ${a.answer}`).join('\n\n');
  const prompt = `You are a leadership coach AI. Based on these quiz answers, provide a personalised leadership profile.

${answerSummary}

Dominant style: ${styles[dominant]}

Respond in this EXACT JSON format only — no markdown, no extra text:
{"style":"${styles[dominant]}","emoji":"${emojis[dominant]}","vision_score":<1-10>,"empathy_score":<1-10>,"decisiveness_score":<1-10>,"description":"<2 sentences about their personality>","strengths":"<2 specific strengths>","grow":"<1-2 growth areas>","tip":"<one concrete action tip for this week>"}`;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] })
    });
    const data = await res.json();
    const text = data.content[0].text.trim().replace(/```json|```/g, '');
    showResult(JSON.parse(text));
  } catch {
    showResult({ style: styles[dominant], emoji: emojis[dominant], vision_score: 7, empathy_score: 6, decisiveness_score: 8,
      description: "You are a results-driven leader who takes charge when it matters. Your team trusts you to make clear decisions under pressure.",
      strengths: "You act decisively and keep your team focused on outcomes.",
      grow: "Work on listening more before making final calls.",
      tip: "This week, ask your team for input before making one key decision you'd normally make alone." });
  }
}

function showResult(r) {
  document.getElementById('result-title').textContent = r.style;
  document.getElementById('result-emoji').textContent = r.emoji;
  document.getElementById('score-vision').innerHTML = `<div class="score-label">Vision</div><div class="score-val">${r.vision_score}/10</div>`;
  document.getElementById('score-empathy').innerHTML = `<div class="score-label">Empathy</div><div class="score-val">${r.empathy_score}/10</div>`;
  document.getElementById('score-decisiveness').innerHTML = `<div class="score-label">Decisiveness</div><div class="score-val">${r.decisiveness_score}/10</div>`;
  document.getElementById('result-desc').textContent = r.description;
  document.getElementById('result-strengths').textContent = r.strengths;
  document.getElementById('result-grow').textContent = r.grow;
  document.getElementById('result-tip').textContent = r.tip;
  showStep('modal-result');
}

function retake() {
  resetQuiz();
  showStep('modal-welcome');
}

// ── FORMS ──
function submitApply(e) {
  e.preventDefault();
  showToast('Application submitted! We will be in touch soon. ✓');
  e.target.reset();
}
function submitRegister() {
  showToast('You are registered! Welcome to MM IQ. ✓');
}
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}
