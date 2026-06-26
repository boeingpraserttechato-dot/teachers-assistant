{
  const pickerModule = {
    cycleList: [],
    drawHistory: [],
    isAnimating: false,

    init() {
      this.handleClassReset();
      this.bindEvents();
    },

    bindEvents() {
      const pickerBtn = document.getElementById('picker-animate-btn');
      if (pickerBtn) {
        pickerBtn.addEventListener('click', () => {
          this.animateCardDraw();
        });
      }

      const drawBtn = document.getElementById('picker-draw-btn');
      if (drawBtn) {
        drawBtn.addEventListener('click', () => {
          this.animateCardDraw();
        });
      }

      const resetCycleBtn = document.getElementById('picker-reset-cycle-btn');
      if (resetCycleBtn) {
        resetCycleBtn.addEventListener('click', () => {
          this.handleClassReset();
          alert("Picker cycle reset. All students are back in the pool!");
        });
      }

      const methodSelect = document.getElementById('group-creation-method');
      if (methodSelect) {
        methodSelect.addEventListener('change', (e) => {
          const label = document.getElementById('group-number-label');
          const input = document.getElementById('group-number-input');
          if (label && input) {
            if (e.target.value === 'group-count') {
              label.innerText = "Number of Groups";
              input.value = "4";
            } else {
              label.innerText = "Students per Group";
              input.value = "3";
            }
          }
        });
      }

      const genGroupsBtn = document.getElementById('btn-generate-groups');
      if (genGroupsBtn) {
        genGroupsBtn.addEventListener('click', () => {
          this.generateGroups();
        });
      }

      const printGroupsBtn = document.getElementById('btn-print-groups');
      if (printGroupsBtn) {
        printGroupsBtn.addEventListener('click', () => {
          window.print();
        });
      }
    },

    handleClassReset() {
      const activeClass = app.getActiveClass();
      if (activeClass) {
        this.cycleList = activeClass.roster.map(s => s.id);
      } else {
        this.cycleList = [];
      }
      this.drawHistory = [];
      this.renderHistoryList();
      
      const cardInner = document.getElementById('student-card-inner');
      if (cardInner) {
        cardInner.closest('.picker-selection-card').classList.remove('flipped');
      }
    },

    drawRandomStudent(silent = false) {
      const activeClass = app.getActiveClass();
      if (!activeClass || activeClass.roster.length === 0) return null;

      let pool = [...activeClass.roster];

      const excludeAbsentCheck = document.getElementById('picker-exclude-absent');
      const excludeAbsent = excludeAbsentCheck ? excludeAbsentCheck.checked : false;
      if (excludeAbsent) {
        const todayStr = new Date().toISOString().split('T')[0];
        const classAttendance = app.state.attendance[app.state.activeClassId] || {};
        const todayRecord = classAttendance[todayStr] || {};
        
        pool = pool.filter(s => todayRecord[s.id] !== 'absent');
      }

      if (pool.length === 0) return null;

      const noRepeatCheck = document.getElementById('picker-no-repeat');
      const noRepeat = noRepeatCheck ? noRepeatCheck.checked : false;
      if (noRepeat) {
        let cyclePool = pool.filter(s => this.cycleList.includes(s.id));
        
        if (cyclePool.length === 0) {
          this.cycleList = pool.map(s => s.id);
          cyclePool = pool;
          if (!silent) {
            showQuickToast("Cycle Completed! Starting new roster cycle.");
          }
        }
        
        pool = cyclePool;
      }

      const randomIndex = Math.floor(Math.random() * pool.length);
      const chosen = pool[randomIndex];

      if (noRepeat) {
        this.cycleList = this.cycleList.filter(id => id !== chosen.id);
      }

      return chosen;
    },

    animateCardDraw() {
      if (this.isAnimating) return;
      
      const chosen = this.drawRandomStudent(false);
      if (!chosen) {
        alert("No students available to pick. Please check roster and attendance lists!");
        return;
      }

      this.isAnimating = true;

      const card = document.getElementById('student-card-container');
      const cardInner = document.getElementById('student-card-inner');
      const nameDisplay = document.getElementById('picked-name-display');
      const genderDisplay = document.getElementById('picked-gender-display');

      if (!card || !cardInner || !nameDisplay || !genderDisplay) {
        this.isAnimating = false;
        return;
      }

      card.classList.remove('flipped');
      playSynthTick(440, 0.05);

      let ticks = 0;
      const maxTicks = 12;
      const activeClass = app.getActiveClass();
      
      const cycleInterval = setInterval(() => {
        ticks++;
        const randStudent = activeClass.roster[Math.floor(Math.random() * activeClass.roster.length)];
        
        const qMark = card.querySelector('.card-question-mark');
        if (qMark) {
          qMark.innerText = randStudent.name;
          qMark.style.fontSize = "36px";
        }

        playSynthTick(500 + ticks * 40, 0.03);

        if (ticks >= maxTicks) {
          clearInterval(cycleInterval);
          
          nameDisplay.innerText = chosen.name;
          let pronounText = 'They/Them';
          if (chosen.gender === 'boy') pronounText = 'He/Him';
          else if (chosen.gender === 'girl') pronounText = 'She/Her';
          genderDisplay.innerText = pronounText;

          if (qMark) {
            qMark.innerText = "?";
            qMark.style.fontSize = "";
          }

          setTimeout(() => {
            card.classList.add('flipped');
            playSynthBell();
            
            const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            this.drawHistory.unshift({ name: chosen.name, time: timeStr });
            this.renderHistoryList();

            this.isAnimating = false;
          }, 150);
        }
      }, 120);
    },

    renderHistoryList() {
      const list = document.getElementById('picker-history-list');
      if (!list) return;
      
      list.innerHTML = '';
      
      if (this.drawHistory.length === 0) {
        list.innerHTML = `<li class="text-center text-muted">No draws yet today.</li>`;
        return;
      }

      this.drawHistory.slice(0, 5).forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
          <span><strong>${escapeHTML(item.name)}</strong></span>
          <span class="time">${item.time}</span>
        `;
        list.appendChild(li);
      });
    },

    generateGroups() {
      const activeClass = app.getActiveClass();
      if (!activeClass || activeClass.roster.length === 0) {
        alert("Roster is empty. Add students before creating groups.");
        return;
      }

      let pool = [...activeClass.roster];

      const avoidAbsentCheck = document.getElementById('group-avoid-absent');
      const avoidAbsent = avoidAbsentCheck ? avoidAbsentCheck.checked : false;
      if (avoidAbsent) {
        const todayStr = new Date().toISOString().split('T')[0];
        const classAttendance = app.state.attendance[app.state.activeClassId] || {};
        const todayRecord = classAttendance[todayStr] || {};
        pool = pool.filter(s => todayRecord[s.id] !== 'absent');
      }

      if (pool.length === 0) {
        alert("No active students to group. Check attendance rules.");
        return;
      }

      const methodSelect = document.getElementById('group-creation-method');
      const method = methodSelect ? methodSelect.value : 'group-count';
      
      const inputValEl = document.getElementById('group-number-input');
      const inputVal = inputValEl ? parseInt(inputValEl.value, 10) : 4;
      
      let groupCount = 4;
      if (method === 'group-count') {
        groupCount = inputVal;
      } else {
        groupCount = Math.max(1, Math.ceil(pool.length / inputVal));
      }

      pool.sort(() => Math.random() - 0.5);

      const groups = Array.from({ length: groupCount }, (_, i) => ({
        name: `Group ${i + 1}`,
        members: []
      }));

      const balanceGendersCheck = document.getElementById('group-balance-genders');
      const balanceGenders = balanceGendersCheck ? balanceGendersCheck.checked : false;
      
      if (balanceGenders) {
        const boys = pool.filter(s => s.gender === 'boy');
        const girls = pool.filter(s => s.gender === 'girl');
        const others = pool.filter(s => s.gender !== 'boy' && s.gender !== 'girl');

        let gIndex = 0;
        boys.forEach(boy => {
          groups[gIndex].members.push(boy);
          gIndex = (gIndex + 1) % groupCount;
        });

        girls.forEach(girl => {
          groups[gIndex].members.push(girl);
          gIndex = (gIndex + 1) % groupCount;
        });

        others.forEach(other => {
          groups[gIndex].members.push(other);
          gIndex = (gIndex + 1) % groupCount;
        });
      } else {
        pool.forEach((student, index) => {
          const gIndex = index % groupCount;
          groups[gIndex].members.push(student);
        });
      }

      this.renderGroups(groups);
    },

    renderGroups(groups) {
      const grid = document.getElementById('generated-groups-grid');
      const empty = document.getElementById('groups-empty-state');
      
      if (!grid || !empty) return;
      
      grid.innerHTML = '';
      empty.style.display = 'none';

      groups.forEach(group => {
        const card = document.createElement('div');
        card.className = 'group-card';
        
        let listItems = '';
        group.members.forEach(m => {
          let pronounTag = 'them';
          if (m.gender === 'boy') pronounTag = 'he';
          else if (m.gender === 'girl') pronounTag = 'she';

          listItems += `
            <li>
              <span>${escapeHTML(m.name)}</span>
              <span class="pronoun">${pronounTag}</span>
            </li>
          `;
        });

        card.innerHTML = `
          <div class="group-card-header">${escapeHTML(group.name)} (${group.members.length})</div>
          <div class="group-card-body">
            <ul class="group-student-list">
              ${listItems || '<li class="text-muted">Empty Group</li>'}
            </ul>
          </div>
        `;

        grid.appendChild(card);
      });

      const stamp = document.getElementById('group-board-timestamp');
      if (stamp) {
        stamp.innerText = `Created: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
      }
    }
  };

  let audioCtx = null;

  function initAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function playSynthTick(freq, duration) {
    try {
      initAudioContext();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio context blocked.", e);
    }
  }

  function playSynthBell() {
    try {
      initAudioContext();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const frequencies = [523.25, 659.25, 783.99, 1046.50];
      
      frequencies.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        
        const vol = 0.1 / (idx + 1);
        gainNode.gain.setValueAtTime(vol, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(now + 1.2);
      });
    } catch (e) {
      console.warn("Audio Context error", e);
    }
  }

  function showQuickToast(message) {
    const toast = document.createElement('div');
    toast.innerText = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.right = '30px';
    toast.style.backgroundColor = 'var(--black)';
    toast.style.color = 'var(--white)';
    toast.style.padding = '12px 20px';
    toast.style.borderRadius = '8px';
    toast.style.fontSize = '13px';
    toast.style.fontWeight = 'bold';
    toast.style.zIndex = '9999';
    toast.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    toast.style.borderLeft = '4px solid var(--primary)';
    
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.5s';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 500);
    }, 2500);
  }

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

  window.pickerModule = pickerModule;
  window.playSynthBell = playSynthBell;
}
