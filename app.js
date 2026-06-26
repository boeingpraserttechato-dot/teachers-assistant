/* ==========================================================================
   EDU KITS - STATE ENGINE & SPA ORCHESTRATOR (app.js)
   ========================================================================== */

// Bulletproof Storage Helper guarding against file:// protocol SecurityErrors
const storageHelper = {
  _memoryStore: {},
  
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("localStorage access blocked. Using in-memory storage fallback.", e);
      return this._memoryStore[key] || null;
    }
  },
  
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("localStorage access blocked. Storing in-memory.", e);
      this._memoryStore[key] = value;
    }
  }
};

// Global App Instance
const app = {
  // Application State
  state: {
    classes: [],
    activeClassId: '',
    attendance: {}, // { classId: { dateString: { studentId: 'present'|'absent'|'tardy' } } }
    teacherName: 'Educator',
    lang: 'en' // Language setting: 'en' or 'th'
  },

  // Mock initial class for Grade 1-6 teachers
  defaultRoster: [
    { id: 'st-1', name: 'Liam Smith', gender: 'boy', notes: 'Reading Group A, Helper', points: 0 },
    { id: 'st-2', name: 'Emma Watson', gender: 'girl', notes: 'Math Excel group', points: 0 },
    { id: 'st-3', name: 'Noah Albright', gender: 'boy', notes: 'Reading Group A, Speech', points: 0 },
    { id: 'st-4', name: 'Olivia Chen', gender: 'girl', notes: 'Art Enthusiast', points: 0 },
    { id: 'st-5', name: 'Ava Martinez', gender: 'girl', notes: 'Reading Group B', points: 0 },
    { id: 'st-6', name: 'Lucas Johnson', gender: 'boy', notes: 'Group Leader', points: 0 },
    { id: 'st-7', name: 'Mason Davis', gender: 'boy', notes: 'Reading Group B', points: 0 },
    { id: 'st-8', name: 'Sophia Rodriguez', gender: 'girl', notes: 'Math Excel group', points: 0 },
    { id: 'st-9', name: 'Ethan Taylor', gender: 'boy', notes: 'Reading Group C', points: 0 },
    { id: 'st-10', name: 'Isabella Wilson', gender: 'girl', notes: 'Reading Group C', points: 0 },
    { id: 'st-11', name: 'Mia Anderson', gender: 'girl', notes: 'Helper', points: 0 },
    { id: 'st-12', name: 'Oliver Thomas', gender: 'boy', notes: 'Enjoys Science', points: 0 }
  ],

  // Initialize the App
  init() {
    this.loadState();
    if (!this.state.theme) {
      this.state.theme = 'light';
    }
    this.setupEventListeners();
    this.updateGreeting();
    this.updateHeaderStats();
    this.applyLanguage();
    this.applyTheme();
    
    // Initialize individual modules
    if (window.rosterModule) window.rosterModule.init();
    if (window.worksheetModule) window.worksheetModule.init();
    if (window.pickerModule) window.pickerModule.init();
    if (window.classroomModule) window.classroomModule.init();
    if (window.plannerModule) window.plannerModule.init();

    // Show initial dashboard states
    this.updateDashboardWidgets();
  },

  // Load state from localStorage or set defaults
  loadState() {
    const saved = storageHelper.getItem('edukit_state');
    if (saved) {
      try {
        this.state = JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved state, loading defaults", e);
        this.loadDefaults();
      }
    } else {
      this.loadDefaults();
    }
  },

  loadDefaults() {
    this.state = {
      classes: [
        {
          id: 'class-1',
          name: 'Grade 3 - Alpha (Default)',
          roster: [...this.defaultRoster]
        },
        {
          id: 'class-2',
          name: 'Grade 1 - Tigers',
          roster: [
            { id: 'st-b1', name: 'Billy Rogers', gender: 'boy', notes: 'Need focus aids', points: 0 },
            { id: 'st-g1', name: 'Grace Hopper', gender: 'girl', notes: 'STEM focus', points: 0 }
          ]
        }
      ],
      activeClassId: 'class-1',
      attendance: {},
      teacherName: 'Educator',
      lang: 'en',
      theme: 'light'
    };
    this.saveState();
  },

  // Save current state to localStorage
  saveState() {
    storageHelper.setItem('edukit_state', JSON.stringify(this.state));
  },

  // Bind Event Listeners
  setupEventListeners() {
    // Navigation Tabs
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        this.switchTab(tabId);
      });
    });

    // Sub Tabs inside views
    document.querySelectorAll('.sub-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.switchSubtab(btn);
      });
    });

    // Global Class Selector in sidebar
    const classSelect = document.getElementById('global-class-select');
    if (classSelect) {
      this.populateClassDropdown(classSelect);
      classSelect.addEventListener('change', (e) => {
        this.state.activeClassId = e.target.value;
        this.saveState();
        this.handleClassChange();
      });
    }

    // Language Toggle
    const langToggle = document.getElementById('btn-language-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        this.state.lang = this.state.lang === 'th' ? 'en' : 'th';
        this.saveState();
        this.applyLanguage();
      });
    }

    // Theme Toggle
    const themeToggle = document.getElementById('btn-theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
        this.saveState();
        this.applyTheme();
      });
    }

    // Edit Teacher Profile
    const profileBtn = document.getElementById('edit-teacher-profile');
    if (profileBtn) {
      profileBtn.addEventListener('click', () => {
        const name = prompt("Enter your display name / ใส่ชื่อแสดงผลของคุณครู:", this.state.teacherName);
        if (name !== null && name.trim() !== "") {
          this.state.teacherName = name.trim();
          this.saveState();
          this.applyLanguage();
        }
      });
    }

    // Dashboard quick triggers
    const startTimerBtn = document.getElementById('dash-timer-start-btn');
    if (startTimerBtn) {
      startTimerBtn.addEventListener('click', () => {
        this.switchTab('classroom');
        if (window.classroomModule) {
          window.classroomModule.setTimer(600); // 10 mins
          window.classroomModule.startTimer();
        }
      });
    }

    const resetTimerBtn = document.getElementById('dash-timer-reset-btn');
    if (resetTimerBtn) {
      resetTimerBtn.addEventListener('click', () => {
        if (window.classroomModule) {
          window.classroomModule.resetTimer();
          this.updateDashboardWidgets();
        }
      });
    }

    const genWorksheetBtn = document.getElementById('dash-gen-worksheet-btn');
    if (genWorksheetBtn) {
      genWorksheetBtn.addEventListener('click', () => {
        const gradeSelect = document.getElementById('dash-math-grade-select');
        const grade = gradeSelect ? gradeSelect.value : "3";
        this.switchTab('worksheet');
        if (window.worksheetModule) {
          const wsGrade = document.getElementById('ws-math-grade');
          const wsSub = document.getElementById('ws-subject-select');
          if (wsGrade) wsGrade.value = grade;
          if (wsSub) wsSub.value = 'math';
          window.worksheetModule.handleSubjectChange();
          window.worksheetModule.generateWorksheet();
        }
      });
    }

    const pickerBtn = document.getElementById('quick-picker-btn');
    if (pickerBtn) {
      pickerBtn.addEventListener('click', () => {
        if (window.pickerModule) {
          const student = window.pickerModule.drawRandomStudent(true); // silent draw
          const display = document.getElementById('quick-picker-display');
          if (display) {
            if (student) {
              display.innerText = student.name;
              display.classList.add('rolled');
            } else {
              display.innerText = "No students available!";
            }
          }
        }
      });
    }
  },

  // Populate drop-down list of classes
  populateClassDropdown(dropdown) {
    dropdown.innerHTML = '';
    this.state.classes.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      if (c.id === this.state.activeClassId) {
        opt.selected = true;
      }
      dropdown.appendChild(opt);
    });
  },

  // Handle updates when Class selection changes
  handleClassChange() {
    this.updateHeaderStats();
    this.updateDashboardWidgets();
    
    // Refresh modules
    if (window.rosterModule) window.rosterModule.renderAll();
    if (window.pickerModule) window.pickerModule.handleClassReset();
    if (window.plannerModule) window.plannerModule.updateClassDisplay();
  },

  // Tab switcher logic
  switchTab(tabId) {
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });

    document.querySelectorAll('.tab-view').forEach(view => {
      view.classList.toggle('active', view.id === `view-${tabId}`);
    });

    if (tabId === 'dashboard') {
      this.updateDashboardWidgets();
    }
  },

  // Sub tab navigation switcher logic
  switchSubtab(btn) {
    const parentView = btn.closest('.tab-view');
    const subtabId = btn.getAttribute('data-subtab');
    
    parentView.querySelectorAll('.sub-tab-btn').forEach(b => {
      b.classList.toggle('active', b === btn);
    });

    parentView.querySelectorAll('.subtab-content').forEach(view => {
      view.classList.toggle('active', view.id === `subview-${subtabId}`);
    });
  },

  // Retrieve active class details
  getActiveClass() {
    return this.state.classes.find(c => c.id === this.state.activeClassId) || this.state.classes[0];
  },

  // Update dynamic greeting on top
  updateGreeting() {
    const hr = new Date().getHours();
    const lang = this.state.lang || 'en';
    
    let greet = "Hello";
    if (lang === 'th') {
      if (hr < 12) greet = "สวัสดีตอนเช้า";
      else if (hr < 18) greet = "สวัสดีตอนบ่าย";
      else greet = "สวัสดีตอนเย็น";
    } else {
      if (hr < 12) greet = "Good morning";
      else if (hr < 18) greet = "Good afternoon";
      else greet = "Good evening";
    }

    const greetingEl = document.getElementById('dynamic-greeting');
    if (greetingEl) {
      greetingEl.innerText = lang === 'th' ? `${greet}, คุณครู!` : `${greet}, ${this.state.teacherName}!`;
    }

    const dateEl = document.getElementById('current-date-display');
    if (dateEl) {
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      dateEl.innerText = new Date().toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-US', options);
    }
  },

  // Set header metrics
  updateHeaderStats() {
    const activeClass = this.getActiveClass();
    const count = activeClass ? activeClass.roster.length : 0;
    const headerEl = document.getElementById('header-student-count');
    const lang = this.state.lang || 'en';
    if (headerEl) {
      headerEl.innerText = lang === 'th' ? `${count} นักเรียนในระบบ` : `${count} Students Active`;
    }
  },

  // Sync and show live info on dashboard widgets
  updateDashboardWidgets() {
    const activeClass = this.getActiveClass();
    if (!activeClass) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const classAttendance = this.state.attendance[this.state.activeClassId] || {};
    const todayRecord = classAttendance[todayStr] || {};
    
    let present = 0;
    let absent = 0;
    let tardy = 0;
    let leave = 0;
    
    activeClass.roster.forEach(s => {
      const record = todayRecord[s.id];
      const status = record ? (typeof record === 'string' ? record : record.status) : 'present';
      if (status === 'absent') absent++;
      else if (status === 'tardy') tardy++;
      else if (status === 'leave') leave++;
      else present++;
    });

    const totalCalculated = activeClass.roster.length - leave;
    const presentPct = totalCalculated > 0 ? Math.round(((present + tardy) / totalCalculated) * 100) : 100;
    
    const pctEl = document.getElementById('dash-present-pct');
    const absentEl = document.getElementById('dash-absent-count');
    const tardyEl = document.getElementById('dash-tardy-count');
    
    if (pctEl) pctEl.innerText = `${presentPct}%`;
    if (absentEl) absentEl.innerText = absent;
    if (tardyEl) tardyEl.innerText = tardy;

    const timerEl = document.getElementById('dash-timer-readout');
    if (timerEl && window.classroomModule) {
      timerEl.innerText = window.classroomModule.getFormattedTime();
    }
  },

  // Apply localization mapping to UI elements dynamically
  applyLanguage() {
    const lang = this.state.lang || 'en';
    
    // Toggle language button label
    const toggle = document.getElementById('btn-language-toggle');
    if (toggle) {
      toggle.innerText = lang === 'th' ? '🇬🇧 English' : '🇹🇭 ภาษาไทย';
    }

    const profileBtn = document.getElementById('edit-teacher-profile');
    if (profileBtn) {
      const span = profileBtn.querySelector('span');
      if (span) {
        span.innerText = lang === 'th' ? `ข้อมูลครู ${this.state.teacherName}` : `Hi, ${this.state.teacherName}`;
      }
    }

    this.updateGreeting();
    this.updateHeaderStats();

    // Map of CSS selectors to translated text blocks
    const translations = {
      en: {
        ".sidebar-nav button[data-tab='dashboard']": "Dashboard",
        ".sidebar-nav button[data-tab='roster']": "Roster & Attendance",
        ".sidebar-nav button[data-tab='worksheet']": "Worksheet Generator",
        ".sidebar-nav button[data-tab='picker']": "Picker & Group Maker",
        ".sidebar-nav button[data-tab='classroom']": "Classroom Tools",
        ".sidebar-nav button[data-tab='planner']": "Lesson Activities",
        ".class-selector-wrapper label": "Active Class",
        ".sidebar-header .tagline": "Teacher's Companion",
        
        // Dashboard
        ".card-summary .card-tag": "TODAY'S STATUS",
        ".card-summary h3": "Attendance Summary",
        ".card-summary .stat-box:nth-child(1) .stat-label": "Present",
        ".card-summary .stat-box:nth-child(2) .stat-label": "Absent",
        ".card-summary .stat-box:nth-child(3) .stat-label": "Tardy",
        ".card-summary button": "Record Attendance",
        ".card-tools .card-tag": "QUICK CLASSROOM CTRL",
        ".card-tools h3": "Timer & Noise Light",
        "#dash-timer-start-btn": "Start 10m",
        "#dash-timer-reset-btn": "Reset",
        ".card-tools .noise-status-mini span:first-child": "Classroom Mic Monitor:",
        ".card-tools .btn-full": "Launch Screen Mode",
        "div.card:nth-of-type(3) .card-tag": "WORKSHEET MAKER",
        "div.card:nth-of-type(3) h3": "Instant Math Sheets",
        "div.card:nth-of-type(3) .card-desc": "Generate print-ready addition, subtraction, multiplication, and vocabulary practice worksheets in seconds.",
        "div.card:nth-of-type(3) label": "Difficulty",
        "div.card:nth-of-type(3) button": "Generate Worksheet",
        "div.card:nth-of-type(4) .card-tag": "RANDOM SELECTOR",
        "div.card:nth-of-type(4) h3": "Pick a Helper",
        "div.card:nth-of-type(4) .card-desc": "Need a classroom helper or volunteer? Draw a student random selection card instantly.",
        "div.card:nth-of-type(4) button": "Roll Random Student",
        
        // Roster tab
        ".sub-tab-btn[data-subtab='roster-list']": "Manage Students",
        ".sub-tab-btn[data-subtab='attendance-sheet']": "Record Attendance",
        "#add-student-form h3": "Add New Student",
        "#add-student-form label[for='student-name-input']": "Full Name",
        "#add-student-form label[for='student-gender-select']": "Pronoun/Gender",
        "#add-student-form label[for='student-notes-input']": "Description / Notes",
        "#add-student-form option[value='boy']": "Boy (he/him)",
        "#add-student-form option[value='girl']": "Girl (she/her)",
        "#add-student-form option[value='other']": "Other (they/them)",
        "#add-student-form button": "Add to Roster",
        ".tool-sidebar .card:nth-child(2) h3": "Import Class Roster",
        ".tool-sidebar .card:nth-child(2) .card-desc": "Paste list of student names (one name per line) to instantly generate your class list.",
        "#btn-import-roster": "Batch Import Names",
        ".panel-header-action h3": "Roster Listing",
        "#btn-clear-roster": "Delete All Students",
        "#roster-table th:nth-child(1)": "Student Name",
        "#roster-table th:nth-child(2)": "Pronoun",
        "#roster-table th:nth-child(3)": "Points",
        "#roster-table th:nth-child(4)": "Description",
        "#roster-table th:nth-child(5)": "Action",
        
        // Attendance sheet subtab
        "label[for='attendance-date']": "Attendance Date:",
        "#btn-toggle-attendance-view": "📅 Switch to History Grid",
        "#btn-mark-all-present": "Mark All Present",
        "#btn-reset-attendance": "Reset Sheet",
        "#btn-copy-attendance": "📋 Copy Summary",
        "#btn-export-attendance-csv": "📥 Export CSV",
        "#lbl-live-pct": "Present Rate",
        "#lbl-live-pres": "Present",
        "#lbl-live-tard": "Tardy",
        "#lbl-live-leav": "Excused Leave",
        "#lbl-live-abse": "Absent",
        "#attendance-search-input": "Search students by name...",
        "#attendance-filter-select option[value='all']": "Show All Students",
        "#attendance-filter-select option[value='present']": "Present",
        "#attendance-filter-select option[value='tardy']": "Tardy",
        "#attendance-filter-select option[value='leave']": "Excused Leave",
        "#attendance-filter-select option[value='absent']": "Absent",
        "#attendance-filter-select option[value='unrecorded']": "Unrecorded",
        
        // Worksheets tab
        "#view-worksheet .tool-sidebar h3": "Worksheet Settings",
        "label[for='ws-subject-select']": "Subject Category",
        "#ws-subject-select option[value='math']": "Mathematics Practice",
        "#ws-subject-select option[value='vocab']": "English Vocabulary",
        "#ws-subject-select option[value='thai']": "Thai Language (ภาษาไทย)",
        "#ws-subject-select option[value='science']": "Science Concepts (วิทยาศาสตร์)",
        "#ws-subject-select option[value='social']": "Social Studies (สังคมศึกษา)",
        "#ws-subject-select option[value='handwriting']": "Handwriting Practice (คัดลายมือ)",
        "label[for='ws-math-type']": "Operation Type",
        "#ws-math-type option[value='add']": "Addition (+)",
        "#ws-math-type option[value='sub']": "Subtraction (-)",
        "#ws-math-type option[value='mul']": "Multiplication (×)",
        "#ws-math-type option[value='div']": "Division (÷)",
        "#ws-math-type option[value='mixed']": "Mixed Operations",
        "#ws-math-type option[value='compare']": "Greater/Less Than Comparison",
        "#ws-math-type option[value='time']": "Telling Time (Read Clocks)",
        "#ws-math-type option[value='wordproblem']": "Word Problems",
        "label[for='ws-math-grade']": "Grade Target Difficulty",
        "label[for='ws-vocab-theme']": "Word List Topic",
        "label[for='ws-custom-words']": "Enter Words (Comma Separated)",
        "label[for='ws-vocab-translation']": "Translation Mode",
        "#ws-vocab-translation option[value='en-en']": "English to English Definitions",
        "#ws-vocab-translation option[value='en-th']": "English to Thai Translation",
        "label[for='ws-vocab-layout']": "Activity Format",
        "#ws-vocab-layout option[value='match']": "Definition Matching",
        "#ws-vocab-layout option[value='wordsearch']": "Word Search Puzzle",
        "#ws-vocab-layout option[value='sentences']": "Sentence Writing Prompts",
        "#lbl-general-topic": "Topic Subcategory",
        "label[for='ws-general-layout']": "Activity Format",
        "#ws-general-layout option[value='match']": "Definition Matching",
        "#ws-general-layout option[value='wordsearch']": "Word Search Puzzle",
        "#ws-general-layout option[value='sentences']": "Sentence Writing Prompts",
        "label[for='ws-handwriting-type']": "Writing Template",
        "#ws-handwriting-type option[value='english-az']": "English Alphabet (A-Z Tracing)",
        "#ws-handwriting-type option[value='thai-koho']": "Thai Consonants (ก-ฮ Tracing)",
        "#ws-handwriting-type option[value='custom-trace']": "Custom Tracing Words",
        "label[for='ws-custom-trace']": "Custom Words to Trace (Comma Separated)",
        "label[for='ws-question-count']": "Number of Questions / Words",
        "label[for='ws-title-input']": "Worksheet Title",
        "label[for='ws-instructions-input']": "Instructions / Subtitle",
        "label[for='ws-columns']": "Columns Layout",
        "#ws-columns option[value='1']": "1 Column",
        "#ws-columns option[value='2']": "2 Columns",
        "#ws-columns option[value='3']": "3 Columns",
        "label[for='ws-font-size']": "Font Size",
        "#ws-font-size option[value='normal']": "Normal",
        "#ws-font-size option[value='large']": "Large",
        "#ws-font-size option[value='xlarge']": "Extra Large",
        "label[for='ws-show-answers']": "Show Answer Key on Screen",
        "#btn-generate-worksheet": "Refresh Sheet",
        "#btn-print-worksheet": "Print Worksheet",
        
        // Picker tab
        ".sub-tab-btn[data-subtab='student-picker']": "Student Picker",
        ".sub-tab-btn[data-subtab='group-generator']": "Group Generator",
        "#subview-student-picker .tool-sidebar h3": "Picker Settings",
        "label[for='picker-exclude-absent']": "Exclude Absent Students",
        "label[for='picker-no-repeat']": "No Repeat (Cycle through all)",
        "#picker-draw-btn": "Draw Student Card",
        "#picker-reset-cycle-btn": "Reset Cycle List",
        "#subview-student-picker .tool-sidebar .card:nth-child(2) h3": "Picked History",
        "#subview-student-picker .picker-stage-card .card-tag": "THE DRAWING STAGE",
        "#picker-animate-btn": "Pick a Random Student",
        "#subview-group-generator .tool-sidebar h3": "Group Rules",
        "label[for='group-creation-method']": "Grouping Logic",
        "#group-creation-method option[value='group-count']": "Divide into X Groups",
        "#group-creation-method option[value='group-size']": "Divide by Group Size (X per group)",
        "label[for='group-avoid-absent']": "Avoid Absent Students",
        "label[for='group-balance-genders']": "Balance Boys/Girls Mix",
        "#btn-generate-groups": "Create Groups",
        "#btn-print-groups": "Print Group Board",
        "#group-board-print-area h3": "Student Work Groups",
        
        // Classroom tools tab
        ".timer-card .card-tag": "CLASSROOM TIMER",
        ".timer-card h3": "Work & Activity Timer",
        "#timer-toggle-btn": "Start",
        "#timer-reset-btn": "Reset",
        ".noise-traffic-card .card-tag": "CLASSROOM MANAGEMENT",
        ".noise-traffic-card h3": "Voice Meter & Expectation Light",
        "#noise-light-green .light-text": "Quiet Work",
        "#noise-light-yellow .light-text": "Whisper",
        "#noise-light-red .light-text": "Too Loud",
        "#btn-request-mic": "Activate Microphone Monitor",
        ".sound-gauge-label span:first-child": "Sound Level Monitor:",
        "label[for='noise-sensitivity-slider']": "Noise Limit Sensitivity:",
        
        // Planner tab
        "#view-planner .tool-sidebar .card:first-child h3": "Activity Bank",
        "#view-planner .tool-sidebar .card:first-child .card-desc": "Need a quick activity, warm-up, or brain break? Filter our activity database.",
        "label[for='act-grade-select']": "Grade Level",
        "label[for='act-type-select']": "Activity Type",
        "#btn-search-activities": "Find Activity",
        "#view-planner .tool-sidebar .card:last-child h3": "Lesson Outline Editor",
        "label[for='plan-subject-input']": "Subject Topic",
        "label[for='plan-objective-input']": "Objective / Goal",
        "#btn-insert-lesson-plan": "Assemble Lesson Layout",
        "#activity-results-panel h3": "Found Activity Suggestions",
        "#lesson-plan-print-area h2": "Lesson Activity Plan",
        "#btn-print-lesson-plan": "Print Lesson Agenda"
      },
      th: {
        ".sidebar-nav button[data-tab='dashboard']": "แผงควบคุม",
        ".sidebar-nav button[data-tab='roster']": "รายชื่อและเช็คชื่อ",
        ".sidebar-nav button[data-tab='worksheet']": "สร้างใบงาน",
        ".sidebar-nav button[data-tab='picker']": "สุ่มชื่อและจัดกลุ่ม",
        ".sidebar-nav button[data-tab='classroom']": "เครื่องมือห้องเรียน",
        ".sidebar-nav button[data-tab='planner']": "กิจกรรมโครงร่างแผน",
        ".class-selector-wrapper label": "ชั้นเรียนปัจจุบัน",
        ".sidebar-header .tagline": "เพื่อนคู่คิดของคุณครู",
        
        // Dashboard
        ".card-summary .card-tag": "รายงานสรุปวันนี้",
        ".card-summary h3": "สรุปการเข้าเรียน",
        ".card-summary .stat-box:nth-child(1) .stat-label": "มาเรียน",
        ".card-summary .stat-box:nth-child(2) .stat-label": "ขาดเรียน",
        ".card-summary .stat-box:nth-child(3) .stat-label": "มาสาย",
        ".card-summary button": "เช็คชื่อนักเรียน",
        ".card-tools .card-tag": "ควบคุมเครื่องมือด่วน",
        ".card-tools h3": "ตัวจับเวลาและวัดเสียงห้องเรียน",
        "#dash-timer-start-btn": "เริ่ม 10 นาที",
        "#dash-timer-reset-btn": "ตั้งค่าใหม่",
        ".card-tools .noise-status-mini span:first-child": "ตัววัดเสียงไมค์:",
        ".card-tools .btn-full": "เปิดหน้าจอจับเวลาห้องเรียน",
        "div.card:nth-of-type(3) .card-tag": "สร้างใบงานคำถาม",
        "div.card:nth-of-type(3) h3": "สร้างใบงานคณิตศาสตร์ด่วน",
        "div.card:nth-of-type(3) .card-desc": "สร้างโจทย์คณิตศาสตร์บวกลบคูณหาร หรือใบงานคำศัพท์ภาษาอังกฤษสำหรับการพิมพ์ทำกระดาษคำถามทันที",
        "div.card:nth-of-type(3) label": "ระดับชั้นเรียน",
        "div.card:nth-of-type(3) button": "สร้างใบงานคำถาม",
        "div.card:nth-of-type(4) .card-tag": "สุ่มดึงการ์ดนักเรียน",
        "div.card:nth-of-type(4) h3": "สุ่มนักเรียนช่วยงาน",
        "div.card:nth-of-type(4) .card-desc": "สุ่มนักเรียนเป็นหัวหน้าห้อง ช่วยถือหนังสือ หรือตอบคำถามได้อย่างโปร่งใสสนุกสนาน",
        "div.card:nth-of-type(4) button": "สุ่มดึงชื่อนักเรียน",
        
        // Roster tab
        ".sub-tab-btn[data-subtab='roster-list']": "จัดการรายชื่อนักเรียน",
        ".sub-tab-btn[data-subtab='attendance-sheet']": "เช็คชื่อนักเรียนวันนี้",
        "#add-student-form h3": "เพิ่มนักเรียนใหม่",
        "#add-student-form label[for='student-name-input']": "ชื่อ-นามสกุล",
        "#add-student-form label[for='student-gender-select']": "คำสรรพนาม/เพศ",
        "#add-student-form label[for='student-notes-input']": "คำอธิบายรายละเอียด / บันทึกตัวเด็ก",
        "#add-student-form option[value='boy']": "เด็กชาย (he/him)",
        "#add-student-form option[value='girl']": "เด็กหญิง (she/her)",
        "#add-student-form option[value='other']": "อื่นๆ (they/them)",
        "#add-student-form button": "เพิ่มนักเรียนเข้าห้องเรียน",
        ".tool-sidebar .card:nth-child(2) h3": "นำเข้ารายชื่อแบบกลุ่ม",
        ".tool-sidebar .card:nth-child(2) .card-desc": "วางรายชื่อเด็ก (บรรทัดละหนึ่งชื่อ) เพื่อดึงเข้าระบบห้องเรียนทั้งหมดทันที",
        "#btn-import-roster": "นำเข้ารายชื่อทั้งหมด",
        ".panel-header-action h3": "รายชื่อนักเรียนทั้งหมด",
        "#btn-clear-roster": "ลบนักเรียนทั้งหมด",
        "#roster-table th:nth-child(1)": "ชื่อนักเรียน",
        "#roster-table th:nth-child(2)": "สรรพนาม",
        "#roster-table th:nth-child(3)": "คะแนนสะสม",
        "#roster-table th:nth-child(4)": "คำอธิบายรายละเอียด",
        "#roster-table th:nth-child(5)": "การจัดการ",
        
        // Attendance sheet subtab
        "label[for='attendance-date']": "วันที่เช็คเข้าเรียน:",
        "#btn-toggle-attendance-view": "📅 ตารางสรุปเข้าเรียน",
        "#btn-mark-all-present": "เช็คมาเรียนทุกคน",
        "#btn-reset-attendance": "ล้างสถานะทั้งหมด",
        "#btn-copy-attendance": "📋 คัดลอกสรุปเช็คชื่อ",
        "#btn-export-attendance-csv": "📥 ดาวน์โหลด CSV",
        "#lbl-live-pct": "อัตรามาเรียน",
        "#lbl-live-pres": "มาเรียน",
        "#lbl-live-tard": "สาย",
        "#lbl-live-leav": "ลา",
        "#lbl-live-abse": "ขาดเรียน",
        "#attendance-search-input": "ค้นหาชื่อนักเรียน...",
        "#attendance-filter-select option[value='all']": "แสดงนักเรียนทุกคน",
        "#attendance-filter-select option[value='present']": "มาเรียน",
        "#attendance-filter-select option[value='tardy']": "มาสาย",
        "#attendance-filter-select option[value='leave']": "ลา",
        "#attendance-filter-select option[value='absent']": "ขาดเรียน",
        "#attendance-filter-select option[value='unrecorded']": "ยังไม่ได้เช็คชื่อ",
        
        // Worksheets tab
        "#view-worksheet .tool-sidebar h3": "ตั้งค่าการพิมพ์ทำใบงาน",
        "label[for='ws-subject-select']": "กลุ่มสาระการเรียนรู้",
        "#ws-subject-select option[value='math']": "วิชาคณิตศาสตร์",
        "#ws-subject-select option[value='vocab']": "วิชาคำศัพท์ภาษาอังกฤษ",
        "#ws-subject-select option[value='thai']": "วิชาภาษาไทย (ภาษาไทย)",
        "#ws-subject-select option[value='science']": "วิชาวิทยาศาสตร์ (วิทยาศาสตร์)",
        "#ws-subject-select option[value='social']": "วิชาสังคมศึกษา (สังคมศึกษา)",
        "#ws-subject-select option[value='handwriting']": "วิชาคัดลายมือ (คัดลายมือ)",
        "label[for='ws-math-type']": "ประเภทหัวข้อคำถาม",
        "#ws-math-type option[value='add']": "การบวก (+)",
        "#ws-math-type option[value='sub']": "การลบ (-)",
        "#ws-math-type option[value='mul']": "การคูณ (×)",
        "#ws-math-type option[value='div']": "การหาร (÷)",
        "#ws-math-type option[value='mixed']": "คละการคำนวณระคน",
        "#ws-math-type option[value='compare']": "เปรียบเทียบมากกว่า/น้อยกว่า",
        "#ws-math-type option[value='time']": "อ่านเข็มนาฬิกาบอกเวลา",
        "#ws-math-type option[value='wordproblem']": "โจทย์ปัญหาคณิตศาสตร์",
        "label[for='ws-math-grade']": "ระดับความยากของคำถาม",
        "label[for='ws-vocab-theme']": "หัวข้อชุดคำศัพท์หลัก",
        "label[for='ws-custom-words']": "ใส่คำศัพท์ของคุณเอง (คั่นด้วยเครื่องหมายจุลภาค ,)",
        "label[for='ws-vocab-translation']": "รูปแบบการแปลคำศัพท์",
        "#ws-vocab-translation option[value='en-en']": "อังกฤษ-อังกฤษ (คำแปลสากล)",
        "#ws-vocab-translation option[value='en-th']": "อังกฤษ-ไทย (แปลเป็นคำศัพท์ไทย)",
        "label[for='ws-vocab-layout']": "รูปแบบโจทย์กิจกรรม",
        "#ws-vocab-layout option[value='match']": "จับคู่คำนิยาม/คำศัพท์",
        "#ws-vocab-layout option[value='wordsearch']": "เกมสุ่มหาคำศัพท์ (Word Search)",
        "#ws-vocab-layout option[value='sentences']": "ฝึกแต่งประโยคจากคำศัพท์",
        "#lbl-general-topic": "หัวข้อย่อยกิจกรรม",
        "label[for='ws-general-layout']": "รูปแบบโจทย์กิจกรรม",
        "#ws-general-layout option[value='match']": "จับคู่คำนิยาม/คำศัพท์",
        "#ws-general-layout option[value='wordsearch']": "เกมสุ่มหาคำศัพท์ (Word Search)",
        "#ws-general-layout option[value='sentences']": "ฝึกแต่งประโยคจากคำศัพท์",
        "label[for='ws-handwriting-type']": "แม่แบบคัดลายมือ",
        "#ws-handwriting-type option[value='english-az']": "คัดอักษรภาษาอังกฤษ A-Z (ตัวเขียนเส้นประ)",
        "#ws-handwriting-type option[value='thai-koho']": "คัดอักษรไทย ก-ฮ (ตัวเขียนเส้นประ)",
        "#ws-handwriting-type option[value='custom-trace']": "คัดคำภาษาไทย/อังกฤษที่พิมพ์เอง",
        "label[for='ws-custom-trace']": "คำที่ต้องการคัด (คั่นด้วยจุลภาค ,)",
        "label[for='ws-question-count']": "จำนวนข้อคำถาม / คำศัพท์",
        "label[for='ws-title-input']": "หัวข้อหลักใบงาน",
        "label[for='ws-instructions-input']": "คำชี้แจง / หัวเรื่องรอง",
        "label[for='ws-columns']": "รูปแบบการแบ่งคอลัมน์",
        "#ws-columns option[value='1']": "1 คอลัมน์เดี่ยว",
        "#ws-columns option[value='2']": "2 คอลัมน์คู่",
        "#ws-columns option[value='3']": "3 คอลัมน์สามช่อง",
        "label[for='ws-font-size']": "ขนาดตัวอักษรพิมพ์",
        "#ws-font-size option[value='normal']": "ปกติ",
        "#ws-font-size option[value='large']": "ขนาดใหญ่ (ป.1-ป.2)",
        "#ws-font-size option[value='xlarge']": "ขนาดใหญ่พิเศษ",
        "label[for='ws-show-answers']": "แสดงใบเฉลยกระดาษท้ายเรื่อง",
        "#btn-generate-worksheet": "อัปเดตสรุปใบงาน",
        "#btn-print-worksheet": "พิมพ์ข้อสอบทำกระดาษ / PDF",
        
        // Picker tab
        ".sub-tab-btn[data-subtab='student-picker']": "สุ่มชื่อนักเรียน",
        ".sub-tab-btn[data-subtab='group-generator']": "แบ่งกลุ่มนักเรียน",
        "#subview-student-picker .tool-sidebar h3": "เกณฑ์ตั้งค่าการสุ่ม",
        "label[for='picker-exclude-absent']": "ไม่สุ่มนักเรียนเช็คขาดเรียนวันนี้",
        "label[for='picker-no-repeat']": "สุ่มวนจนครบทั้งห้องไม่ซ้ำคน",
        "#picker-draw-btn": "จับฉลากการ์ด",
        "#picker-reset-cycle-btn": "ล้างประวัติการสุ่มไม่ซ้ำ",
        "#subview-student-picker .tool-sidebar .card:nth-child(2) h3": "ประวัติการสุ่มล่าสุด",
        "#subview-student-picker .picker-stage-card .card-tag": "ขั้นตอนดึงแผ่นการ์ดสุ่มรายชื่อ",
        "#picker-animate-btn": "กดปุ่มเพื่อเริ่มสุ่ม",
        "#subview-group-generator .tool-sidebar h3": "ตั้งเกณฑ์จัดแบ่งกลุ่ม",
        "label[for='group-creation-method']": "รูปแบบจัดทีมกลุ่มทำงาน",
        "#group-creation-method option[value='group-count']": "แบ่งออกเป็น X กลุ่ม",
        "#group-creation-method option[value='group-size']": "แบ่งกลุ่มละ X คน",
        "label[for='group-avoid-absent']": "ไม่นำคนขาดเรียนเข้ากลุ่ม",
        "label[for='group-balance-genders']": "เกลี่ยชาย-หญิงเฉลี่ยเท่ากัน",
        "#btn-generate-groups": "จัดแบ่งทีมกลุ่ม",
        "#btn-print-groups": "พิมพ์บอร์ดแบ่งกลุ่มทำงาน",
        "#group-board-print-area h3": "บอร์ดสรุปรายชื่อแบ่งกลุ่มนักเรียน",
        
        // Classroom tools tab
        ".timer-card .card-tag": "เครื่องจับเวลากลางห้อง",
        ".timer-card h3": "จับเวลากลางชั่วโมงกิจกรรม",
        "#timer-toggle-btn": "เริ่มเวลา",
        "#timer-reset-btn": "ตั้งเวลากลับคืน",
        ".noise-traffic-card .card-tag": "ควบคุมเสียงและกฎความสงบ",
        ".noise-traffic-card h3": "สัญญาณไฟกฎเสียงระดับห้องเรียน",
        "#noise-light-green .light-text": "ทำงานเงียบๆ",
        "#noise-light-yellow .light-text": "คุยกระซิบเบาๆ",
        "#noise-light-red .light-text": "เสียงดังเกินไปแล้ว!",
        "#btn-request-mic": "เปิดใช้ไมโครโฟนห้องเรียนสด",
        ".sound-gauge-label span:first-child": "ระดับความดังบรรยากาศขณะนี้:",
        "label[for='noise-sensitivity-slider']": "ความอ่อนไหวของเครื่องรับเสียง:",
        
        // Planner tab
        "#view-planner .tool-sidebar .card:first-child h3": "คลังเกมนันทนาการสลับเรียน",
        "#view-planner .tool-sidebar .card:first-child .card-desc": "ค้นหาเกมสั้นฝึกคิด เกมคณิตศาสตร์ หรือนันทนาการตื่นตัวเพื่อปลุกความพร้อมเด็กลงแผนโครงงานสอน",
        "label[for='act-grade-select']": "ระดับชั้นช่วงอายุ",
        "label[for='act-type-select']": "ประเภทกิจกรรมสั้น",
        "#btn-search-activities": "ค้นหากิจกรรม",
        "#view-planner .tool-sidebar .card:last-child h3": "จัดทำโครงร่างบทเรียนการสอน",
        "label[for='plan-subject-input']": "หัวข้อชื่อหน่วยเรียน",
        "label[for='plan-objective-input']": "ตัวชี้วัดหรือเป้าหมายสอน",
        "#btn-insert-lesson-plan": "ประกอบแผนกิจกรรมร่าง",
        "#activity-results-panel h3": "เกมนันทนาการแนะนำที่เลือกได้",
        "#lesson-plan-print-area h2": "แผนโครงร่างกิจกรรมประกอบการเรียน",
        "#btn-print-lesson-plan": "พิมพ์แผนกิจกรรมโครงงานสอน"
      }
    };

    const dict = translations[lang];
    Object.keys(dict).forEach(selector => {
      const el = document.querySelector(selector);
      if (el) {
        if (el.tagName === 'INPUT' && el.type === 'button') {
          el.value = dict[selector];
        } else if (el.tagName === 'INPUT' && el.placeholder !== undefined) {
          el.placeholder = dict[selector];
        } else {
          el.innerText = dict[selector];
        }
      }
    });

    // Translate class selectors drop-down options dynamically
    const mockClassOption = document.querySelector("#global-class-select option[value='class-1']");
    if (mockClassOption) {
      mockClassOption.text = lang === 'th' ? 'ห้องประถมศึกษาปีที่ 3 ก (เริ่มต้น)' : 'Grade 3 - Alpha (Default)';
    }

    // Refresh Roster lists and worksheets in current lang
    if (window.rosterModule) window.rosterModule.renderAll();
    if (window.worksheetModule) {
      window.worksheetModule.handleSubjectChange();
      window.worksheetModule.renderWorksheetPrintView();
    }
    if (window.plannerModule) window.plannerModule.updateClassDisplay();
    this.applyTheme();
  },

  applyTheme() {
    const theme = this.state.theme || 'light';
    const body = document.body;
    const btn = document.getElementById('btn-theme-toggle');
    const lang = this.state.lang || 'en';

    if (theme === 'dark') {
      body.classList.add('dark-theme');
      if (btn) {
        btn.innerText = lang === 'th' ? '☀️ โหมดสว่าง' : '☀️ Light Mode';
      }
    } else {
      body.classList.remove('dark-theme');
      if (btn) {
        btn.innerText = lang === 'th' ? '🌙 โหมดมืด' : '🌙 Dark Mode';
      }
    }
  }
};

// Start the app when HTML load finishes
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
