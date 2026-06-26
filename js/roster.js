{
  const rosterModule = {
    selectedDate: '',
    currentViewMode: 'cards',
    searchQuery: '',
    statusFilter: 'all',

    init() {
      this.selectedDate = new Date().toISOString().split('T')[0];
      const dateInput = document.getElementById('attendance-date');
      if (dateInput) dateInput.value = this.selectedDate;

      this.currentViewMode = 'cards';
      this.searchQuery = '';
      this.statusFilter = 'all';

      const searchInput = document.getElementById('attendance-search-input');
      if (searchInput) searchInput.value = '';
      const filterSelect = document.getElementById('attendance-filter-select');
      if (filterSelect) filterSelect.value = 'all';

      this.bindEvents();
      this.renderAll();
    },

    bindEvents() {
      const addForm = document.getElementById('add-student-form');
      if (addForm) {
        addForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.handleAddStudent();
        });
      }

      const importBtn = document.getElementById('btn-import-roster');
      if (importBtn) {
        importBtn.addEventListener('click', () => {
          this.handleBatchImport();
        });
      }

      const clearBtn = document.getElementById('btn-clear-roster');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (confirm("Are you sure you want to clear the entire roster for this class?")) {
            this.clearActiveRoster();
          }
        });
      }

      const dateInput = document.getElementById('attendance-date');
      if (dateInput) {
        dateInput.addEventListener('change', (e) => {
          this.selectedDate = e.target.value;
          this.renderAttendanceSheet();
        });
      }

      const allPresentBtn = document.getElementById('btn-mark-all-present');
      if (allPresentBtn) {
        allPresentBtn.addEventListener('click', () => {
          this.markAllPresent();
        });
      }

      const resetBtn = document.getElementById('btn-reset-attendance');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (confirm(app.state.lang === 'th' ? "คุณแน่ใจหรือไม่ว่าต้องการล้างสถานะการเช็คชื่อของวันนี้?" : "Are you sure you want to reset today's attendance sheet?")) {
            this.resetTodayAttendance();
          }
        });
      }

      const copyBtn = document.getElementById('btn-copy-attendance');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          this.copyAttendanceSummary();
        });
      }

      const exportCsvBtn = document.getElementById('btn-export-attendance-csv');
      if (exportCsvBtn) {
        exportCsvBtn.addEventListener('click', () => {
          this.exportAttendanceCSV();
        });
      }

      const toggleViewBtn = document.getElementById('btn-toggle-attendance-view');
      if (toggleViewBtn) {
        toggleViewBtn.addEventListener('click', () => {
          this.toggleAttendanceView();
        });
      }

      const searchInput = document.getElementById('attendance-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.searchQuery = e.target.value;
          this.renderAttendanceSheet();
        });
      }

      const filterSelect = document.getElementById('attendance-filter-select');
      if (filterSelect) {
        filterSelect.addEventListener('change', (e) => {
          this.statusFilter = e.target.value;
          this.renderAttendanceSheet();
        });
      }
    },

    renderAll() {
      this.renderRosterTable();
      this.renderAttendanceSheet();
    },

    renderRosterTable() {
      const activeClass = app.getActiveClass();
      const tableBody = document.getElementById('roster-table-body');
      const emptyState = document.getElementById('roster-empty-state');
      const rosterTable = document.getElementById('roster-table');

      if (!tableBody || !emptyState || !rosterTable) return;

      if (!activeClass || activeClass.roster.length === 0) {
        tableBody.innerHTML = '';
        emptyState.style.display = 'block';
        rosterTable.style.display = 'none';
        return;
      }

      emptyState.style.display = 'none';
      rosterTable.style.display = 'table';
      tableBody.innerHTML = '';

      activeClass.roster.forEach(student => {
        const tr = document.createElement('tr');
        
        let genderLabel = 'They/Them';
        if (student.gender === 'boy') genderLabel = 'He/Him';
        else if (student.gender === 'girl') genderLabel = 'She/Her';

        tr.innerHTML = `
          <td><strong contenteditable="true" class="edit-student-name" data-id="${student.id}">${escapeHTML(student.name)}</strong></td>
          <td><span class="pronoun-tag">${genderLabel}</span></td>
          <td class="text-center">
            <div class="point-btn-container">
              <button class="btn btn-outline btn-point btn-minus" data-id="${student.id}">-</button>
              <span class="student-points-value"><strong>${student.points || 0}</strong></span>
              <button class="btn btn-orange btn-point btn-plus" data-id="${student.id}">+</button>
            </div>
          </td>
          <td><span contenteditable="true" class="edit-student-notes text-muted" data-id="${student.id}" style="display:block; min-height:20px; width:100%; cursor:text;">${escapeHTML(student.notes || '')}</span></td>
          <td>
            <button class="btn btn-outline btn-sm delete-student-btn" data-id="${student.id}">
              Delete
            </button>
          </td>
        `;

        tr.querySelector('.delete-student-btn').addEventListener('click', (e) => {
          const id = e.target.getAttribute('data-id');
          this.deleteStudent(id);
        });

        tr.querySelector('.btn-plus').addEventListener('click', (e) => {
          const id = e.target.getAttribute('data-id');
          this.adjustPoints(id, 1);
        });

        tr.querySelector('.btn-minus').addEventListener('click', (e) => {
          const id = e.target.getAttribute('data-id');
          this.adjustPoints(id, -1);
        });

        const nameEl = tr.querySelector('.edit-student-name');
        if (nameEl) {
          nameEl.addEventListener('blur', (e) => {
            const id = e.target.getAttribute('data-id');
            const newName = e.target.innerText.trim();
            if (newName) {
              const studentToUpdate = activeClass.roster.find(s => s.id === id);
              if (studentToUpdate) {
                studentToUpdate.name = newName;
                app.saveState();
                app.updateHeaderStats();
              }
            } else {
              e.target.innerText = student.name;
            }
          });
          // Prevent enter key from adding newlines to name
          nameEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              nameEl.blur();
            }
          });
        }

        const notesEl = tr.querySelector('.edit-student-notes');
        if (notesEl) {
          notesEl.addEventListener('blur', (e) => {
            const id = e.target.getAttribute('data-id');
            const newNotes = e.target.innerText.trim();
            const studentToUpdate = activeClass.roster.find(s => s.id === id);
            if (studentToUpdate) {
              studentToUpdate.notes = newNotes;
              app.saveState();
            }
          });
          notesEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              notesEl.blur();
            }
          });
        }

        tableBody.appendChild(tr);
      });
    },

    adjustPoints(studentId, amount) {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const student = activeClass.roster.find(s => s.id === studentId);
      if (student) {
        student.points = (student.points || 0) + amount;
        app.saveState();
        this.renderRosterTable();
        
        // Quietly update current attendance view points labels
        const ptLabel = document.getElementById(`card-pts-${studentId}`);
        if (ptLabel) {
          const lang = app.state.lang || 'en';
          ptLabel.innerText = lang === 'th' ? `${student.points} คะแนน` : `${student.points} pts`;
        }

        if (window.pickerModule) {
          window.pickerModule.cycleList = activeClass.roster.map(s => s.id);
        }
      }
    },

    handleAddStudent() {
      const nameInput = document.getElementById('student-name-input');
      const genderSelect = document.getElementById('student-gender-select');
      const notesInput = document.getElementById('student-notes-input');

      if (!nameInput || !genderSelect || !notesInput) return;

      const name = nameInput.value.trim();
      const gender = genderSelect.value;
      const notes = notesInput.value.trim();

      if (!name) return;

      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const newStudent = {
        id: 'st-' + Date.now() + Math.random().toString(36).substr(2, 4),
        name: name,
        gender: gender,
        notes: notes,
        points: 0
      };

      activeClass.roster.push(newStudent);
      app.saveState();
      app.updateHeaderStats();

      nameInput.value = '';
      notesInput.value = '';
      this.renderAll();
    },

    handleBatchImport() {
      const importArea = document.getElementById('csv-import-area');
      if (!importArea) return;

      const text = importArea.value.trim();
      if (!text) {
        alert("Please paste student names first.");
        return;
      }

      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const names = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
      names.forEach(name => {
        activeClass.roster.push({
          id: 'st-' + Date.now() + Math.random().toString(36).substr(2, 4),
          name: name,
          gender: 'other',
          notes: 'Imported List',
          points: 0
        });
      });

      app.saveState();
      app.updateHeaderStats();
      
      importArea.value = '';
      this.renderAll();
      alert(`Successfully imported ${names.length} students!`);
    },

    deleteStudent(studentId) {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      activeClass.roster = activeClass.roster.filter(s => s.id !== studentId);
      app.saveState();
      app.updateHeaderStats();
      this.renderAll();
    },

    clearActiveRoster() {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      activeClass.roster = [];
      app.saveState();
      app.updateHeaderStats();
      this.renderAll();
    },

    // --- UPGRADED ATTENDANCE SHEET CORE ---
    renderAttendanceSheet() {
      const activeClass = app.getActiveClass();
      const gridContainer = document.getElementById('attendance-cards-grid');
      const emptyState = document.getElementById('attendance-empty-state');
      const toggleBtn = document.getElementById('btn-toggle-attendance-view');
      const toolbarPanel = document.getElementById('attendance-toolbar-panel');
      const historyPanel = document.getElementById('attendance-history-panel');

      if (!gridContainer || !emptyState) return;

      if (!activeClass || activeClass.roster.length === 0) {
        gridContainer.innerHTML = '';
        emptyState.style.display = 'block';
        if (toggleBtn) toggleBtn.style.display = 'none';
        if (toolbarPanel) toolbarPanel.style.display = 'none';
        if (historyPanel) historyPanel.style.display = 'none';
        return;
      }

      if (toggleBtn) toggleBtn.style.display = 'inline-flex';

      // If we are in history mode, render history instead
      if (this.currentViewMode === 'history') {
        if (toolbarPanel) toolbarPanel.style.display = 'none';
        if (historyPanel) historyPanel.style.display = 'block';
        gridContainer.style.display = 'none';
        emptyState.style.display = 'none';
        this.renderHistoryGrid();
        return;
      }

      // Card view mode
      if (toolbarPanel) toolbarPanel.style.display = 'block';
      if (historyPanel) historyPanel.style.display = 'none';
      gridContainer.style.display = 'grid';
      emptyState.style.display = 'none';
      gridContainer.innerHTML = '';

      const classId = app.state.activeClassId;
      const dateStr = this.selectedDate;
      const lang = app.state.lang || 'en';

      // Load attendance logs
      if (!app.state.attendance[classId]) {
        app.state.attendance[classId] = {};
      }
      if (!app.state.attendance[classId][dateStr]) {
        app.state.attendance[classId][dateStr] = {};
      }
      const dailyRecord = app.state.attendance[classId][dateStr];

      // Prepare search query and filter status
      const query = this.searchQuery ? this.searchQuery.toLowerCase().trim() : '';
      const filterVal = this.statusFilter || 'all';

      let visibleCount = 0;

      activeClass.roster.forEach(student => {
        // Find or set default status
        if (!dailyRecord[student.id]) {
          dailyRecord[student.id] = { status: 'present', notes: '' };
        }
        const record = dailyRecord[student.id];

        // Apply Search Filter
        if (query && !student.name.toLowerCase().includes(query)) {
          return;
        }

        // Apply Status Filter
        if (filterVal !== 'all') {
          if (filterVal === 'unrecorded') {
            if (record.status !== '') return;
          } else {
            if (record.status !== filterVal) return;
          }
        }

        visibleCount++;

        // Initials Avatar
        const initials = student.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

        const card = document.createElement('div');
        const statusClass = record.status ? `${record.status}-status` : 'unrecorded-status';
        card.className = `attendance-card ${statusClass}`;
        card.id = `att-card-${student.id}`;

        const isGirl = student.gender === 'girl' ? 'girl-avatar' : '';
        const ptsLabel = lang === 'th' ? `${student.points || 0} คะแนน` : `${student.points || 0} pts`;

        card.innerHTML = `
          <div class="attendance-card-header">
            <div class="attendance-avatar ${isGirl}">${initials}</div>
            <div class="attendance-student-info">
              <div class="attendance-student-name">${escapeHTML(student.name)}</div>
              <div class="attendance-student-points" id="card-pts-${student.id}">${ptsLabel}</div>
            </div>
          </div>

          <div class="attendance-card-actions">
            <button class="status-btn ${record.status === 'present' ? 'active-p' : ''}" data-status="present" data-id="${student.id}">
              ${lang === 'th' ? 'มา' : 'P'}
            </button>
            <button class="status-btn ${record.status === 'tardy' ? 'active-t' : ''}" data-status="tardy" data-id="${student.id}">
              ${lang === 'th' ? 'สาย' : 'T'}
            </button>
            <button class="status-btn ${record.status === 'leave' ? 'active-l' : ''}" data-status="leave" data-id="${student.id}">
              ${lang === 'th' ? 'ลา' : 'L'}
            </button>
            <button class="status-btn ${record.status === 'absent' ? 'active-a' : ''}" data-status="absent" data-id="${student.id}">
              ${lang === 'th' ? 'ขาด' : 'A'}
            </button>
          </div>

          <div class="attendance-card-notes" style="display: ${record.status === 'present' || record.status === '' ? 'none' : 'block'};">
            <input type="text" class="form-control btn-sm att-reason-input" data-id="${student.id}" placeholder="${lang === 'th' ? 'เหตุผล/รายละเอียด...' : 'Reason...'}" value="${escapeHTML(record.notes || '')}">
          </div>
        `;

        // Bind Status click events (Auto-saves on click!)
        card.querySelectorAll('.status-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            const status = e.currentTarget.getAttribute('data-status');
            const id = e.currentTarget.getAttribute('data-id');
            this.updateStudentAttendanceStatus(id, status);
          });
        });

        // Bind reason input change handler (Auto-saves on change)
        const reasonInput = card.querySelector('.att-reason-input');
        if (reasonInput) {
          reasonInput.addEventListener('input', (e) => {
            const id = e.target.getAttribute('data-id');
            dailyRecord[id].notes = e.target.value.trim();
            app.saveState();
          });
        }

        gridContainer.appendChild(card);
      });

      if (visibleCount === 0) {
        gridContainer.innerHTML = `<div class="empty-state w-100" style="grid-column: 1/-1;"><p>${lang === 'th' ? 'ไม่พบข้อมูลนักเรียนที่ตรงตามเงื่อนไขค้นหา' : 'No students match your search/filter filters.'}</p></div>`;
      }

      this.updateAttendanceStatsBar();
    },

    updateStudentAttendanceStatus(studentId, newStatus) {
      const classId = app.state.activeClassId;
      const dateStr = this.selectedDate;
      const dailyRecord = app.state.attendance[classId][dateStr];

      if (!dailyRecord || !dailyRecord[studentId]) return;

      // Update state
      dailyRecord[studentId].status = newStatus;
      app.saveState();

      // Update Card Visuals
      const card = document.getElementById(`att-card-${studentId}`);
      if (card) {
        // 1. Reset border class
        const statusClass = newStatus ? `${newStatus}-status` : 'unrecorded-status';
        card.className = `attendance-card ${statusClass}`;

        // 2. Toggle active buttons
        card.querySelectorAll('.status-btn').forEach(btn => {
          const btnStatus = btn.getAttribute('data-status');
          btn.classList.remove('active-p', 'active-t', 'active-l', 'active-a');
          
          if (btnStatus === newStatus) {
            btn.classList.add(`active-${newStatus[0]}`);
          }
        });

        // 3. Show/hide reason input
        const notesDiv = card.querySelector('.attendance-card-notes');
        if (notesDiv) {
          notesDiv.style.display = (newStatus === 'present' || newStatus === '') ? 'none' : 'block';
        }
      }

      // Refresh Stats & Dashboard widgets
      this.updateAttendanceStatsBar();
      app.updateDashboardWidgets();
    },

    updateAttendanceStatsBar() {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const classId = app.state.activeClassId;
      const dateStr = this.selectedDate;
      const dailyRecord = (app.state.attendance[classId] && app.state.attendance[classId][dateStr]) || {};

      let present = 0;
      let absent = 0;
      let tardy = 0;
      let leave = 0;

      activeClass.roster.forEach(s => {
        const record = dailyRecord[s.id];
        const status = record ? record.status : 'present';
        if (status === 'absent') absent++;
        else if (status === 'tardy') tardy++;
        else if (status === 'leave') leave++;
        else if (status === 'present') present++;
        else present++; // default to present if blank
      });

      const total = activeClass.roster.length;
      const totalCalculated = total - leave;
      const presentPct = totalCalculated > 0 ? Math.round(((present + tardy) / totalCalculated) * 100) : 100;

      // DOM Updates
      const pctEl = document.getElementById('live-present-pct');
      const presEl = document.getElementById('live-present-count');
      const tardEl = document.getElementById('live-tardy-count');
      const leavEl = document.getElementById('live-leave-count');
      const abseEl = document.getElementById('live-absent-count');

      if (pctEl) pctEl.innerText = `${presentPct}%`;
      if (presEl) presEl.innerText = present;
      if (tardEl) tardEl.innerText = tardy;
      if (leavEl) leavEl.innerText = leave;
      if (abseEl) abseEl.innerText = absent;
    },

    markAllPresent() {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const classId = app.state.activeClassId;
      const dateStr = this.selectedDate;
      
      if (!app.state.attendance[classId]) {
        app.state.attendance[classId] = {};
      }
      if (!app.state.attendance[classId][dateStr]) {
        app.state.attendance[classId][dateStr] = {};
      }
      const dailyRecord = app.state.attendance[classId][dateStr];

      activeClass.roster.forEach(student => {
        if (!dailyRecord[student.id]) {
          dailyRecord[student.id] = { status: 'present', notes: '' };
        } else {
          dailyRecord[student.id].status = 'present';
        }
      });

      app.saveState();
      this.renderAttendanceSheet();
      app.updateDashboardWidgets();
    },

    resetTodayAttendance() {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const classId = app.state.activeClassId;
      const dateStr = this.selectedDate;

      if (!app.state.attendance[classId]) {
        app.state.attendance[classId] = {};
      }
      app.state.attendance[classId][dateStr] = {};

      activeClass.roster.forEach(student => {
        app.state.attendance[classId][dateStr][student.id] = { status: '', notes: '' };
      });

      app.saveState();
      this.renderAttendanceSheet();
      app.updateDashboardWidgets();
    },

    toggleAttendanceView() {
      const lang = app.state.lang || 'en';
      const toggleBtn = document.getElementById('btn-toggle-attendance-view');
      const cardsGrid = document.getElementById('attendance-cards-grid');
      const historyPanel = document.getElementById('attendance-history-panel');
      const toolbarPanel = document.getElementById('attendance-toolbar-panel');

      if (!toggleBtn || !cardsGrid || !historyPanel || !toolbarPanel) return;

      if (this.currentViewMode === 'cards') {
        this.currentViewMode = 'history';
        cardsGrid.style.display = 'none';
        toolbarPanel.style.display = 'none';
        historyPanel.style.display = 'block';
        toggleBtn.innerText = lang === 'th' ? "📅 สลับเป็นโหมดการ์ด" : "📅 Switch to Card View";
        this.renderHistoryGrid();
      } else {
        this.currentViewMode = 'cards';
        cardsGrid.style.display = 'grid';
        toolbarPanel.style.display = 'block';
        historyPanel.style.display = 'none';
        toggleBtn.innerText = lang === 'th' ? "📅 ตารางสรุปเข้าเรียน" : "📅 Switch to History Grid";
        this.renderAttendanceSheet();
      }
    },

    renderHistoryGrid() {
      const activeClass = app.getActiveClass();
      const thead = document.getElementById('attendance-history-thead');
      const tbody = document.getElementById('attendance-history-tbody');
      const lang = app.state.lang || 'en';

      if (!thead || !tbody || !activeClass) return;

      thead.innerHTML = '';
      tbody.innerHTML = '';

      const classId = app.state.activeClassId;
      const classAttendance = app.state.attendance[classId] || {};
      const dates = Object.keys(classAttendance).sort();

      if (dates.length === 0) {
        thead.innerHTML = `<tr><th>${lang === 'th' ? 'ชื่อนักเรียน' : 'Student Name'}</th></tr>`;
        tbody.innerHTML = `<tr><td class="text-center" colspan="1">${lang === 'th' ? 'ไม่มีประวัติการเช็คชื่อสำหรับห้องเรียนนี้' : 'No attendance history recorded for this class yet.'}</td></tr>`;
        return;
      }

      // Render Header Row
      const trHead = document.createElement('tr');
      const thStudent = document.createElement('th');
      thStudent.innerText = lang === 'th' ? 'ชื่อนักเรียน' : 'Student Name';
      trHead.appendChild(thStudent);

      dates.forEach(d => {
        const th = document.createElement('th');
        let displayDate = d;
        if (lang === 'th') {
          const parts = d.split('-');
          if (parts.length === 3) {
            const yearBE = parseInt(parts[0]) + 543;
            displayDate = `${parts[2]}/${parts[1]}/${yearBE}`;
          }
        }
        th.innerHTML = `<span class="history-date-header" data-date="${d}" title="${lang === 'th' ? 'คลิกเพื่อแก้ไขเช็คชื่อในวันนี้' : 'Click to edit attendance for this date'}">${displayDate}</span>`;
        trHead.appendChild(th);
      });

      const thP = document.createElement('th'); thP.innerText = lang === 'th' ? 'มา (P)' : 'P'; trHead.appendChild(thP);
      const thT = document.createElement('th'); thT.innerText = lang === 'th' ? 'สาย (T)' : 'T'; trHead.appendChild(thT);
      const thL = document.createElement('th'); thL.innerText = lang === 'th' ? 'ลา (L)' : 'L'; trHead.appendChild(thL);
      const thA = document.createElement('th'); thA.innerText = lang === 'th' ? 'ขาด (A)' : 'A'; trHead.appendChild(thA);
      thead.appendChild(trHead);

      // Render Student Rows
      activeClass.roster.forEach(student => {
        const tr = document.createElement('tr');
        const tdName = document.createElement('td');
        tdName.innerHTML = `<strong>${escapeHTML(student.name)}</strong>`;
        tr.appendChild(tdName);

        let pCount = 0;
        let tCount = 0;
        let lCount = 0;
        let aCount = 0;

        dates.forEach(d => {
          const td = document.createElement('td');
          const records = classAttendance[d] || {};
          const record = records[student.id];
          const status = record ? record.status : '';
          const notes = record ? record.notes : '';

          let dotClass = 'status-dot-empty';
          let dotLabel = '-';
          let statusText = lang === 'th' ? 'ยังไม่ได้บันทึก' : 'Unrecorded';

          if (status === 'present') {
            dotClass = 'status-dot-p';
            dotLabel = lang === 'th' ? 'มา' : 'P';
            statusText = lang === 'th' ? 'มาเรียน' : 'Present';
            pCount++;
          } else if (status === 'tardy') {
            dotClass = 'status-dot-t';
            dotLabel = lang === 'th' ? 'สาย' : 'T';
            statusText = lang === 'th' ? 'มาสาย' : 'Tardy';
            tCount++;
          } else if (status === 'leave') {
            dotClass = 'status-dot-l';
            dotLabel = lang === 'th' ? 'ลา' : 'L';
            statusText = lang === 'th' ? 'ลา' : 'Leave';
            lCount++;
          } else if (status === 'absent') {
            dotClass = 'status-dot-a';
            dotLabel = lang === 'th' ? 'ขาด' : 'A';
            statusText = lang === 'th' ? 'ขาดเรียน' : 'Absent';
            aCount++;
          }

          let tooltipMsg = `${student.name} | ${d}\n${statusText}`;
          if (notes) tooltipMsg += `\n(${notes})`;

          td.innerHTML = `
            <div class="att-tooltip">
              <span class="status-dot ${dotClass}">${dotLabel}</span>
              <span class="att-tooltiptext">${escapeHTML(tooltipMsg).replace(/\n/g, '<br>')}</span>
            </div>
          `;
          tr.appendChild(td);
        });

        const tdP = document.createElement('td'); tdP.innerHTML = `<span class="history-summary-tag text-success">${pCount}</span>`; tr.appendChild(tdP);
        const tdT = document.createElement('td'); tdT.innerHTML = `<span class="history-summary-tag text-warning">${tCount}</span>`; tr.appendChild(tdT);
        const tdL = document.createElement('td'); tdL.innerHTML = `<span class="history-summary-tag text-info">${lCount}</span>`; tr.appendChild(tdL);
        const tdA = document.createElement('td'); tdA.innerHTML = `<span class="history-summary-tag text-danger">${aCount}</span>`; tr.appendChild(tdA);

        tbody.appendChild(tr);
      });

      thead.querySelectorAll('.history-date-header').forEach(header => {
        header.addEventListener('click', (e) => {
          const dateStr = e.currentTarget.getAttribute('data-date');
          this.selectedDate = dateStr;
          const dateInput = document.getElementById('attendance-date');
          if (dateInput) dateInput.value = dateStr;
          this.toggleAttendanceView();
        });
      });
    },

    exportAttendanceCSV() {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const classId = app.state.activeClassId;
      const classAttendance = app.state.attendance[classId] || {};
      const dates = Object.keys(classAttendance).sort();
      const lang = app.state.lang || 'en';

      if (dates.length === 0) {
        alert(lang === 'th' ? "ไม่มีประวัติการเช็คชื่อที่จะส่งออก" : "No attendance history available to export.");
        return;
      }

      let csvRows = [];
      let headers = [];
      headers.push(lang === 'th' ? "ชื่อนักเรียน" : "Student Name");
      headers.push(lang === 'th' ? "เพศ/สรรพนาม" : "Pronouns");
      dates.forEach(d => { headers.push(d); });
      headers.push(lang === 'th' ? "จำนวนมาเรียน (P)" : "Present Count (P)");
      headers.push(lang === 'th' ? "จำนวนมาสาย (T)" : "Tardy Count (T)");
      headers.push(lang === 'th' ? "จำนวนลา (L)" : "Leave Count (L)");
      headers.push(lang === 'th' ? "จำนวนขาดเรียน (A)" : "Absent Count (A)");
      headers.push(lang === 'th' ? "อัตราการเข้าเรียน (%)" : "Attendance Rate (%)");

      csvRows.push(headers.map(h => `"${h.replace(/"/g, '""')}"`).join(','));

      activeClass.roster.forEach(student => {
        let row = [];
        row.push(student.name);

        let genderLabel = 'They/Them';
        if (student.gender === 'boy') genderLabel = 'He/Him';
        else if (student.gender === 'girl') genderLabel = 'She/Her';
        row.push(genderLabel);

        let pCount = 0;
        let tCount = 0;
        let lCount = 0;
        let aCount = 0;

        dates.forEach(d => {
          const records = classAttendance[d] || {};
          const record = records[student.id];
          const status = record ? record.status : '';
          const notes = record ? record.notes : '';

          let cellVal = '-';
          if (status === 'present') {
            cellVal = lang === 'th' ? 'มาเรียน' : 'Present';
            pCount++;
          } else if (status === 'tardy') {
            cellVal = lang === 'th' ? 'มาสาย' : 'Tardy';
            tCount++;
          } else if (status === 'leave') {
            cellVal = lang === 'th' ? 'ลา' : 'Leave';
            lCount++;
          } else if (status === 'absent') {
            cellVal = lang === 'th' ? 'ขาดเรียน' : 'Absent';
            aCount++;
          }

          if (notes) cellVal += ` (${notes})`;
          row.push(cellVal);
        });

        const totalRecorded = pCount + tCount + aCount;
        const rate = totalRecorded > 0 ? Math.round(((pCount + tCount) / totalRecorded) * 100) : 100;

        row.push(pCount);
        row.push(tCount);
        row.push(lCount);
        row.push(aCount);
        row.push(`${rate}%`);

        csvRows.push(row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(','));
      });

      const csvContent = "\ufeff" + csvRows.join('\n');
      try {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `Attendance_${activeClass.name.replace(/\s+/g, '_')}_Report.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (e) {
        console.error("CSV Export failed", e);
        alert(lang === 'th' ? "ล้มเหลวในการดาวน์โหลดไฟล์ CSV" : "Failed to download CSV file.");
      }
    },

    copyAttendanceSummary() {
      const activeClass = app.getActiveClass();
      if (!activeClass) return;

      const classId = app.state.activeClassId;
      const dateStr = this.selectedDate;
      const dailyRecord = (app.state.attendance[classId] && app.state.attendance[classId][dateStr]) || {};
      const lang = app.state.lang || 'en';

      let presentNames = [];
      let absentDetails = [];
      let tardyDetails = [];
      let leaveDetails = [];
      let unrecordedNames = [];

      activeClass.roster.forEach(s => {
        const record = dailyRecord[s.id] || { status: 'present', notes: '' };
        if (record.status === 'absent') {
          const reason = record.notes ? ` (${record.notes})` : '';
          absentDetails.push(`${s.name}${reason}`);
        } else if (record.status === 'tardy') {
          const reason = record.notes ? ` (${record.notes})` : '';
          tardyDetails.push(`${s.name}${reason}`);
        } else if (record.status === 'leave') {
          const reason = record.notes ? ` (${record.notes})` : '';
          leaveDetails.push(`${s.name}${reason}`);
        } else if (record.status === 'present') {
          presentNames.push(s.name);
        } else {
          unrecordedNames.push(s.name);
        }
      });

      const total = activeClass.roster.length;
      const totalCalculated = total - leaveDetails.length;
      const presentPct = totalCalculated > 0 ? Math.round(((presentNames.length + tardyDetails.length) / totalCalculated) * 100) : 100;

      let report = '';
      if (lang === 'th') {
        report = `📊 รายงานสรุปการเข้าเรียน - ${dateStr}\n` +
                 `ชั้นเรียน: ${activeClass.name}\n` +
                 `อัตราการเข้าเรียน: ${presentPct}% (${presentNames.length + tardyDetails.length}/${totalCalculated})\n\n` +
                 `❌ ขาดเรียน (${absentDetails.length} คน): ` + (absentDetails.join(', ') || '-') + `\n` +
                 `⚠️ มาสาย (${tardyDetails.length} คน): ` + (tardyDetails.join(', ') || '-') + `\n` +
                 `ℹ️ ลา (${leaveDetails.length} คน): ` + (leaveDetails.join(', ') || '-');
        if (unrecordedNames.length > 0) {
          report += `\n❓ ยังไม่ได้เช็ค (${unrecordedNames.length} คน): ${unrecordedNames.join(', ')}`;
        }
      } else {
        report = `📊 Attendance Summary Report - ${dateStr}\n` +
                 `Class: ${activeClass.name}\n` +
                 `Attendance Rate: ${presentPct}% (${presentNames.length + tardyDetails.length}/${totalCalculated})\n\n` +
                 `❌ Absent (${absentDetails.length}): ` + (absentDetails.join(', ') || 'None') + `\n` +
                 `⚠️ Tardy (${tardyDetails.length}): ` + (tardyDetails.join(', ') || 'None') + `\n` +
                 `ℹ️ Leave (${leaveDetails.length}): ` + (leaveDetails.join(', ') || 'None');
        if (unrecordedNames.length > 0) {
          report += `\n❓ Unrecorded (${unrecordedNames.length}): ${unrecordedNames.join(', ')}`;
        }
      }

      navigator.clipboard.writeText(report).then(() => {
        const copyBtn = document.getElementById('btn-copy-attendance');
        if (copyBtn) {
          const originalText = copyBtn.innerText;
          copyBtn.innerText = lang === 'th' ? "✓ คัดลอกแล้ว!" : "✓ Copied!";
          copyBtn.style.backgroundColor = "var(--success)";
          copyBtn.style.borderColor = "var(--success)";

          setTimeout(() => {
            copyBtn.innerText = originalText;
            copyBtn.style.backgroundColor = "var(--black)";
            copyBtn.style.borderColor = "var(--black)";
          }, 2000);
        }
      }).catch(err => {
        console.error("Clipboard copy failed", err);
        alert(report);
      });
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

  window.rosterModule = rosterModule;
}
