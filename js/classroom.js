{
  const classroomModule = {
    duration: 600,
    timeLeft: 600,
    timerInterval: null,
    isTimerRunning: false,
    
    audioContext: null,
    analyser: null,
    dataArray: null,
    microphoneStream: null,
    isMicActive: false,
    simulatedNoiseInterval: null,
    noiseLevel: 15,

    init() {
      this.bindEvents();
      this.resetTimer();
      this.drawTimerProgress();
      this.startNoiseSimulator();
    },

    bindEvents() {
      const toggleBtn = document.getElementById('timer-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          if (this.isTimerRunning) this.pauseTimer();
          else this.startTimer();
        });
      }

      const resetBtn = document.getElementById('timer-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => this.resetTimer());
      }

      const incBtn = document.getElementById('timer-increase-btn');
      if (incBtn) {
        incBtn.addEventListener('click', () => this.adjustTime(60));
      }

      const decBtn = document.getElementById('timer-decrease-btn');
      if (decBtn) {
        decBtn.addEventListener('click', () => this.adjustTime(-60));
      }

      document.querySelectorAll('.timer-presets-list button').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const secs = parseInt(e.target.getAttribute('data-seconds'), 10);
          this.setTimer(secs);
        });
      });

      const micBtn = document.getElementById('btn-request-mic');
      if (micBtn) {
        micBtn.addEventListener('click', () => {
          this.toggleMicrophone();
        });
      }

      const greenL = document.getElementById('noise-light-green');
      if (greenL) greenL.addEventListener('click', () => this.setManualLight('green'));

      const yellowL = document.getElementById('noise-light-yellow');
      if (yellowL) yellowL.addEventListener('click', () => this.setManualLight('yellow'));

      const redL = document.getElementById('noise-light-red');
      if (redL) redL.addEventListener('click', () => this.setManualLight('red'));
    },

    setTimer(seconds) {
      this.pauseTimer();
      this.duration = seconds;
      this.timeLeft = seconds;
      this.updateTimerDisplays();
      this.drawTimerProgress();
    },

    startTimer() {
      if (this.isTimerRunning) return;
      
      this.isTimerRunning = true;
      const toggleBtn = document.getElementById('timer-toggle-btn');
      if (toggleBtn) {
        toggleBtn.innerText = "Pause";
        toggleBtn.classList.remove('btn-orange');
        toggleBtn.classList.add('btn-outline');
      }

      this.timerInterval = setInterval(() => {
        this.timeLeft--;
        this.updateTimerDisplays();
        this.drawTimerProgress();
        app.updateDashboardWidgets();

        if (this.timeLeft <= 0) {
          this.triggerTimerEnd();
        }
      }, 1000);
    },

    pauseTimer() {
      if (!this.isTimerRunning) return;

      this.isTimerRunning = false;
      clearInterval(this.timerInterval);
      
      const toggleBtn = document.getElementById('timer-toggle-btn');
      if (toggleBtn) {
        toggleBtn.innerText = "Start";
        toggleBtn.classList.remove('btn-outline');
        toggleBtn.classList.add('btn-orange');
      }
    },

    resetTimer() {
      this.pauseTimer();
      this.timeLeft = this.duration;
      this.updateTimerDisplays();
      this.drawTimerProgress();
      
      const displayCard = document.querySelector('.timer-card');
      if (displayCard) displayCard.classList.remove('alarm-flash');
    },

    adjustTime(seconds) {
      this.timeLeft = Math.max(0, this.timeLeft + seconds);
      if (!this.isTimerRunning) {
        this.duration = Math.max(0, this.duration + seconds);
      }
      this.updateTimerDisplays();
      this.drawTimerProgress();
    },

    getFormattedTime() {
      const mins = Math.floor(this.timeLeft / 60);
      const secs = this.timeLeft % 60;
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    },

    updateTimerDisplays() {
      const timeStr = this.getFormattedTime();
      const readout = document.getElementById('timer-countdown-readout');
      if (readout) readout.innerText = timeStr;
    },

    drawTimerProgress() {
      const canvas = document.getElementById('timer-progress-canvas');
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      const x = canvas.width / 2;
      const y = canvas.height / 2;
      const radius = 96;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = '#ebebeb';
      ctx.lineWidth = 10;
      ctx.stroke();

      const ratio = this.duration > 0 ? this.timeLeft / this.duration : 0;
      const startAngle = -0.5 * Math.PI;
      const endAngle = startAngle + (ratio * 2 * Math.PI);

      if (ratio > 0) {
        ctx.beginPath();
        ctx.arc(x, y, radius, startAngle, endAngle);
        ctx.strokeStyle = '#ff5a00';
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    },

    triggerTimerEnd() {
      this.pauseTimer();
      
      if (window.playSynthBell) {
        window.playSynthBell();
      }

      const displayCard = document.querySelector('.timer-card');
      if (displayCard) {
        displayCard.classList.add('alarm-flash');
      }
    },

    async toggleMicrophone() {
      if (this.isMicActive) {
        this.stopMicrophone();
      } else {
        await this.startMicrophone();
      }
    },

    async startMicrophone() {
      const micBtn = document.getElementById('btn-request-mic');
      const note = document.getElementById('mic-status-note');
      if (!micBtn || !note) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        
        this.microphoneStream = stream;
        this.isMicActive = true;
        
        if (this.simulatedNoiseInterval) {
          clearInterval(this.simulatedNoiseInterval);
          this.simulatedNoiseInterval = null;
        }

        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const source = this.audioContext.createMediaStreamSource(stream);
        
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 256;
        const bufferLength = this.analyser.frequencyBinCount;
        this.dataArray = new Uint8Array(bufferLength);
        
        source.connect(this.analyser);
        
        micBtn.innerHTML = `
          <span class="indicator green" style="display:inline-block; vertical-align:middle; margin-right:8px;"></span>
          Monitor Running (Tap to stop)
        `;
        note.innerText = "* Microphone actively capturing ambient voice volume levels.";

        this.analyzeSoundVolume();

      } catch (err) {
        console.warn("Microphone access failed: ", err);
        alert("Microphone permission denied. Continuing in Simulation mode.");
        this.isMicActive = false;
      }
    },

    stopMicrophone() {
      if (this.microphoneStream) {
        this.microphoneStream.getTracks().forEach(track => track.stop());
      }
      
      if (this.audioContext) {
        this.audioContext.close();
      }

      this.isMicActive = false;
      
      const micBtn = document.getElementById('btn-request-mic');
      if (micBtn) {
        micBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:8px; display:inline-block; vertical-align:middle;">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" y1="19" x2="12" y2="23"/>
            <line x1="8" y1="23" x2="16" y2="23"/>
          </svg>Activate Microphone Monitor
        `;
      }
      
      const note = document.getElementById('mic-status-note');
      if (note) note.innerText = "* Microphone disconnected. Returned to simulated ambient classroom buzz.";
      
      this.startNoiseSimulator();
    },

    analyzeSoundVolume() {
      if (!this.isMicActive) return;

      this.analyser.getByteFrequencyData(this.dataArray);
      
      let sum = 0;
      for (let i = 0; i < this.dataArray.length; i++) {
        sum += this.dataArray[i];
      }
      const average = sum / this.dataArray.length;
      
      this.noiseLevel = Math.min(100, Math.round((average / 80) * 100));

      this.updateSoundBarDisplay();
      this.updateTrafficLights();

      requestAnimationFrame(() => this.analyzeSoundVolume());
    },

    startNoiseSimulator() {
      if (this.simulatedNoiseInterval) return;

      this.simulatedNoiseInterval = setInterval(() => {
        const drift = (Math.random() - 0.48) * 15;
        const spikeChance = Math.random() > 0.96;
        
        if (spikeChance) {
          this.noiseLevel = Math.floor(Math.random() * 25) + 75;
        } else {
          this.noiseLevel = Math.max(10, Math.min(65, Math.round(this.noiseLevel + drift)));
        }

        this.updateSoundBarDisplay();
        this.updateTrafficLights();
      }, 400);
    },

    updateSoundBarDisplay() {
      const bar = document.getElementById('noise-gauge-bar');
      const text = document.getElementById('noise-db-text');
      if (!bar || !text) return;

      bar.style.width = `${this.noiseLevel}%`;
      text.innerText = `${this.noiseLevel} dB (approx)`;

      if (this.noiseLevel > 75) {
        bar.style.backgroundColor = 'var(--danger)';
      } else if (this.noiseLevel > 45) {
        bar.style.backgroundColor = 'var(--warning)';
      } else {
        bar.style.backgroundColor = 'var(--primary)';
      }
    },

    updateTrafficLights() {
      const slider = document.getElementById('noise-sensitivity-slider');
      const sensitivity = slider ? parseInt(slider.value, 10) : 50;
      
      const factor = sensitivity / 50;
      const adjustedLevel = this.noiseLevel * factor;

      const green = document.getElementById('noise-light-green');
      const yellow = document.getElementById('noise-light-yellow');
      const red = document.getElementById('noise-light-red');
      const dashBadge = document.getElementById('dash-noise-badge');

      if (!green || !yellow || !red) return;

      green.classList.remove('active');
      yellow.classList.remove('active');
      red.classList.remove('active');

      if (adjustedLevel > 70) {
        red.classList.add('active');
        if (dashBadge) {
          dashBadge.innerText = "LOUD";
          dashBadge.className = "noise-badge red";
        }
      } else if (adjustedLevel > 40) {
        yellow.classList.add('active');
        if (dashBadge) {
          dashBadge.innerText = "MODERATE";
          dashBadge.className = "noise-badge yellow";
        }
      } else {
        green.classList.add('active');
        if (dashBadge) {
          dashBadge.innerText = "QUIET";
          dashBadge.className = "noise-badge green";
        }
      }
    },

    setManualLight(color) {
      if (this.isMicActive) {
        this.stopMicrophone();
      }
      
      if (this.simulatedNoiseInterval) {
        clearInterval(this.simulatedNoiseInterval);
        this.simulatedNoiseInterval = null;
      }

      const green = document.getElementById('noise-light-green');
      const yellow = document.getElementById('noise-light-yellow');
      const red = document.getElementById('noise-light-red');

      if (!green || !yellow || !red) return;

      green.classList.remove('active');
      yellow.classList.remove('active');
      red.classList.remove('active');

      const activeLight = document.getElementById(`noise-light-${color}`);
      if (activeLight) activeLight.classList.add('active');

      const dbText = document.getElementById('noise-db-text');
      const bar = document.getElementById('noise-gauge-bar');
      const dashBadge = document.getElementById('dash-noise-badge');
      
      if (color === 'green') {
        if (dbText) dbText.innerText = "Manual: Quiet Work";
        if (bar) {
          bar.style.width = "20%";
          bar.style.backgroundColor = "var(--success)";
        }
        if (dashBadge) {
          dashBadge.innerText = "QUIET";
          dashBadge.className = "noise-badge green";
        }
      } else if (color === 'yellow') {
        if (dbText) dbText.innerText = "Manual: Whisper Voicetones";
        if (bar) {
          bar.style.width = "50%";
          bar.style.backgroundColor = "var(--warning)";
        }
        if (dashBadge) {
          dashBadge.innerText = "WHISPER";
          dashBadge.className = "noise-badge yellow";
        }
      } else {
        if (dbText) dbText.innerText = "Manual: Group Talk exceeded";
        if (bar) {
          bar.style.width = "90%";
          bar.style.backgroundColor = "var(--danger)";
        }
        if (dashBadge) {
          dashBadge.innerText = "LOUD";
          dashBadge.className = "noise-badge red";
        }
      }
      
      const note = document.getElementById('mic-status-note');
      if (note) note.innerText = `* Expectations locked manually to: ${color.toUpperCase()}. Tap Microphone button to resume live auto-monitoring.`;
    }
  };

  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @keyframes alarmFlash {
      0% { background-color: #ffffff; }
      50% { background-color: #ffebd6; border-color: var(--primary); }
      100% { background-color: #ffffff; }
    }
    .alarm-flash {
      animation: alarmFlash 0.8s infinite alternate;
    }
  `;
  document.head.appendChild(styleEl);

  window.classroomModule = classroomModule;
}
