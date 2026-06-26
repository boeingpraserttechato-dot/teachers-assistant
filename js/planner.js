{
  const plannerModule = {
    activitiesDb: [
      {
        id: 'act-1',
        title: 'Around the World Math',
        grade: '3-4',
        gradesRaw: ['3', '4', '5', '6'],
        type: 'math',
        desc: 'Two students stand side-by-side. The teacher flashes a math fact. The student who answers first moving clockwise to the next desk. The goal is to see how far one student can travel.'
      },
      {
        id: 'act-2',
        title: 'Multiplication Buzz',
        grade: '3-4',
        gradesRaw: ['3', '4', '5', '6'],
        type: 'math',
        desc: 'Students stand in a circle and count from 1. If a number is a multiple of 3 (or contains 3), the student must say "Buzz!" instead of the number. Try 4 for "Fizz" or 5 for "Woof".'
      },
      {
        id: 'act-3',
        title: 'Double Digit Duel',
        grade: '5-6',
        gradesRaw: ['4', '5', '6'],
        type: 'math',
        desc: 'Two students face the whiteboard. Teacher writes a math problem (e.g. 15 x 6). First student to write the correct answer and circle it wins the round.'
      },
      {
        id: 'act-4',
        title: 'Roll-a-Number Math',
        grade: '1-2',
        gradesRaw: ['1', '2'],
        type: 'math',
        desc: 'Roll two dice. Grade 1: add the numbers. Grade 2: multiply the numbers. Draw circles or tallies to prove your mathematical answers.'
      },
      {
        id: 'act-5',
        title: 'Spelling Board Relay',
        grade: '1-2',
        gradesRaw: ['1', '2', '3', '4'],
        type: 'ela',
        desc: 'Divide class into two lines. Teacher reads a spelling word. The first student runs up, writes the first letter, passes the marker, and each teammate adds the next letter in turn.'
      },
      {
        id: 'act-6',
        title: 'Story Chain Spark',
        grade: '3-4',
        gradesRaw: ['3', '4', '5', '6'],
        type: 'ela',
        desc: 'Teacher starts a story with one sentence (e.g. "The spaceship door opened..."). Go around the room and have each student contribute exactly one sentence to expand the narrative.'
      },
      {
        id: 'act-7',
        title: 'Vocabulary Charades',
        grade: '5-6',
        gradesRaw: ['4', '5', '6'],
        type: 'ela',
        desc: 'Students pick a vocabulary card and act out the definition without speaking. The first table group to guess the correct word wins a point.'
      },
      {
        id: 'act-8',
        title: 'Stand Up, Sit Down',
        grade: '1-2',
        gradesRaw: ['1', '2', '3'],
        type: 'break',
        desc: 'Teacher calls out categories (e.g., "Stand up if you have a sister", "Sit down if you like broccoli"). Keeps students active and builds community connections.'
      },
      {
        id: 'act-9',
        title: 'Mindful Ocean Breathing',
        grade: 'all',
        gradesRaw: ['1', '2', '3', '4', '5', '6'],
        type: 'break',
        desc: 'Close eyes. Inhale for 4 seconds simulating a wave coming in. Hold for 2. Exhale for 4 simulating the wave washing out. Repeat 5 times to calm energy.'
      },
      {
        id: 'act-10',
        title: 'Simon Says: Teacher edition',
        grade: '1-2',
        gradesRaw: ['1', '2', '3', '4'],
        type: 'break',
        desc: 'Classic attention game. Useful for transitions: "Simon says touch your ears. Simon says sit down quietly ready for lesson."'
      },
      {
        id: 'act-11',
        title: 'Index Card Skyscrapers',
        grade: '3-4',
        gradesRaw: ['3', '4', '5', '6'],
        type: 'science',
        desc: 'Give students 20 index cards. The challenge is to build the tallest free-standing tower in 10 minutes without using tape or glue. Teaches load balancing.'
      },
      {
        id: 'act-12',
        title: 'Sink or Float predictions',
        grade: '1-2',
        gradesRaw: ['1', '2'],
        type: 'science',
        desc: 'Fill a plastic tub with water. Gather common classroom objects (crayon, block, paperclip). Students write predictions before testing whether they float.'
      }
    ],

    init() {
      this.bindEvents();
      this.updateClassDisplay();
      this.searchActivities();
    },

    bindEvents() {
      const searchBtn = document.getElementById('btn-search-activities');
      if (searchBtn) {
        searchBtn.addEventListener('click', () => {
          this.searchActivities();
        });
      }

      const assembleBtn = document.getElementById('btn-insert-lesson-plan');
      if (assembleBtn) {
        assembleBtn.addEventListener('click', () => {
          this.assembleLessonOutline();
        });
      }

      const printBtn = document.getElementById('btn-print-lesson-plan');
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          window.print();
        });
      }
    },

    updateClassDisplay() {
      const activeClass = app.getActiveClass();
      const classLabel = document.getElementById('lp-class-display');
      const teacherLabel = document.getElementById('lp-teacher-display');

      if (activeClass && classLabel) {
        classLabel.innerText = activeClass.name;
      }
      if (teacherLabel) {
        teacherLabel.innerText = app.state.teacherName;
      }
    },

    searchActivities() {
      const gradeSelect = document.getElementById('act-grade-select');
      const typeSelect = document.getElementById('act-type-select');
      const deck = document.getElementById('activities-cards-deck');
      
      if (!gradeSelect || !typeSelect || !deck) return;

      const gradeFilter = gradeSelect.value;
      const typeFilter = typeSelect.value;
      
      deck.innerHTML = '';

      const filtered = this.activitiesDb.filter(act => {
        let matchesGrade = false;
        if (gradeFilter === 'all') {
          matchesGrade = true;
        } else if (gradeFilter === '1-2') {
          matchesGrade = act.gradesRaw.includes('1') || act.gradesRaw.includes('2');
        } else if (gradeFilter === '3-4') {
          matchesGrade = act.gradesRaw.includes('3') || act.gradesRaw.includes('4');
        } else if (gradeFilter === '5-6') {
          matchesGrade = act.gradesRaw.includes('5') || act.gradesRaw.includes('6');
        }

        const matchesType = typeFilter === 'all' || act.type === typeFilter;

        return matchesGrade && matchesType;
      });

      if (filtered.length === 0) {
        deck.innerHTML = `<p class="text-center text-muted">No activities found matching criteria.</p>`;
        return;
      }

      filtered.forEach(act => {
        const card = document.createElement('div');
        card.className = 'activity-suggestion-card';
        
        let typeLabel = act.type.toUpperCase();
        let gradeLabel = `Grades ${act.grade}`;
        if (act.grade === 'all') gradeLabel = 'All Grades';

        card.innerHTML = `
          <div class="activity-card-header">
            <span class="act-title">${escapeHTML(act.title)}</span>
            <div class="act-badges">
              <span class="act-badge grade">${gradeLabel}</span>
              <span class="act-badge type">${typeLabel}</span>
            </div>
          </div>
          <p class="act-desc">${escapeHTML(act.desc)}</p>
          
          <div class="act-insert-controls">
            <button class="act-insert-btn" data-id="${act.id}" data-section="warmup">⚡ Use as Warm-Up</button> |
            <button class="act-insert-btn" data-id="${act.id}" data-section="instruction">⚡ Use as Activity</button> |
            <button class="act-insert-btn" data-id="${act.id}" data-section="break">⚡ Use as Brain Break</button>
          </div>
        `;

        card.querySelectorAll('.act-insert-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const section = e.target.getAttribute('data-section');
            this.insertActivityIntoPlan(id, section);
          });
        });

        deck.appendChild(card);
      });
    },

    insertActivityIntoPlan(activityId, section) {
      const act = this.activitiesDb.find(a => a.id === activityId);
      if (!act) return;

      let targetId = '';
      let prefixText = '';
      
      if (section === 'warmup') {
        targetId = 'lp-warmup-content';
        prefixText = `<strong>Morning Warm-up Fact:</strong> `;
      } else if (section === 'instruction') {
        targetId = 'lp-instruction-content';
        prefixText = `<strong>Main Activity Class challenge:</strong> `;
      } else {
        targetId = 'lp-break-content';
        prefixText = `<strong>Brain Break Energizer:</strong> `;
      }

      const block = document.getElementById(targetId);
      if (block) {
        block.innerHTML = `${prefixText}<strong>${escapeHTML(act.title)}</strong> - ${escapeHTML(act.desc)}`;
        
        block.style.transition = 'background-color 0.4s';
        block.style.backgroundColor = 'var(--primary-light)';
        setTimeout(() => {
          block.style.backgroundColor = '#fafafa';
        }, 800);
      }
    },

    assembleLessonOutline() {
      const subjectInput = document.getElementById('plan-subject-input');
      const objectiveInput = document.getElementById('plan-objective-input');

      if (!subjectInput || !objectiveInput) return;

      const subject = subjectInput.value.trim() || 'Custom Subject Outline';
      const objective = objectiveInput.value.trim() || 'Describe goals here...';
      
      const subTitle = document.getElementById('lp-subject-title');
      const objBody = document.getElementById('lp-objective-body');

      if (subTitle) subTitle.innerText = subject;
      if (objBody) objBody.innerText = objective;
      
      this.updateClassDisplay();
    }
  };

  function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  window.plannerModule = plannerModule;
}
