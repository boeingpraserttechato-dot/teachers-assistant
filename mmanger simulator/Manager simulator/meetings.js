// Corporate Middle Manager Simulator - Meetings Engine

class MeetingsEngine {
  constructor(app) {
    this.app = app;
    this.currentMeeting = null;
    this.history = [];
    this.apiKey = localStorage.getItem("manager_sim_api_key") || "";
    this.apiProvider = localStorage.getItem("manager_sim_api_provider") || "gemini";
    this.useActualAI = localStorage.getItem("manager_sim_use_actual_ai") === "true";
    this.isAILoading = false;
  }

  setAPIConfig(provider, key, enabled) {
    this.apiProvider = provider;
    this.apiKey = key;
    this.useActualAI = enabled;
    localStorage.setItem("manager_sim_api_provider", provider);
    localStorage.setItem("manager_sim_api_key", key);
    localStorage.setItem("manager_sim_use_actual_ai", enabled ? "true" : "false");
  }

  // Pre-configured meetings templates (Offline)
  getMeetingTemplate(type) {
    const templates = {
      weekly_sync: {
        title: "Weekly Status Alignment Meeting",
        description: "Victoria wants a breakdown of current project velocity and employee satisfaction.",
        intro: "Alright, let's circle back on our deliverables. I've been looking at the burn-up charts and frankly, I'm not seeing the synergy I expected. Explain yourself. Why are our milestones lagging?",
        options: [
          {
            text: "Apologize and promise the team will work overtime.",
            dialogue: "We had some integration roadblocks, Victoria. My team will pull 60-hour weeks to get us back on track.",
            response: "Good. I like the hustle, though watch the burnout. Make sure they deliver by Friday.",
            trustChange: 15,
            moraleChange: -20,
            projectChange: 15
          },
          {
            text: "Deflect blame onto the Junior Developers.",
            dialogue: "Honestly, the junior staff has been dragging us down. Jordan is constantly late and falls asleep at their desk.",
            response: "Then manage them! That's literally your job title. If Jordan is a passenger, discipline them. I don't pay you to make excuses.",
            trustChange: -5,
            moraleChange: -10,
            disciplineChange: 15
          },
          {
            text: "Request more budget to hire senior contractors.",
            dialogue: "We are under-resourced. If you want these KPIs met, I need an extra $5,000 for elite contractors.",
            response: "Request budget? In this macro-economic climate? You must be joking. Work with what you have or I'll find a manager who can.",
            trustChange: -15,
            budgetChange: 0,
            moraleChange: 5
          }
        ]
      },
      budget_crisis: {
        title: "EMERGENCY: Budget Rationalization",
        description: "Victoria is demanding a 15% reduction in department overhead.",
        intro: "We're facing severe headwinds from corporate. We need to streamline our operational expenditure by 15% immediately. If you can't find the fat to cut, I'll cut it for you. Who are we letting go?",
        options: [
          {
            text: "Offer to lay off your lowest performer.",
            dialogue: "I'll initiate the offboarding process for Jordan. That will save us $4,200/week.",
            response: "A tough call, but highly professional. It shows you prioritize our bottom line. Let HR know by EOD.",
            trustChange: 20,
            moraleChange: -25,
            fireJordan: true
          },
          {
            text: "Refuse to fire anyone and volunteer for a salary cut.",
            dialogue: "My team is lean enough. I will take a 20% pay cut myself instead of laying off staff.",
            response: "Noble, but completely misguided. That only saves a fraction, and it signals you value sentiment over scale. Fine, I'll take the salary cut, but I'm keeping a very close eye on your output.",
            trustChange: -10,
            moraleChange: 15,
            salaryCut: true
          },
          {
            text: "Suggest cutting the marketing and breakroom budget.",
            dialogue: "We can cancel the office catering, halt breakroom coffee supply, and trim marketing tools.",
            response: "Okay, that saves some pennies, but the coffee machine cuts are going to cause a riot. I'll approve it for now, but productivity better not slip.",
            trustChange: 5,
            budgetChange: 800,
            moraleChange: -15
          }
        ]
      },
      disciplinary_review: {
        title: "Incidence Escalation Sync",
        description: "HR reported major behavioral problems in your department.",
        intro: "HR has compiled a report on your team. We have issues ranging from loud keyboard harassment to suspected lunch theft. This is toxic. Why is your team out of control?",
        options: [
          {
            text: "Promise immediate strict discipline (Performance Improvement Plans).",
            dialogue: "I will put the problem employees on strict PIPs immediately and increase surveillance.",
            response: "Excellent. I want to see action items. A disciplined team is an efficient team. Keep me updated.",
            trustChange: 15,
            moraleChange: -15,
            disciplineChange: 35
          },
          {
            text: "Defend your team's quirks as 'creative culture'.",
            dialogue: "A bit of chaos is healthy for creative output. The mechanical keyboards and lunch mixups build character.",
            response: "Character? It builds lawsuits! I run a corporate department, not an art school. Get them in line before I get HR involved with you.",
            trustChange: -15,
            moraleChange: 10,
            disciplineChange: -20
          }
        ]
      }
    };
    return templates[type] || templates.weekly_sync;
  }

  // Starts a meeting
  startMeeting(type) {
    this.history = [];
    const template = this.getMeetingTemplate(type);
    this.currentMeeting = {
      type: type,
      title: template.title,
      description: template.description,
      intro: template.intro,
      options: template.options,
      stage: "intro",
      speaker: "Victoria Vance (VP)",
      text: template.intro,
      movesLeft: 3 // Max dialogue interactions before meeting wraps up
    };

    this.renderMeetingScreen();
  }

  // Core render for the meeting modal overlay
  renderMeetingScreen() {
    const overlay = document.getElementById("meeting-overlay");
    if (!overlay) return;

    overlay.classList.remove("hidden");
    overlay.innerHTML = `
      <div class="meeting-box glass-panel animated fade-in">
        <div class="meeting-header">
          <div class="meeting-badge">MEETING IN PROGRESS</div>
          <h2>${this.currentMeeting.title}</h2>
          <p class="meeting-desc">${this.currentMeeting.description}</p>
        </div>

        <div class="meeting-content">
          <!-- Boss Visual representation -->
          <div class="boss-visual">
            <div class="boss-avatar-wrapper">
              <span class="boss-emoji">👩‍💼</span>
              <div class="boss-pulse"></div>
            </div>
            <div class="boss-identity">
              <h3>Victoria Vance</h3>
              <span class="boss-title">VP of Operations, Synthetix Corp</span>
              <div class="boss-mood">Mood: <span id="boss-mood-text" class="text-danger">Critically Demanding</span></div>
            </div>
          </div>

          <!-- Dialog area -->
          <div class="chat-viewport" id="meeting-chat-viewport">
            <div class="chat-bubble boss">
              <span class="speaker-name">Victoria Vance (VP)</span>
              <p>${this.currentMeeting.text}</p>
            </div>
            ${this.history.map(msg => `
              <div class="chat-bubble ${msg.role}">
                <span class="speaker-name">${msg.role === 'user' ? 'You (Manager)' : 'Victoria Vance (VP)'}</span>
                <p>${msg.text}</p>
              </div>
            `).join("")}
            ${this.isAILoading ? `
              <div class="chat-bubble boss loading-bubble">
                <span class="speaker-name">Victoria Vance is typing</span>
                <div class="typing-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            ` : ""}
          </div>
        </div>

        <div class="meeting-footer">
          ${this.currentMeeting.stage === "ended" ? `
            <button class="btn btn-primary btn-block" onclick="window.meetingEngine.closeMeeting()">Return to Desk</button>
          ` : `
            <div class="input-controls">
              <!-- Preset responses -->
              <div class="preset-options-container" id="preset-options">
                ${this.currentMeeting.options ? this.currentMeeting.options.map((opt, idx) => `
                  <button class="btn btn-outline text-left" onclick="window.meetingEngine.choosePreset(${idx})">
                    <strong>Option ${idx + 1}:</strong> ${opt.text}
                  </button>
                `).join("") : ""}
              </div>

              <div class="divider"><span>OR TYPE YOUR OWN RESPONSE</span></div>

              <!-- AI Custom input -->
              <div class="custom-input-group">
                <input type="text" id="meeting-custom-input" placeholder="Type your response to Victoria here..." onkeydown="if(event.key === 'Enter') window.meetingEngine.submitCustomResponse()">
                <button class="btn btn-primary" onclick="window.meetingEngine.submitCustomResponse()" ${this.isAILoading ? 'disabled' : ''}>
                  Send
                </button>
              </div>
              <div class="ai-mode-status">
                <span class="indicator-dot ${this.useActualAI ? 'active' : ''}"></span>
                ${this.useActualAI ? 'Actual AI Mode Enabled (Gemini/OpenAI)' : 'Offline NLP Mock AI active'} 
                <span class="settings-hint">(Configure in Game Settings)</span>
              </div>
            </div>
          `}
        </div>
      </div>
    `;

    // Scroll to bottom of chat
    setTimeout(() => {
      const v = document.getElementById("meeting-chat-viewport");
      if (v) v.scrollTop = v.scrollHeight;
    }, 50);
  }

  // Handle Preset Options (Offline / Structured Mode)
  choosePreset(idx) {
    const opt = this.currentMeeting.options[idx];
    if (!opt) return;

    this.history.push({ role: "user", text: opt.dialogue });
    this.isAILoading = true;
    this.renderMeetingScreen();

    // Remove options from screen to prevent double click
    this.currentMeeting.options = null;

    setTimeout(() => {
      this.isAILoading = false;
      this.history.push({ role: "boss", text: opt.response });

      // Apply changes to application state
      if (opt.trustChange) this.app.updateStat("vptrust", opt.trustChange);
      if (opt.moraleChange) this.app.updateStat("morale", opt.moraleChange);
      if (opt.budgetChange) this.app.updateStat("budget", opt.budgetChange);
      if (opt.projectChange) this.app.updateStat("project_progress", opt.projectChange);
      
      // Specials
      if (opt.fireJordan) {
        this.app.fireEmployee("emp_2"); // jordan's ID
      }
      if (opt.salaryCut) {
        this.app.updateStat("budget", 500); // saves budget
        this.app.updateStat("morale", 10);
      }
      if (opt.disciplineChange) {
        this.app.employees.forEach(e => {
          e.discipline = Math.min(100, e.discipline + opt.disciplineChange);
        });
      }

      this.currentMeeting.stage = "ended";
      this.renderMeetingScreen();
    }, 1200);
  }

  // Handle Custom Typed Responses (Actual AI or Local Mock NLP)
  async submitCustomResponse() {
    const inputEl = document.getElementById("meeting-custom-input");
    if (!inputEl) return;
    const text = inputEl.value.trim();
    if (!text || this.isAILoading) return;

    inputEl.value = "";
    this.history.push({ role: "user", text: text });
    this.isAILoading = true;
    this.renderMeetingScreen();

    if (this.useActualAI && this.apiKey) {
      await this.fetchActualAIResponse(text);
    } else {
      await this.fetchMockAIResponse(text);
    }
  }

  // Local Keyword Sentiment Mock AI
  fetchMockAIResponse(playerText) {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.isAILoading = false;
        
        let responseText = "";
        let trustChange = 0;
        let moraleChange = 0;
        let budgetChange = 0;
        let projectChange = 0;

        const lowerText = playerText.toLowerCase();

        // Simple sentiment check
        if (lowerText.includes("sorry") || lowerText.includes("apologize") || lowerText.includes("my fault") || lowerText.includes("responsibility")) {
          responseText = "Accepting responsibility is a start, but I need solutions, not apologies. I am marking this on your file. I want a 10% increase in productivity by tomorrow.";
          trustChange = 5;
          moraleChange = -5;
          projectChange = 5;
        } else if (lowerText.includes("fire") || lowerText.includes("layoff") || lowerText.includes("let go") || lowerText.includes("dismiss")) {
          responseText = "Firing is a drastic measure, but sometimes necessary to prune the weak. Make sure you back it up with documentation, or HR will have a fit. Keep focus on the targets.";
          trustChange = 10;
          moraleChange = -15;
          projectChange = -5;
        } else if (lowerText.includes("budget") || lowerText.includes("money") || lowerText.includes("raise") || lowerText.includes("salary")) {
          responseText = "You are asking for financial adjustments? Let me make this clear: our current burn rate is scrutinized by the board. Budget increases are locked. You need to leverage existing assets.";
          trustChange = -10;
          moraleChange = 5;
        } else if (lowerText.includes("lazy") || lowerText.includes("jordan") || lowerText.includes("alex") || lowerText.includes("blame") || lowerText.includes("late")) {
          responseText = "Throwing your subordinates under the bus? A manager is captain of their ship. If your team is failing, it reflects directly on your leadership metrics. Discipline them or I will discipline you.";
          trustChange = -15;
          moraleChange = -10;
        } else if (lowerText.includes("overtime") || lowerText.includes("weekend") || lowerText.includes("late night") || lowerText.includes("work hard")) {
          responseText = "Yes! That's the alignment we need. Have the team work through the weekend to resolve these delivery blockers. That will help hit our targets.";
          trustChange = 15;
          moraleChange = -20;
          projectChange = 15;
        } else {
          // General passive-aggressive buzzwords response
          const corporateComms = [
            "Let's double-click on that. What are the tangible action items here? I need to report status back to the VP group.",
            "I hear your words, but I don't see the execution metrics. We need to focus on low-hanging fruits first.",
            "Let's take this offline and circle back. Right now, I need you focused on scaling our operational velocity.",
            "That sounds like a legacy mindset. We need to leverage our synergy to optimize cross-functional outputs.",
            "I'm not sensing deep alignment from you. I want to see a full mitigation plan on my desk tomorrow morning."
          ];
          responseText = corporateComms[Math.floor(Math.random() * corporateComms.length)];
          trustChange = -2;
          moraleChange = -2;
        }

        this.history.push({ role: "boss", text: responseText });
        
        // Apply stats changes
        this.app.updateStat("vptrust", trustChange);
        this.app.updateStat("morale", moraleChange);
        this.app.updateStat("budget", budgetChange);
        this.app.updateStat("project_progress", projectChange);

        this.currentMeeting.movesLeft--;
        if (this.currentMeeting.movesLeft <= 0) {
          this.currentMeeting.stage = "ended";
        }
        
        this.renderMeetingScreen();
        resolve();
      }, 1500);
    });
  }

  // Live Gemini API Call for Actual AI
  async fetchActualAIResponse(playerText) {
    // Construct rich system prompt outlining the game rules
    const systemPrompt = `You are playing the role of Victoria Vance, the VP of Operations at Synthetix Corp. You are a highly critical, micro-managing, corporate-jargon-using supervisor.
The player is a Middle Manager reporting to you. 

Game Rules:
- You must reply in-character as Victoria Vance. Keep it concise, passive-aggressive, and highly demanding.
- Use corporate buzzwords: "synergy", "low-hanging fruit", "operational velocity", "alignment", "circle back", "leverage", "deliverables", "burn-up charts".
- You MUST evaluate the player's performance based on their response.
- You MUST output your response as a valid JSON object. Do not output any markdown formatting, code blocks, or text outside the JSON. The JSON format is exactly:
{
  "dialogue": "Your verbal response here...",
  "trust_change": -15 to 15,
  "morale_change": -20 to 20,
  "budget_change": -1000 to 1000,
  "project_progress_change": -10 to 20,
  "legal_risk_change": -10 to 15,
  "meeting_ended": true/false
}

Current Department State:
- Manager Job Security (VP Trust): ${this.app.vptrust}%
- Team Morale: ${this.app.morale}%
- Remaining Budget: $${this.app.budget}
- Active Project: ${this.app.activeProject ? this.app.activeProject.name : "None"}
- Project Completion: ${this.app.activeProject ? this.app.activeProject.progress : 0}%
- Current Day of the Week: ${this.app.days[this.app.currentDay % 5]} (Week ${Math.ceil((this.app.currentDay + 1) / 5)})
- Current Team Roster: ${this.app.employees.map(e => `${e.name} (${e.role}, Competence: ${e.competence}%, Morale: ${e.morale}%, Discipline Issues: ${100 - e.discipline}%)`).join(", ")}

Previous Conversation History:
${this.history.slice(0, -1).map(h => `${h.role === 'user' ? 'Manager' : 'Victoria Vance'}: ${h.text}`).join("\n")}
Manager's latest message: "${playerText}"

Respond as Victoria Vance in JSON format now.`;

    try {
      let url = "";
      let payload = {};

      if (this.apiProvider === "gemini") {
        url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;
        payload = {
          contents: [
            {
              parts: [{ text: systemPrompt }]
            }
          ],
          generationConfig: {
            responseMimeType: "application/json"
          }
        };
      } else {
        // OpenAI Fallback
        url = "https://api.openai.com/v1/chat/completions";
        payload = {
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "You output JSON only." },
            { role: "user", content: systemPrompt }
          ],
          response_format: { type: "json_object" }
        };
      }

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(this.apiProvider === "openai" ? { "Authorization": `Bearer ${this.apiKey}` } : {})
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      let textResult = "";

      if (this.apiProvider === "gemini") {
        textResult = data.candidates[0].content.parts[0].text;
      } else {
        textResult = data.choices[0].message.content;
      }

      // Parse JSON response
      const resultObj = JSON.parse(textResult.trim());
      
      this.isAILoading = false;
      this.history.push({ role: "boss", text: resultObj.dialogue || "Let's keep driving output." });

      // Apply changes
      if (resultObj.trust_change) this.app.updateStat("vptrust", resultObj.trust_change);
      if (resultObj.morale_change) this.app.updateStat("morale", resultObj.morale_change);
      if (resultObj.budget_change) this.app.updateStat("budget", resultObj.budget_change);
      if (resultObj.project_progress_change) this.app.updateStat("project_progress", resultObj.project_progress_change);
      if (resultObj.legal_risk_change) this.app.updateStat("legal_risk", resultObj.legal_risk_change);

      this.currentMeeting.movesLeft--;
      if (resultObj.meeting_ended || this.currentMeeting.movesLeft <= 0) {
        this.currentMeeting.stage = "ended";
      }

      this.renderMeetingScreen();

    } catch (err) {
      console.error("AI Sync failed: ", err);
      // Fallback to Mock
      this.history.push({ role: "boss", text: `[AI Connection Error: ${err.message}] Victoria glares at you. Let's get back to the spreadsheet.` });
      this.isAILoading = false;
      this.currentMeeting.stage = "ended";
      this.renderMeetingScreen();
    }
  }

  closeMeeting() {
    const overlay = document.getElementById("meeting-overlay");
    if (overlay) overlay.classList.add("hidden");
    this.currentMeeting = null;
    this.history = [];
    this.app.renderAll();
    this.app.checkWinLossConditions();
  }
}

window.MeetingsEngine = MeetingsEngine;
