// Corporate Middle Manager Simulator - Main Controller

class AppEngine {
  constructor() {
    this.vptrust = 80;
    this.morale = 70;
    this.budget = 15000;
    this.legalRisk = 10;
    this.currentDay = 0; // 0 to 19 (4 weeks, Mon-Fri)
    this.energyPoints = 3;
    
    this.days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    this.weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];
    
    this.employees = [];
    this.activeProject = null;
    this.completedProjectsCount = 0;
    this.recruits = [];
    this.emails = [];
    this.chatter = [];
    
    this.meetingEngine = null;
  }

  init() {
    console.log("Initializing Manager.OS...");
    
    // Copy initial data
    this.employees = JSON.parse(JSON.stringify(window.INITIAL_EMPLOYEES));
    this.emails = JSON.parse(JSON.stringify(window.PRE_MADE_EMAILS));
    
    // Set up meeting engine
    this.meetingEngine = new window.MeetingsEngine(this);
    window.meetingEngine = this.meetingEngine; // global hook for onclick callbacks
    
    // Setup initial project
    this.startNewProject();
    
    // Generate initial recruits
    this.refreshRecruits();
    
    // Generate initial corporate chatter
    this.generateChatter();
    
    // Load setting inputs from meetings engine
    document.getElementById("settings-use-ai").checked = this.meetingEngine.useActualAI;
    document.getElementById("settings-provider").value = this.meetingEngine.apiProvider;
    document.getElementById("settings-key").value = this.meetingEngine.apiKey;
    
    // Initial Render
    this.renderAll();
  }

  // View router
  switchTab(tabId) {
    document.querySelectorAll(".view-section").forEach(section => {
      section.classList.remove("active");
    });
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
    });
    
    const targetSection = document.getElementById(`view-${tabId}`);
    const targetNav = document.getElementById(`nav-${tabId}`);
    
    if (targetSection) targetSection.classList.add("active");
    if (targetNav) targetNav.classList.add("active");
  }

  // Update game state with safety clamp
  updateStat(stat, delta) {
    if (stat === "vptrust") {
      this.vptrust = Math.max(0, Math.min(100, this.vptrust + delta));
    } else if (stat === "morale") {
      this.morale = Math.max(0, Math.min(100, this.morale + delta));
    } else if (stat === "budget") {
      this.budget = Math.max(0, this.budget + delta);
    } else if (stat === "legal") {
      this.legalRisk = Math.max(0, Math.min(100, this.legalRisk + delta));
    } else if (stat === "project_progress") {
      if (this.activeProject) {
        this.activeProject.progress = Math.max(0, Math.min(100, this.activeProject.progress + delta));
      }
    }
    this.renderStatusBar();
  }

  // Employee Training action
  trainEmployee(empId) {
    if (this.energyPoints <= 0) return;
    const emp = this.employees.find(e => e.id === empId);
    if (!emp) return;
    
    emp.competence = Math.min(100, emp.competence + 8);
    emp.morale = Math.max(0, emp.morale - 5); // Training is stressful
    emp.productivity = Math.floor(emp.competence * (emp.morale / 100));
    emp.burnout = Math.min(100, emp.burnout + 12);
    
    this.energyPoints--;
    this.addChatter(`${emp.name} attended mandatory technical mentoring. Competence improved!`);
    this.renderAll();
  }

  // Employee Discipline action modal wrapper
  disciplineEmployee(empId) {
    if (this.energyPoints <= 0) return;
    const emp = this.employees.find(e => e.id === empId);
    if (!emp) return;
    
    // Choose discipline degree
    const options = [
      { text: "Issue Formal Warning (Costs 1 Energy point)", cost: 1, disciplineGained: 15, moraleLost: 10 },
      { text: "Enforce 1-Day Suspension (Costs 2 Energy points)", cost: 2, disciplineGained: 35, moraleLost: 25, suspend: true }
    ];
    
    // Prompt dialogue overlay
    const selectDiv = document.createElement("div");
    selectDiv.className = "modal-overlay";
    selectDiv.id = "discipline-temp-modal";
    selectDiv.innerHTML = `
      <div class="modal-box glass-panel animated fade-in">
        <div class="modal-header">
          <h2>Discipline Employee: ${emp.name}</h2>
          <p>Current Behavior/Discipline: ${emp.discipline}% (High is good, low is toxic)</p>
        </div>
        <div class="modal-body">
          Select the disciplinary escalation route for ${emp.name}:
          <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 16px;">
            ${options.map((opt, idx) => `
              <button class="btn btn-outline text-left" onclick="window.appEngine.executeDiscipline('${empId}', ${idx})">
                ${opt.text}
              </button>
            `).join("")}
          </div>
        </div>
        <button class="btn btn-primary btn-block" onclick="document.getElementById('discipline-temp-modal').remove()">Cancel</button>
      </div>
    `;
    document.body.appendChild(selectDiv);
  }

  executeDiscipline(empId, idx) {
    const emp = this.employees.find(e => e.id === empId);
    if (!emp) return;
    
    const costs = [
      { cost: 1, disciplineGained: 20, moraleLost: 15, msg: "received a formal written warning." },
      { cost: 2, disciplineGained: 45, moraleLost: 30, suspend: true, msg: "was suspended for the day." }
    ];
    
    const choice = costs[idx];
    if (this.energyPoints < choice.cost) {
      alert("Not enough Energy Points!");
      return;
    }
    
    this.energyPoints -= choice.cost;
    emp.discipline = Math.min(100, emp.discipline + choice.disciplineGained);
    emp.morale = Math.max(0, emp.morale - choice.moraleLost);
    
    if (choice.suspend) {
      emp.status = "Suspended";
    }
    
    document.getElementById("discipline-temp-modal").remove();
    this.addChatter(`${emp.name} ${choice.msg}`);
    this.renderAll();
  }

  // Employee Promotion action
  promoteEmployee(empId) {
    if (this.energyPoints <= 0) return;
    const emp = this.employees.find(e => e.id === empId);
    if (!emp) return;
    
    const salaryIncrease = Math.floor(emp.salary * 0.15);
    emp.salary += salaryIncrease;
    emp.morale = Math.min(100, emp.morale + 30);
    emp.competence = Math.min(100, emp.competence + 5);
    emp.burnout = Math.max(0, emp.burnout - 20); // promotions reduce burnout
    
    this.energyPoints--;
    this.addChatter(`${emp.name} was promoted! Weekly salary overhead increased by $${salaryIncrease}.`);
    this.renderAll();
  }

  // Place Employee on a Performance Improvement Plan (PIP)
  placeOnPIP(empId) {
    if (this.energyPoints <= 0) return;
    const emp = this.employees.find(e => e.id === empId);
    if (!emp) return;
    
    emp.status = "On PIP";
    emp.pipDaysLeft = 3;
    emp.morale = 15; // Plummets morale
    emp.burnout = Math.min(100, emp.burnout + 20); // extreme stress
    
    this.energyPoints--;
    this.addChatter(`PIP PROTOCOL: ${emp.name} was placed on a 3-Day Performance Improvement Plan.`);
    this.renderAll();
  }

  // Fire Employee (Realistic Severance/Wrongful Termination checks)
  fireEmployee(empId) {
    const empIndex = this.employees.findIndex(e => e.id === empId);
    if (empIndex === -1) return;
    
    const emp = this.employees[empIndex];
    const firedName = emp.name;
    
    let severanceCost = 0;
    let legalRiskIncrease = 0;
    
    // Check if fire is legally protected (Failed PIP or low discipline)
    if (emp.status === "Failed PIP" || emp.discipline < 40) {
      severanceCost = 0;
      legalRiskIncrease = 5;
      this.addChatter(`JUSTIFIED TERMINATION: ${firedName} was let go for documented cause. No severance required.`);
    } else {
      // Wrongful termination costs 2 weeks severance and legal risk penalty
      severanceCost = Math.floor(emp.salary * 2);
      legalRiskIncrease = 25;
      this.budget = Math.max(0, this.budget - severanceCost);
      this.updateStat("legal", legalRiskIncrease);
      this.addChatter(`WRONGFUL TERMINATION: Fired ${firedName} without prior PIP or cause. Paid $${severanceCost.toLocaleString()} severance. Legal risk increased!`);
    }
    
    this.employees.splice(empIndex, 1);
    
    // Remaining staff gets scared
    this.morale = Math.max(0, this.morale - 15);
    
    // If they were assigned to project, remove them
    if (this.activeProject) {
      const idx = this.activeProject.workers.indexOf(empId);
      if (idx !== -1) this.activeProject.workers.splice(idx, 1);
    }
    
    this.renderAll();
    this.checkWinLossConditions();
  }


  // Hire new employee from candidate list
  hireEmployee(candId) {
    const candIdx = this.recruits.findIndex(c => c.id === candId);
    if (candIdx === -1) return;
    
    const candidate = this.recruits[candIdx];
    if (this.budget < candidate.salary) {
      alert("Insufficient department budget to cover their signing salary!");
      return;
    }
    
    // Add to employees list
    this.employees.push({
      id: "emp_" + Date.now(),
      name: candidate.name,
      role: candidate.role,
      competence: candidate.competence,
      morale: 80,
      discipline: candidate.discipline,
      salary: candidate.salary,
      quirk: candidate.quirk,
      productivity: Math.floor(candidate.competence * 0.8),
      burnout: 0,
      status: "Working",
      avatar: candidate.avatar
    });
    
    // Remove from candidates list
    this.recruits.splice(candIdx, 1);
    
    this.addChatter(`Hired ${candidate.name} as a new ${candidate.role}.`);
    this.renderAll();
  }

  // Project management
  startNewProject() {
    const projectsList = [
      { name: "Project Apex (CRM Overhaul)", difficulty: 400, payout: 5000, deadline: 5 },
      { name: "Synthetix Cloud Migration", difficulty: 600, payout: 7500, deadline: 7 },
      { name: "UI Design Redesign System", difficulty: 350, payout: 4000, deadline: 4 },
      { name: "Automated QA Framework Integration", difficulty: 500, payout: 6000, deadline: 6 }
    ];
    
    const proj = projectsList[Math.floor(Math.random() * projectsList.length)];
    this.activeProject = {
      name: proj.name,
      difficulty: proj.difficulty,
      progress: 0,
      payout: proj.payout,
      deadline: proj.deadline,
      daysRemaining: proj.deadline,
      workers: []
    };
  }

  toggleWorkerOnProject(empId) {
    if (!this.activeProject) return;
    
    const idx = this.activeProject.workers.indexOf(empId);
    if (idx === -1) {
      this.activeProject.workers.push(empId);
    } else {
      this.activeProject.workers.splice(idx, 1);
    }
    this.renderAll();
  }

  // Advance Day - Core Loop Turn transition
  nextDay() {
    // Feature creep check (20% chance if progress is active)
    if (this.activeProject && Math.random() < 0.20 && this.activeProject.progress > 10 && this.activeProject.progress < 85) {
      const scopeIncrease = Math.floor(this.activeProject.difficulty * 0.25);
      this.activeProject.difficulty += scopeIncrease;
      this.activeProject.progress = Math.max(0, Math.floor((this.activeProject.progress * (this.activeProject.difficulty - scopeIncrease)) / this.activeProject.difficulty));
      
      this.emails.unshift({
        id: "creep_" + Date.now(),
        sender: "Victoria Vance (VP)",
        subject: `RE: Spec Alignment on ${this.activeProject.name}`,
        body: `Hi, we just completed a leadership roadmap sync. We are shifting requirements to cover enterprise security integrations immediately. I've updated the roadmap specs. I expect synergy to pull us through this expansion.`,
        time: `${this.days[this.currentDay % 5]} Morning`,
        read: false
      });
      this.addChatter(`SCOPE CREEP: Victoria expanded the specs for ${this.activeProject.name}. Progress delayed.`);
    }

    // Process project progress
    if (this.activeProject) {
      let dailyCompetenceContribution = 0;
      let activeEngineersCount = 0;
      
      // Count working/PIP assigned staff
      this.activeProject.workers.forEach(empId => {
        const emp = this.employees.find(e => e.id === empId);
        if (emp && (emp.status === "Working" || emp.status === "On PIP")) {
          activeEngineersCount++;
        }
      });

      // Brooks' Law Overhead Penalty: Adding more than 2 devs causes merge conflicts and communication overhead
      let brooksPenaltyMultiplier = 1.0;
      if (activeEngineersCount > 2) {
        brooksPenaltyMultiplier = Math.max(0.4, 1.0 - (activeEngineersCount - 2) * 0.15); // -15% output per extra developer
      }

      this.activeProject.workers.forEach(empId => {
        const emp = this.employees.find(e => e.id === empId);
        if (emp && (emp.status === "Working" || emp.status === "On PIP")) {
          // PIP employees work at extreme 95% output out of sheer panic, normal uses morale
          const outputModifier = emp.status === "On PIP" ? 0.95 : (emp.morale / 100);
          const modifier = outputModifier * (emp.discipline / 100) * brooksPenaltyMultiplier;
          
          dailyCompetenceContribution += emp.competence * modifier;
          
          // Stress / Burnout increase (working on PIP is twice as exhausting!)
          emp.burnout = Math.min(100, emp.burnout + (emp.status === "On PIP" ? 16 : 8));
          if (emp.burnout > 75) {
            emp.morale = Math.max(0, emp.morale - 8);
          }
        }
      });

      // Suspended employees recover status
      this.employees.forEach(emp => {
        if (emp.status === "Suspended") {
          emp.status = "Working";
        }
      });
      
      const pctGain = (dailyCompetenceContribution / this.activeProject.difficulty) * 100;
      this.activeProject.progress = Math.min(100, Math.floor(this.activeProject.progress + pctGain));
      this.activeProject.daysRemaining--;
      
      // Project resolution
      if (this.activeProject.progress >= 100) {
        this.budget += this.activeProject.payout;
        this.vptrust = Math.min(100, this.vptrust + 15);
        this.completedProjectsCount++;
        this.addChatter(`PROJECT COMPLETED: ${this.activeProject.name}. Earned $${this.activeProject.payout} budget bonus!`);
        this.startNewProject();
      } else if (this.activeProject.daysRemaining <= 0) {
        // Project failed deadline
        this.vptrust = Math.max(0, this.vptrust - 25);
        this.addChatter(`PROJECT FAILED DEADLINE: ${this.activeProject.name}. VP trust decreased!`);
        this.startNewProject();
      }
    }
    
    // Daily Salary burn calculations (salaries are weekly / 5 days)
    let totalSalaryCost = 0;
    this.employees.forEach(e => {
      totalSalaryCost += Math.floor(e.salary / 5);
    });
    this.budget = Math.max(0, this.budget - totalSalaryCost);
    
    // Increment Day
    this.currentDay++;
    this.energyPoints = 3; // Reset energy points
    
    // Burnout, PIP, and Morale passive updates
    this.employees.forEach(emp => {
      // 1. Burnout Leave: if burnout hits 100%, force 2 days of paid leave
      if (emp.burnout >= 100 && emp.status !== "On Burnout Leave" && emp.status !== "Suspended") {
        emp.status = "On Burnout Leave";
        emp.leaveDaysLeft = 2;
        emp.burnout = 20; // reset
        emp.morale = Math.min(100, emp.morale + 30);
        this.addChatter(`BURNOUT LEAVE: ${emp.name} reached 100% burnout and is taking a 2-day paid mental health leave.`);
        
        // Remove from project
        if (this.activeProject) {
          const idx = this.activeProject.workers.indexOf(emp.id);
          if (idx !== -1) this.activeProject.workers.splice(idx, 1);
        }
      }
      
      // Leave progression
      if (emp.status === "On Burnout Leave") {
        emp.leaveDaysLeft--;
        if (emp.leaveDaysLeft <= 0) {
          emp.status = "Working";
          this.addChatter(`${emp.name} returned to work from mental health leave.`);
        }
      }

      // 2. PIP progression
      if (emp.status === "On PIP") {
        emp.pipDaysLeft--;
        if (emp.pipDaysLeft <= 0) {
          // Pass PIP if their parameters are healthy, otherwise Fail PIP
          if (emp.discipline >= 70 && emp.competence >= 55) {
            emp.status = "Working";
            emp.morale = 45;
            this.addChatter(`PIP RECOVERY: ${emp.name} successfully met PIP targets and returned to normal status.`);
          } else {
            emp.status = "Failed PIP";
            this.addChatter(`PIP FAILED: ${emp.name} failed PIP expectations. You can fire them without legal penalty.`);
          }
        }
      }
      
      // Natural recuperation if resting (working does not rest)
      if (emp.status === "Working" && this.activeProject && !this.activeProject.workers.includes(emp.id)) {
        emp.burnout = Math.max(0, emp.burnout - 15);
        emp.morale = Math.min(100, emp.morale + 5);
      }
      
      // Resignation risk (doesn't trigger if they are on leave or PIP)
      if (emp.morale < 20 && emp.status === "Working" && Math.random() < 0.25) {
        this.addChatter(`RESIGNATION: ${emp.name} resigned due to toxic work culture.`);
        this.fireEmployee(emp.id);
      }
    });

    // Random Incidents email triggers
    this.triggerRandomIncidents();

    // Check for Scheduled Meetings
    this.checkMeetingsSchedule();
    
    // Refresh recruits pool daily
    this.refreshRecruits();
    
    this.renderAll();
    this.checkWinLossConditions();
  }


  triggerRandomIncidents() {
    if (Math.random() < 0.35) {
      const evt = window.OFFICE_EVENTS[Math.floor(Math.random() * window.OFFICE_EVENTS.length)];
      // Check if not already in emails
      if (!this.emails.some(e => e.id === evt.id)) {
        this.emails.unshift({
          id: evt.id,
          sender: "HR System Alert",
          subject: `INCIDENT REPORT: ${evt.title}`,
          body: `${evt.message}\n\nVP Vance expects you to handle this immediately. What is your choice?`,
          time: `${this.days[this.currentDay % 5]} Morning`,
          read: false,
          eventTrigger: evt
        });
      }
    }
  }

  checkMeetingsSchedule() {
    // Scheduled critical syncs on Fridays (day index 4, 9, 14, 19)
    const dayOfCampaign = this.currentDay;
    if (dayOfCampaign === 4) {
      this.meetingEngine.startMeeting("weekly_sync");
    } else if (dayOfCampaign === 9) {
      const avgDiscipline = this.employees.reduce((acc, e) => acc + e.discipline, 0) / this.employees.length;
      if (avgDiscipline < 65) {
        this.meetingEngine.startMeeting("disciplinary_review");
      } else {
        this.meetingEngine.startMeeting("weekly_sync");
      }
    } else if (dayOfCampaign === 14) {
      if (this.budget < 6000) {
        this.meetingEngine.startMeeting("budget_crisis");
      } else {
        this.meetingEngine.startMeeting("weekly_sync");
      }
    } else if (dayOfCampaign === 19) {
      // Final Sync
      this.meetingEngine.startMeeting("weekly_sync");
    }
  }

  // Recruit candidates creator
  refreshRecruits() {
    const jobAvatars = ["👨‍💻", "👩‍💻", "🎨", "🕵️‍♂️", "👩‍💼", "👨‍💼"];
    this.recruits = [];
    for (let i = 0; i < 3; i++) {
      const first = window.NAMES.first[Math.floor(Math.random() * window.NAMES.first.length)];
      const last = window.NAMES.last[Math.floor(Math.random() * window.NAMES.last.length)];
      const role = window.ROLES[Math.floor(Math.random() * window.ROLES.length)];
      
      const compVar = Math.floor(Math.random() * 20) - 10;
      const salaryVar = Math.floor(Math.random() * 1000) - 500;
      
      this.recruits.push({
        id: "cand_" + i + "_" + Date.now(),
        name: `${first} ${last}`,
        role: role.title,
        competence: Math.max(30, Math.min(95, role.baseCompetence + compVar)),
        discipline: Math.max(30, Math.min(100, role.baseDiscipline + Math.floor(Math.random() * 20))),
        salary: Math.max(3000, role.baseSalary + salaryVar),
        quirk: window.NAMES.quirks[Math.floor(Math.random() * window.NAMES.quirks.length)],
        avatar: jobAvatars[Math.floor(Math.random() * jobAvatars.length)]
      });
    }
  }

  // Chatter Feed
  generateChatter() {
    this.chatter = [
      "Victoria Vance is reviewing the department structure.",
      "Synthetix general Slack is heating up over missing avocados.",
      "Rumors say Q4 targets are double the current capacity.",
      "The engineering department is suffering from a mechanical keyboard shortage."
    ];
  }

  addChatter(text) {
    this.chatter.unshift(text);
    if (this.chatter.length > 8) this.chatter.pop();
  }

  // Win-Loss evaluation
  checkWinLossConditions() {
    const endOverlay = document.getElementById("game-over-overlay");
    const endTitle = document.getElementById("end-title");
    const endMsg = document.getElementById("end-message");

    if (this.vptrust <= 0) {
      endTitle.innerText = "FIRED!";
      endTitle.className = "text-danger";
      endMsg.innerText = "Victoria Vance called you into her office. She reviewed your trust index and requested your badge. 'You fail to synergize with our corporate mission. Pack your things.'";
      endOverlay.classList.remove("hidden");
    } else if (this.budget <= 0) {
      endTitle.innerText = "BANKRUPT!";
      endTitle.className = "text-danger";
      endMsg.innerText = "Your department budget is completely empty. The CFO has shut down operations and audited your expenses. You have been fired for severe financial mismanagement.";
      endOverlay.classList.remove("hidden");
    } else if (this.legalRisk >= 100) {
      endTitle.innerText = "CORPORATE LAWSUIT!";
      endTitle.className = "text-danger";
      endMsg.innerText = "HR complaints and toxic workspace infractions reached 100%. The corporation was hit with a major class-action lawsuit from former employees. You are being held legally liable.";
      endOverlay.classList.remove("hidden");
    } else if (this.employees.length === 0) {
      endTitle.innerText = "DEPARTMENT COLLAPSE!";
      endTitle.className = "text-danger";
      endMsg.innerText = "Your entire team has resigned or been fired. With no one to execute tasks, you cannot build synergy. You are laid off due to total organizational failure.";
      endOverlay.classList.remove("hidden");
    } else if (this.currentDay >= 20) {
      endTitle.innerText = "PROMOTED!";
      endTitle.className = "text-success";
      endMsg.innerText = `Congratulations! You survived the 4-week corporate gauntlet. 
      Completed Projects: ${this.completedProjectsCount}
      Final Victoria Vance Trust: ${this.vptrust}%
      Final Roster Count: ${this.employees.length}
      
      The VP Vance has promoted you to Senior Director of Strategic Alignment. You now get a slightly larger cubicle and get to torture other middle managers.`;
      endOverlay.classList.remove("hidden");
    }
  }

  // --- Rendering UI views ---

  renderStatusBar() {
    document.getElementById("stat-vptrust").innerText = `${this.vptrust}%`;
    document.getElementById("meter-vptrust").style.width = `${this.vptrust}%`;
    
    document.getElementById("stat-morale").innerText = `${this.morale}%`;
    document.getElementById("meter-morale").style.width = `${this.morale}%`;
    
    document.getElementById("stat-budget").innerText = `$${this.budget.toLocaleString()}`;
    
    let weeklyExpenses = 0;
    this.employees.forEach(e => weeklyExpenses += e.salary);
    document.getElementById("indicator-budget").innerText = `Weekly Overhead: -$${weeklyExpenses.toLocaleString()}`;
    
    document.getElementById("stat-legal").innerText = `${this.legalRisk}%`;
    document.getElementById("meter-legal").style.width = `${this.legalRisk}%`;
  }

  renderDeskTab() {
    const listEl = document.getElementById("email-inbox-list");
    if (!listEl) return;
    
    listEl.innerHTML = "";
    
    if (this.emails.length === 0) {
      listEl.innerHTML = `<p style="color: var(--text-muted); font-size: 13px;">Your inbox is empty. Absolute bliss.</p>`;
      return;
    }
    
    this.emails.forEach((email, idx) => {
      const card = document.createElement("div");
      card.className = `email-item ${email.read ? '' : 'unread'}`;
      card.onclick = () => this.openEmail(idx);
      card.innerHTML = `
        <div class="email-meta">
          <span class="email-sender">${email.sender}</span>
          <span>${email.time}</span>
        </div>
        <div class="email-subject">${email.subject}</div>
        <div class="email-preview">${email.body}</div>
      `;
      listEl.appendChild(card);
    });

    // Render Calendar
    const calEl = document.getElementById("calendar-events-container");
    const nextFridayIndex = Math.ceil((this.currentDay + 1) / 5) * 5 - 1;
    const daysUntilMeeting = nextFridayIndex - this.currentDay;
    
    let calHTML = "";
    if (daysUntilMeeting === 0) {
      calHTML = `<p class="text-danger" style="font-weight: 600; font-size: 13px;">🚨 CRITICAL: Victoria Vance has scheduled a Performance Sync Sync-Up for today at 4:30 PM. Be prepared.</p>`;
    } else {
      calHTML = `<p style="font-size: 13px;">Weekly Review Meeting in <strong>${daysUntilMeeting} day${daysUntilMeeting > 1 ? 's' : ''}</strong> (Friday).</p>`;
    }
    calEl.innerHTML = calHTML;

    // Render social chatter feed
    const chatEl = document.getElementById("chatter-feed");
    chatEl.innerHTML = this.chatter.map(c => `
      <div class="tweet-card">
        <div class="tweet-user">@synthetix_anonymous</div>
        <div class="tweet-text">${c}</div>
      </div>
    `).join("");
  }

  openEmail(idx) {
    const email = this.emails[idx];
    if (!email) return;
    
    email.read = true;
    
    document.getElementById("email-modal-subject").innerText = email.subject;
    document.getElementById("email-modal-sender").innerText = email.sender;
    document.getElementById("email-modal-time").innerText = email.time;
    document.getElementById("email-modal-body").innerText = email.body;
    
    const choiceContainer = document.getElementById("email-choices-container");
    choiceContainer.innerHTML = "";
    
    // If it's a decision incident email
    if (email.eventTrigger) {
      email.eventTrigger.choices.forEach((choice, choiceIdx) => {
        const btn = document.createElement("button");
        btn.className = "btn btn-primary text-left";
        btn.innerText = choice.text;
        btn.onclick = () => this.makeEmailChoice(idx, choiceIdx);
        choiceContainer.appendChild(btn);
      });
    }
    
    document.getElementById("email-modal").classList.remove("hidden");
    this.renderDeskTab();
  }

  makeEmailChoice(emailIdx, choiceIdx) {
    const email = this.emails[emailIdx];
    const choice = email.eventTrigger.choices[choiceIdx];
    
    if (choice.budgetChange) this.updateStat("budget", choice.budgetChange);
    if (choice.moraleChange) this.updateStat("morale", choice.moraleChange);
    if (choice.disciplineChange) {
      this.employees.forEach(e => {
        e.discipline = Math.max(0, Math.min(100, e.discipline + choice.disciplineChange));
      });
    }
    if (choice.vptrustChange) this.updateStat("vptrust", choice.vptrustChange);
    if (choice.productivityChange) {
      this.employees.forEach(e => {
        e.productivity = Math.max(0, Math.min(100, e.productivity + choice.productivityChange));
      });
    }
    
    // Accuse Jordan incident handling
    if (choice.text.includes("Accuse Jordan")) {
      const jordan = this.employees.find(e => e.id === "emp_2");
      if (jordan) {
        jordan.morale = Math.max(0, jordan.morale - 30);
        jordan.discipline = Math.min(100, jordan.discipline + 20);
      }
    }
    
    this.addChatter(`Resolved incident: ${email.eventTrigger.title}`);
    
    // Remove email after choice made
    this.emails.splice(emailIdx, 1);
    
    this.closeEmailModal();
    this.renderAll();
  }

  closeEmailModal() {
    document.getElementById("email-modal").classList.add("hidden");
  }

  renderTeamTab() {
    document.getElementById("energy-counter").innerText = `${this.energyPoints} / 3`;
    const grid = document.getElementById("team-grid-container");
    if (!grid) return;
    
    grid.innerHTML = "";
    
    this.employees.forEach(emp => {
      const card = document.createElement("div");
      card.className = "employee-card glass-panel";
      
      const disciplineIssues = 100 - emp.discipline;
      let discClass = "success";
      if (disciplineIssues > 50) discClass = "danger";
      else if (disciplineIssues > 25) discClass = "warning";
      
      // Determine status color and pip details
      let statusColor = "var(--success)";
      let pipStatusInfo = "";
      if (emp.status === "On Burnout Leave") {
        statusColor = "var(--warning)";
      } else if (emp.status === "Suspended") {
        statusColor = "var(--danger)";
      } else if (emp.status === "On PIP") {
        statusColor = "var(--info)";
        pipStatusInfo = ` (${emp.pipDaysLeft}d remaining)`;
      } else if (emp.status === "Failed PIP") {
        statusColor = "var(--danger)";
      }

      card.innerHTML = `
        <div class="emp-header">
          <div class="emp-avatar">${emp.avatar}</div>
          <div class="emp-name-box">
            <h3>${emp.name}</h3>
            <p>${emp.role}</p>
          </div>
        </div>
        <div class="emp-quirk">Quirk: "${emp.quirk}"</div>
        <div class="emp-stats-list">
          <div class="emp-stat-row">
            <span class="emp-stat-label">Competence (Skill)</span>
            <span class="emp-stat-value">${emp.competence}%</span>
          </div>
          <div class="emp-stat-row">
            <span class="emp-stat-label">Morale (Happiness)</span>
            <span class="emp-stat-value ${emp.morale < 30 ? 'danger' : ''}">${emp.morale}%</span>
          </div>
          <div class="emp-stat-row">
            <span class="emp-stat-label">Discipline Issues</span>
            <span class="emp-stat-value ${discClass}">${disciplineIssues}%</span>
          </div>
          <div class="emp-stat-row">
            <span class="emp-stat-label">Burnout Rate</span>
            <span class="emp-stat-value ${emp.burnout > 75 ? 'text-danger' : ''}">${emp.burnout}%</span>
          </div>
          <div class="emp-stat-row">
            <span class="emp-stat-label">Weekly Salary</span>
            <span class="emp-stat-value">$${emp.salary.toLocaleString()}</span>
          </div>
          <div class="emp-stat-row">
            <span class="emp-stat-label">Status</span>
            <span class="emp-stat-value" style="font-weight: 700; color: ${statusColor}">${emp.status}${pipStatusInfo}</span>
          </div>
        </div>
        <div class="emp-actions" style="grid-template-columns: 1fr 1fr; grid-gap: 6px; display: grid;">
          <button class="btn btn-outline" onclick="window.appEngine.trainEmployee('${emp.id}')" ${this.energyPoints <= 0 || (emp.status !== 'Working' && emp.status !== 'On PIP') ? 'disabled' : ''}>Train</button>
          <button class="btn btn-outline" onclick="window.appEngine.disciplineEmployee('${emp.id}')" ${this.energyPoints <= 0 || (emp.status !== 'Working' && emp.status !== 'On PIP') ? 'disabled' : ''}>Discipline</button>
          <button class="btn btn-success" onclick="window.appEngine.promoteEmployee('${emp.id}')" ${this.energyPoints <= 0 || emp.status !== 'Working' ? 'disabled' : ''}>Promote</button>
          <button class="btn btn-outline" style="border-color: var(--secondary); color: var(--secondary);" onclick="window.appEngine.placeOnPIP('${emp.id}')" ${this.energyPoints <= 0 || emp.status !== 'Working' ? 'disabled' : ''}>Place PIP</button>
          <button class="btn btn-danger btn-block" style="grid-column: span 2;" onclick="window.appEngine.fireEmployee('${emp.id}')">Fire Employee</button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  renderProjectsTab() {
    const container = document.getElementById("projects-board-container");
    if (!container) return;
    
    container.innerHTML = "";
    
    if (!this.activeProject) {
      container.innerHTML = `<p>No active projects.</p>`;
      return;
    }
    
    const card = document.createElement("div");
    card.className = "project-card glass-panel";
    
    // Count active assigned workers
    let numActiveWorkers = 0;
    this.activeProject.workers.forEach(wId => {
      const e = this.employees.find(emp => emp.id === wId);
      if (e && (e.status === "Working" || e.status === "On PIP")) numActiveWorkers++;
    });

    let brooksWarningHTML = "";
    if (numActiveWorkers > 2) {
      const penaltyPct = Math.round((numActiveWorkers - 2) * 15);
      brooksWarningHTML = `
        <div style="background: rgba(239, 68, 68, 0.08); border-left: 3px solid var(--danger); padding: 12px; border-radius: 8px; font-size: 11px; margin-top: 14px; color: var(--text-main);">
          ⚠️ <strong>Brooks' Law Overhead:</strong> Assigning ${numActiveWorkers} engineers causes integration friction. <strong>-${penaltyPct}% output penalty</strong> applied company-wide.
        </div>
      `;
    } else {
      brooksWarningHTML = `
        <div style="background: rgba(16, 185, 129, 0.05); border-left: 3px solid var(--success); padding: 12px; border-radius: 8px; font-size: 11px; margin-top: 14px; color: var(--text-muted);">
          ℹ️ Optimal staffing level is 1-2 engineers. Adding more results in communication overhead.
        </div>
      `;
    }
    
    card.innerHTML = `
      <div class="project-header">
        <span class="project-badge active">Active Project</span>
        <span class="text-danger" style="font-size: 12px; font-weight:600;">⏰ ${this.activeProject.daysRemaining} days left</span>
      </div>
      <h2>${this.activeProject.name}</h2>
      <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 6px;">Payout on Delivery: <strong class="text-success">$${this.activeProject.payout.toLocaleString()}</strong></p>
      <p style="font-size: 12px; color: var(--text-muted);">Scope Complexity: <strong>${this.activeProject.difficulty} SP</strong></p>
      
      <div class="emp-stats-list" style="margin-top: 8px;">
        <div class="emp-stat-row">
          <span class="emp-stat-label">Progress</span>
          <span class="emp-stat-value">${this.activeProject.progress}%</span>
        </div>
        <div class="progress-meter">
          <div class="progress-fill primary" style="width: ${this.activeProject.progress}%"></div>
        </div>
      </div>

      ${brooksWarningHTML}
      
      <div class="project-workers-row" style="margin-top: 16px;">
        <h4 style="font-size: 13px; margin-bottom: 8px;">Assign/Remove Staff:</h4>
        <div class="worker-select-grid">
          ${this.employees.map(emp => {
            const isAssigned = this.activeProject.workers.includes(emp.id);
            let statusBadge = "";
            if (emp.status === "On Burnout Leave") statusBadge = " (On Leave)";
            else if (emp.status === "Suspended") statusBadge = " (Suspended)";
            
            return `
              <div class="worker-chip ${isAssigned ? 'selected' : ''}" onclick="window.appEngine.toggleWorkerOnProject('${emp.id}')">
                ${emp.avatar} ${emp.name}${statusBadge}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
    container.appendChild(card);
  }


  renderRecruitTab() {
    const container = document.getElementById("recruiting-board-container");
    if (!container) return;
    
    container.innerHTML = "";
    
    if (this.recruits.length === 0) {
      container.innerHTML = `<p style="padding: 24px; color: var(--text-muted); text-align: center;">No candidates currently seeking employment. Check back tomorrow.</p>`;
      return;
    }
    
    this.recruits.forEach(cand => {
      const row = document.createElement("div");
      row.className = "candidate-row";
      row.style.borderBottom = "1px solid var(--border-light)";
      row.innerHTML = `
        <div class="candidate-profile">
          <div class="candidate-avatar">${cand.avatar}</div>
          <div class="candidate-info">
            <h3>${cand.name}</h3>
            <p>${cand.role}</p>
          </div>
        </div>
        
        <div class="candidate-stats">
          <div class="candidate-stat">
            <p>Competence</p>
            <span>${cand.competence}%</span>
          </div>
          <div class="candidate-stat">
            <p>Discipline</p>
            <span>${100 - cand.discipline}% issues</span>
          </div>
          <div class="candidate-stat">
            <p>Salary Requirements</p>
            <span class="text-success">$${cand.salary.toLocaleString()}/wk</span>
          </div>
        </div>
        
        <button class="btn btn-primary" onclick="window.appEngine.hireEmployee('${cand.id}')">
          Sign Contract
        </button>
      `;
      container.appendChild(row);
    });
  }

  // --- AI Settings Configuration Save ---

  saveSettings() {
    const key = document.getElementById("settings-key").value.trim();
    const provider = document.getElementById("settings-provider").value;
    const enabled = document.getElementById("settings-use-ai").checked;
    
    this.meetingEngine.setAPIConfig(provider, key, enabled);
    alert("AI configuration successfully saved to browser local storage!");
    this.renderAll();
  }

  toggleActualAI() {
    const enabled = document.getElementById("settings-use-ai").checked;
    const keyInput = document.getElementById("settings-key");
    if (enabled && !keyInput.value) {
      keyInput.focus();
    }
  }

  updateProvider() {
    const provider = document.getElementById("settings-provider").value;
    const keyInput = document.getElementById("settings-key");
    if (provider === "gemini") {
      keyInput.placeholder = "Enter Google Gemini API Key...";
    } else {
      keyInput.placeholder = "Enter OpenAI API Key...";
    }
  }

  // Global render
  renderAll() {
    // Current date label
    const weekNum = Math.ceil((this.currentDay + 1) / 5);
    const dayLabel = this.days[this.currentDay % 5];
    document.getElementById("calendar-day").innerText = `${dayLabel} (${this.weeks[weekNum - 1] || 'Overtime'})`;
    
    this.renderStatusBar();
    this.renderDeskTab();
    this.renderTeamTab();
    this.renderProjectsTab();
    this.renderRecruitTab();
  }
}

// Instantiate
window.onload = () => {
  const app = new AppEngine();
  window.appEngine = app;
  app.init();
};
