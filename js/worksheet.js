{
  const worksheetModule = {
    currentWorksheet: {
      title: '',
      subject: 'math',
      questions: [],
      shuffledVocab: null,
      wordsearchData: null,
      handwritingData: null
    },

    vocabBank: {
      animals: [
        { word: 'Predator', def: 'An animal that naturally preys on other animals for food.', th: 'สัตว์ล่าเหยื่อ' },
        { word: 'Prey', def: 'An animal that is hunted and killed by another for food.', th: 'เหยื่อ' },
        { word: 'Ecosystem', def: 'A community of interacting organisms and their physical environment.', th: 'ระบบนิเวศ' },
        { word: 'Camouflage', def: 'Colors or patterns that help an animal blend in with its surroundings.', th: 'การพรางตัว' },
        { word: 'Hibernate', def: 'To spend the winter in a dormant, sleep-like state.', th: 'จำศีล' },
        { word: 'Habitat', def: 'The natural home or environment of an animal, plant, or organism.', th: 'ถิ่นที่อยู่อาศัย' },
        { word: 'Migration', def: 'Seasonal movement of animals from one region to another.', th: 'การอพยพ' },
        { word: 'Herbivore', def: 'An animal that feeds chiefly on plants.', th: 'สัตว์กินพืช' },
        { word: 'Carnivore', def: 'An animal that feeds chiefly on meat.', th: 'สัตว์กินเนื้อ' },
        { word: 'Omnivore', def: 'An animal that eats both plants and animals.', th: 'สัตว์กินพืชและเนื้อ' }
      ],
      science: [
        { word: 'Hypothesis', def: 'A proposed explanation made on the basis of limited evidence as a starting point.', th: 'สมมติฐาน' },
        { word: 'Gravity', def: 'The force that attracts a body toward the center of the earth.', th: 'แรงโน้มถ่วง' },
        { word: 'Evaporation', def: 'The process of turning from liquid into vapor.', th: 'การระเหย' },
        { word: 'Friction', def: 'The resistance that one surface or object encounters when moving over another.', th: 'แรงเสียดทาน' },
        { word: 'Orbit', def: 'The curved path of a celestial object or spacecraft around a star or planet.', th: 'วงโคจร' },
        { word: 'Condensation', def: 'Water which collects as droplets on a cold surface when humid air is cooled.', th: 'การควบแน่น' },
        { word: 'Photosynthesis', def: 'The process by which green plants use sunlight to synthesize nutrients.', th: 'การสังเคราะห์ด้วยแสง' },
        { word: 'Matter', def: 'Physical substance in general, which occupies space and possesses rest mass.', th: 'สสาร' },
        { word: 'Fossil', def: 'The remains or impression of a prehistoric organism preserved in petrified form.', th: 'ซากดึกดำบรรพ์' },
        { word: 'Energy', def: 'The property of matter and radiation which is manifest as a capacity to perform work.', th: 'พลังงาน' }
      ],
      emotions: [
        { word: 'Resilient', def: 'Able to withstand or recover quickly from difficult conditions.', th: 'ยืดหยุ่น/ฟื้นตัวง่าย' },
        { word: 'Empathetic', def: 'Showing an ability to understand and share the feelings of another.', th: 'เข้าอกเข้าใจผู้อื่น' },
        { word: 'Enthusiastic', def: 'Having or showing intense and eager enjoyment, interest, or approval.', th: 'กระตือรือร้น' },
        { word: 'Cooperative', def: 'Involving mutual assistance in working toward a common goal.', th: 'ร่วมมือกัน' },
        { word: 'Generous', def: 'Showing a readiness to give more of something, as money or time, than is necessary.', th: 'เอื้อเฟื้อเผื่อแผ่' },
        { word: 'Optimistic', def: 'Hopeful and confident about the future.', th: 'มองโลกในแง่ดี' },
        { word: 'Compassionate', def: 'Feeling or showing sympathy and concern for others.', th: 'เห็นอกเห็นใจ' },
        { word: 'Courageous', def: 'Not deterred by danger or pain; brave.', th: 'กล้าหาญ' },
        { word: 'Patience', def: 'The capacity to accept or tolerate delay, trouble, or suffering without anger.', th: 'ความอดทน' },
        { word: 'Curious', def: 'Eager to know or learn something.', th: 'อยากรู้อยากเห็น' }
      ],
      'spelling-3': [
        { word: 'Beautiful', def: 'Pleasing the senses or mind aesthetically.', th: 'สวยงาม' },
        { word: 'Different', def: 'Not the same as another or each other; unlike.', th: 'แตกต่าง' },
        { word: 'Through', def: 'Moving in one side and out the other side of an opening.', th: 'ทะลุผ่าน' },
        { word: 'Because', def: 'For the reason that; since.', th: 'เพราะว่า' },
        { word: 'Answer', def: 'A thing said, written, or done to deal with a question.', th: 'คำตอบ' },
        { word: 'Neighbor', def: 'A person living next door to or very near to the speaker.', th: 'เพื่อนบ้าน' },
        { word: 'Together', def: 'With or in proximity to another person or people.', th: 'ร่วมกัน/ด้วยกัน' },
        { word: 'Believe', def: 'Accept that something is true, especially without proof.', th: 'เชื่อ' },
        { word: 'Library', def: 'A building or room containing collections of books.', th: 'ห้องสมุด' },
        { word: 'Favorite', def: 'Preferred before all others of the same kind.', th: 'ชื่นชอบมาก' }
      ]
    },

    thaiBank: {
      synonyms: [
        { word: 'พระอาทิตย์', def: 'ทินกร', th: 'สุริยา' },
        { word: 'พระจันทร์', def: 'ศศิธร', th: 'รัชนีกร' },
        { word: 'ดอกไม้', def: 'บุษบา', th: 'มาลี' },
        { word: 'ช้าง', def: 'กุญชร', th: 'คชสาร' },
        { word: 'ม้า', def: 'อาชา', th: 'อัศวะ' },
        { word: 'น้ำ', def: 'วารี', th: 'อุทก' },
        { word: 'ไฟ', def: 'อัคคี', th: 'เพลิง' },
        { word: 'เมือง', def: 'ธานี', th: 'นคร' },
        { word: 'ท้องฟ้า', def: 'นภา', th: 'อัมพร' },
        { word: 'นก', def: 'วิหค', th: 'ปักษี' }
      ],
      antonyms: [
        { word: 'กว้าง', def: 'แคบ', th: 'แคบ' },
        { word: 'สูง', def: 'ต่ำ', th: 'ต่ำ' },
        { word: 'มืด', def: 'สว่าง', th: 'สว่าง' },
        { word: 'หนาว', def: 'ร้อน', th: 'ร้อน' },
        { word: 'ใหญ่', def: 'เล็ก', th: 'เล็ก' },
        { word: 'รวดเร็ว', def: 'เชื่องช้า', th: 'เชื่องช้า' },
        { word: 'สะอาด', def: 'สกปรก', th: 'สกปรก' },
        { word: 'ยาก', def: 'ง่าย', th: 'ง่าย' },
        { word: 'หนัก', def: 'เบา', th: 'เบา' },
        { word: 'ดี', def: 'เลว', th: 'เลว' }
      ],
      grammar: [
        { word: 'คำนาม', def: 'คำเรียกชื่อคน สัตว์ สิ่งของ', th: 'ปากกา, โรงเรียน, นก' },
        { word: 'คำสรรพนาม', def: 'คำใช้แทนคำนามในการพูดจา', th: 'ฉัน, เธอ, เขา, มัน' },
        { word: 'คำกริยา', def: 'คำแสดงการกระทำหรืออาการ', th: 'วิ่ง, กิน, นอน, อ่าน' },
        { word: 'คำวิเศษณ์', def: 'คำขยายคำอื่นให้ชัดเจนขึ้น', th: 'เร็ว, ช้า, หอม, ดี' },
        { word: 'คำบุพบท', def: 'คำบอกตำแหน่งความสัมพันธ์', th: 'บน, ใน, ใต้, ใกล้' },
        { word: 'คำสันธาน', def: 'คำเชื่อมประโยคหรือข้อความ', th: 'และ, แต่, เพราะ, หรือ' },
        { word: 'คำอุทาน', def: 'คำแสดงอารมณ์ความรู้สึก', th: 'โอ๊ย!, ว้าว!, โถ!, อุ๊ย!' }
      ]
    },

    scienceBank: {
      'water-cycle': [
        { word: 'Evaporation', def: 'Liquid water turns into gas (vapor) due to heat.', th: 'การระเหย' },
        { word: 'Condensation', def: 'Water vapor cools down and turns back into liquid, forming clouds.', th: 'การควบแน่น' },
        { word: 'Precipitation', def: 'Rain, snow, sleet, or hail falling from clouds to the ground.', th: 'หยาดน้ำฟ้า' },
        { word: 'Collection', def: 'Water pooling in lakes, oceans, or underground reservoirs.', th: 'การสะสมน้ำ' },
        { word: 'Transpiration', def: 'Water vapor released from plant leaves into the atmosphere.', th: 'การคายน้ำของพืช' },
        { word: 'Runoff', def: 'Water flowing over the land surface into streams and rivers.', th: 'น้ำไหลไหลบ่า' }
      ],
      'force-gravity': [
        { word: 'Gravity', def: 'The invisible force pulling objects toward the center of Earth.', th: 'แรงโน้มถ่วง' },
        { word: 'Friction', def: 'A force that resists motion between two contacting surfaces.', th: 'แรงเสียดทาน' },
        { word: 'Force', def: 'A push or pull that can change an object\'s state of motion.', th: 'แรง' },
        { word: 'Magnetism', def: 'The force of attraction or repulsion between magnetic objects.', th: 'แรงแม่เหล็ก' },
        { word: 'Inertia', def: 'An object\'s resistance to change in its state of motion.', th: 'ความเฉื่อย' },
        { word: 'Acceleration', def: 'The rate at which an object changes its velocity.', th: 'ความเร่ง' }
      ],
      photosynthesis: [
        { word: 'Photosynthesis', def: 'How green plants use sunlight, carbon dioxide, and water to make food.', th: 'การสังเคราะห์ด้วยแสง' },
        { word: 'Chlorophyll', def: 'The green pigment in plant leaves that absorbs sunlight.', th: 'คลอโรฟิลล์' },
        { word: 'Stomata', def: 'Tiny pores on leaves where carbon dioxide enters and oxygen exits.', th: 'ปากใบ' },
        { word: 'Glucose', def: 'The sugar produced by plants during photosynthesis for energy.', th: 'กลูโคส' },
        { word: 'Oxygen', def: 'The gas released by plants as a byproduct of photosynthesis.', th: 'แก๊สออกซิเจน' },
        { word: 'Carbon Dioxide', def: 'The gas plants absorb from the air to perform photosynthesis.', th: 'แก๊สคาร์บอนไดออกไซด์' }
      ],
      'states-matter': [
        { word: 'Solid', def: 'Matter with a fixed shape and volume (e.g. ice, rock).', th: 'ของแข็ง' },
        { word: 'Liquid', def: 'Matter with a fixed volume but takes the shape of its container.', th: 'ของเหลว' },
        { word: 'Gas', def: 'Matter with no fixed shape or volume (e.g. steam, air).', th: 'แก๊ส' },
        { word: 'Melting', def: 'Phase change from solid to liquid by adding heat.', th: 'การหลอมเหลว' },
        { word: 'Freezing', def: 'Phase change from liquid to solid by removing heat.', th: 'การเยือกแข็ง' },
        { word: 'Boiling', def: 'Rapid phase change from liquid to gas at boiling point.', th: 'การเดือด' }
      ]
    },

    socialBank: {
      geography: [
        { word: 'Continent', def: 'One of the seven large landmasses on Earth.', th: 'ทวีป' },
        { word: 'Equator', def: 'An imaginary line dividing Earth into northern and southern hemispheres.', th: 'เส้นศูนย์สูตร' },
        { word: 'Ocean', def: 'A very large expanse of sea, covering 71% of Earth\'s surface.', th: 'มหาสมุทร' },
        { word: 'Latitude', def: 'Lines measuring distance north or south of the equator.', th: 'ละติจูด' },
        { word: 'Longitude', def: 'Lines measuring distance east or west of the prime meridian.', th: 'ลองจิจูด' },
        { word: 'Compass Rose', def: 'A figure on a map showing direction (N, S, E, W).', th: 'เข็มทิศ' }
      ],
      capitals: [
        { word: 'Bangkok', def: 'The capital and largest city of Thailand.', th: 'กรุงเทพมหานคร' },
        { word: 'Washington D.C.', def: 'The capital city of the United States.', th: 'วอชิงตัน ดี.ซี.' },
        { word: 'Tokyo', def: 'The capital city of Japan.', th: 'โตเกียว' },
        { word: 'London', def: 'The capital city of the United Kingdom.', th: 'ลอนดอน' },
        { word: 'Paris', def: 'The capital city of France.', th: 'ปารีส' },
        { word: 'Canberra', def: 'The capital city of Australia.', th: 'แคนเบอร์รา' }
      ],
      'history-landmarks': [
        { word: 'Sukhothai', def: 'The first historical capital of the Thai Kingdom (13th century).', th: 'สุโขทัย' },
        { word: 'Ayutthaya', def: 'The historical capital of Thailand for 417 years before Bangkok.', th: 'อยุธยา' },
        { word: 'Angkor Wat', def: 'A famous historical temple complex in Cambodia.', th: 'นครวัด' },
        { word: 'Pyramids of Giza', def: 'Ancient stone structures built in Egypt as royal tombs.', th: 'พีระมิดกีซ่า' },
        { word: 'Great Wall', def: 'An ancient stone wall built across China to protect against invasions.', th: 'กำแพงเมืองจีน' },
        { word: 'Archaeology', def: 'The study of human history through historical artifacts.', th: 'โบราณคดี' }
      ]
    },

    init() {
      this.bindEvents();
      this.handleSubjectChange();
      this.generateWorksheet();
    },

    bindEvents() {
      const subjectSelect = document.getElementById('ws-subject-select');
      if (subjectSelect) {
        subjectSelect.addEventListener('change', () => {
          this.handleSubjectChange();
          this.generateWorksheet();
        });
      }

      const themeSelect = document.getElementById('ws-vocab-theme');
      if (themeSelect) {
        themeSelect.addEventListener('change', (e) => {
          const customGroup = document.getElementById('ws-custom-words-group');
          if (customGroup) {
            customGroup.style.display = e.target.value === 'custom' ? 'block' : 'none';
          }
          this.generateWorksheet();
        });
      }

      const handwritingTypeSelect = document.getElementById('ws-handwriting-type');
      if (handwritingTypeSelect) {
        handwritingTypeSelect.addEventListener('change', (e) => {
          const customGroup = document.getElementById('ws-custom-trace-group');
          if (customGroup) {
            customGroup.style.display = e.target.value === 'custom-trace' ? 'block' : 'none';
          }
          this.generateWorksheet();
        });
      }

      // Add auto-refresh listeners to all dropdown controls
      const autoRefreshIds = [
        'ws-vocab-translation', 'ws-vocab-layout', 'ws-general-topic', 
        'ws-general-layout', 'ws-question-count', 'ws-math-type', 'ws-math-grade'
      ];
      autoRefreshIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            this.generateWorksheet();
          });
        }
      });

      const genBtn = document.getElementById('btn-generate-worksheet');
      if (genBtn) {
        genBtn.addEventListener('click', () => {
          this.generateWorksheet();
        });
      }

      const answerCheck = document.getElementById('ws-show-answers');
      if (answerCheck) {
        answerCheck.addEventListener('change', (e) => {
          const answersBox = document.getElementById('print-sheet-answers');
          if (answersBox) {
            answersBox.style.display = e.target.checked ? 'block' : 'none';
          }
        });
      }

      const printBtn = document.getElementById('btn-print-worksheet');
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          window.print();
        });
      }

      // Inline edits synchronization to controls
      const printTitle = document.getElementById('print-sheet-title');
      if (printTitle) {
        printTitle.addEventListener('blur', () => {
          const titleInput = document.getElementById('ws-title-input');
          if (titleInput) titleInput.value = printTitle.innerText.trim();
        });
      }

      const printSub = document.getElementById('print-sheet-sub');
      if (printSub) {
        printSub.addEventListener('blur', () => {
          // just let it sync back if needed, or do nothing
        });
      }

      const printInstructions = document.getElementById('print-sheet-instructions');
      if (printInstructions) {
        printInstructions.addEventListener('blur', () => {
          const instructionsInput = document.getElementById('ws-instructions-input');
          if (instructionsInput) instructionsInput.value = printInstructions.innerText.trim();
        });
      }

      // Dynamic selectors changes trigger live refresh
      const colsSelect = document.getElementById('ws-columns');
      if (colsSelect) {
        colsSelect.addEventListener('change', () => {
          this.renderWorksheetPrintView();
        });
      }

      const fontSelect = document.getElementById('ws-font-size');
      if (fontSelect) {
        fontSelect.addEventListener('change', () => {
          this.renderWorksheetPrintView();
        });
      }
    },

    handleSubjectChange() {
      const subjectSelect = document.getElementById('ws-subject-select');
      const mathOptions = document.getElementById('ws-math-options');
      const vocabOptions = document.getElementById('ws-vocab-options');
      const generalOptions = document.getElementById('ws-general-options');
      const handwritingOptions = document.getElementById('ws-handwriting-options');
      const titleInput = document.getElementById('ws-title-input');
      const instructionsInput = document.getElementById('ws-instructions-input');

      if (!subjectSelect || !mathOptions || !vocabOptions || !generalOptions || !handwritingOptions || !titleInput) return;
      
      const subject = subjectSelect.value;
      const lang = app.state.lang || 'en';

      mathOptions.style.display = 'none';
      vocabOptions.style.display = 'none';
      generalOptions.style.display = 'none';
      handwritingOptions.style.display = 'none';

      if (subject === 'math') {
        mathOptions.style.display = 'block';
        titleInput.value = lang === 'th' ? "ประเมินผลวิชาคณิตศาสตร์" : "Mathematics Assessment";
        if (instructionsInput) instructionsInput.value = lang === 'th' ? "จงหาคำตอบของโจทย์ด้านล่างนี้" : "Solve the questions below.";
      } else if (subject === 'vocab') {
        vocabOptions.style.display = 'block';
        titleInput.value = lang === 'th' ? "ใบงานคำศัพท์ภาษาอังกฤษ" : "English Vocabulary Sheet";
        if (instructionsInput) instructionsInput.value = lang === 'th' ? "จับคู่คำศัพท์กับคำนิยามที่ถูกต้อง" : "Match the words with correct meanings.";
      } else if (subject === 'handwriting') {
        handwritingOptions.style.display = 'block';
        titleInput.value = lang === 'th' ? "ฝึกทักษะคัดลายมือ" : "Handwriting Practice Sheet";
        if (instructionsInput) instructionsInput.value = lang === 'th' ? "ฝึกคัดลายมือตามเส้นและแบบนำสายตาให้สวยงาม" : "Trace the characters and practice your handwriting.";
      } else {
        generalOptions.style.display = 'block';
        this.populateGeneralTopics(subject, lang);
        
        if (subject === 'thai') {
          titleInput.value = lang === 'th' ? "ใบงานวิชาภาษาไทย" : "Thai Language Assessment";
          if (instructionsInput) instructionsInput.value = lang === 'th' ? "ตอบคำถามตามหัวข้อภาษาไทยด้านล่าง" : "Answer the Thai language questions below.";
        } else if (subject === 'science') {
          titleInput.value = lang === 'th' ? "ประเมินผลวิชาวิทยาศาสตร์" : "Science Concepts Worksheet";
          if (instructionsInput) instructionsInput.value = lang === 'th' ? "จงตอบคำถามและคำนิยามทางวิทยาศาสตร์" : "Answer the science concept questions.";
        } else if (subject === 'social') {
          titleInput.value = lang === 'th' ? "ใบงานวิชาสังคมศึกษา" : "Social Studies Assessment";
          if (instructionsInput) instructionsInput.value = lang === 'th' ? "ตอบคำถามวิชาสังคมศึกษาตามหัวข้อ" : "Answer the social studies questions below.";
        }
      }
    },

    populateGeneralTopics(subject, lang) {
      const topicSelect = document.getElementById('ws-general-topic');
      if (!topicSelect) return;

      const currentSelection = topicSelect.value;
      topicSelect.innerHTML = '';

      let options = [];
      if (subject === 'thai') {
        options = [
          { value: 'synonyms', labelEn: 'Thai Synonyms (คำไวพจน์)', labelTh: 'คำไวพจน์ (ความหมายเหมือนกัน)' },
          { value: 'antonyms', labelEn: 'Thai Antonyms (คำตรงกันข้าม)', labelTh: 'คำตรงข้าม (ความหมายตรงกันข้าม)' },
          { value: 'grammar', labelEn: 'Parts of Speech (ชนิดของคำ)', labelTh: 'ชนิดของคำ (หลักภาษาไทย)' }
        ];
      } else if (subject === 'science') {
        options = [
          { value: 'water-cycle', labelEn: 'The Water Cycle', labelTh: 'วัฏจักรน้ำ' },
          { value: 'force-gravity', labelEn: 'Force & Gravity', labelTh: 'แรงและแรงโน้มถ่วง' },
          { value: 'photosynthesis', labelEn: 'Photosynthesis', labelTh: 'การสังเคราะห์ด้วยแสง' },
          { value: 'states-matter', labelEn: 'States of Matter', labelTh: 'สถานะของสาร' }
        ];
      } else if (subject === 'social') {
        options = [
          { value: 'geography', labelEn: 'World Geography', labelTh: 'ภูมิศาสตร์โลก' },
          { value: 'capitals', labelEn: 'Capital Cities', labelTh: 'เมืองหลวงของประเทศ' },
          { value: 'history-landmarks', labelEn: 'History & Landmarks', labelTh: 'ประวัติศาสตร์และสถานที่สำคัญ' }
        ];
      }

      options.forEach(opt => {
        const el = document.createElement('option');
        el.value = opt.value;
        el.text = lang === 'th' ? opt.labelTh : opt.labelEn;
        if (opt.value === currentSelection) {
          el.selected = true;
        }
        topicSelect.appendChild(el);
      });
    },

    getSubjectDatabase(subject) {
      if (subject === 'vocab') {
        const themeSelect = document.getElementById('ws-vocab-theme');
        const theme = themeSelect ? themeSelect.value : 'animals';
        if (theme === 'custom') {
          const customWordsTextArea = document.getElementById('ws-custom-words');
          const text = customWordsTextArea ? customWordsTextArea.value.trim() : "";
          const customList = text.split(',').map(w => w.trim()).filter(w => w.length > 0);
          const list = customList.map(w => ({ word: w, def: `Custom Definition for: ${w}`, th: w }));
          return list.length > 0 ? list : this.vocabBank.animals;
        }
        return this.vocabBank[theme] || this.vocabBank.animals;
      } else if (subject === 'thai' || subject === 'science' || subject === 'social') {
        const topicSelect = document.getElementById('ws-general-topic');
        const topic = topicSelect ? topicSelect.value : '';
        const bank = subject === 'thai' ? this.thaiBank : (subject === 'science' ? this.scienceBank : this.socialBank);
        const defaultTopic = subject === 'thai' ? 'synonyms' : (subject === 'science' ? 'water-cycle' : 'geography');
        return bank[topic] || bank[defaultTopic] || [];
      }
      return [];
    },

    generateWorksheet() {
      const subjectSelect = document.getElementById('ws-subject-select');
      const titleInput = document.getElementById('ws-title-input');
      const qCountSelect = document.getElementById('ws-question-count');

      if (!subjectSelect || !titleInput || !qCountSelect) return;

      const subject = subjectSelect.value;
      const title = titleInput.value.trim() || "Daily Work";
      const qCount = parseInt(qCountSelect.value, 10);

      this.currentWorksheet.title = title;
      this.currentWorksheet.subject = subject;
      this.currentWorksheet.questions = [];
      this.currentWorksheet.shuffledVocab = null;
      this.currentWorksheet.wordsearchData = null;
      this.currentWorksheet.handwritingData = null;

      const lang = app.state.lang || 'en';

      if (subject === 'math') {
        const mathTypeSelect = document.getElementById('ws-math-type');
        const gradeSelect = document.getElementById('ws-math-grade');
        if (mathTypeSelect && gradeSelect) {
          this.generateMathQuestions(mathTypeSelect.value, gradeSelect.value, qCount);
        }
      } else if (subject === 'handwriting') {
        this.generateHandwritingWorksheet(qCount);
      } else {
        // vocab, thai, science, social
        const layoutSelect = subject === 'vocab' 
          ? document.getElementById('ws-vocab-layout') 
          : document.getElementById('ws-general-layout');
        const layout = layoutSelect ? layoutSelect.value : 'match';

        const sourceList = this.getSubjectDatabase(subject);
        const count = Math.min(qCount, sourceList.length);
        const shuffledList = [...sourceList].sort(() => Math.random() - 0.5).slice(0, count);

        if (layout === 'match') {
          this.generateMatchingWorksheet(subject, shuffledList);
        } else if (layout === 'wordsearch') {
          this.generateWordSearchWorksheet(shuffledList, lang);
        } else if (layout === 'sentences') {
          this.generateSentencesWorksheet(shuffledList);
        }
      }

      this.renderWorksheetPrintView();
    },

    generateMathQuestions(opType, grade, count) {
      for (let i = 1; i <= count; i++) {
        let operation = opType;
        if (opType === 'mixed') {
          const ops = ['add', 'sub', 'mul', 'div'];
          if (grade === '1') {
            operation = Math.random() > 0.5 ? 'add' : 'sub';
          } else {
            operation = ops[Math.floor(Math.random() * ops.length)];
          }
        }

        let qData;
        if (opType === 'time') {
          qData = this.createTellingTimeQuestion(grade, i);
        } else if (opType === 'compare') {
          qData = this.createComparisonQuestion(grade, i);
        } else if (opType === 'wordproblem') {
          qData = this.createWordProblemQuestion(grade, i);
        } else {
          qData = this.createSingleMathEquation(operation, grade, i);
        }
        this.currentWorksheet.questions.push(qData);
      }
    },

    createTellingTimeQuestion(grade, index) {
      let hour = Math.floor(Math.random() * 12) + 1;
      let minutes = 0;
      if (grade === '1') {
        minutes = Math.random() > 0.5 ? 0 : 30;
      } else if (grade === '2') {
        minutes = Math.floor(Math.random() * 12) * 5;
      } else {
        minutes = Math.floor(Math.random() * 60);
      }

      const hourAngle = (hour % 12) * 30 + minutes * 0.5;
      const minAngle = minutes * 6;

      const displayHour = hour < 10 ? '0' + hour : '' + hour;
      const displayMin = minutes < 10 ? '0' + minutes : '' + minutes;
      const answer = `${displayHour}:${displayMin}`;

      let ticks = '';
      for (let h = 0; h < 12; h++) {
        const angle = h * 30;
        const isQuarter = h % 3 === 0;
        const length = isQuarter ? 8 : 5;
        const strokeW = isQuarter ? 2 : 1;
        ticks += `<line x1="60" y1="12" x2="60" y2="${12 + length}" stroke="#111111" stroke-width="${strokeW}" transform="rotate(${angle} 60 60)"/>`;
      }

      const html = `
        <div class="worksheet-question-item clock-item-container">
          <span class="q-num">${index}.</span>
          <svg class="clock-svg" width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#111111" stroke-width="2"/>
            <text x="60" y="24" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#111111">12</text>
            <text x="60" y="106" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#111111">6</text>
            <text x="100" y="64" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#111111">3</text>
            <text x="20" y="64" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#111111">9</text>
            ${ticks}
            <!-- Hour Hand -->
            <line x1="60" y1="60" x2="60" y2="35" stroke="#111111" stroke-width="3" stroke-linecap="round" transform="rotate(${hourAngle} 60 60)"/>
            <!-- Minute Hand -->
            <line x1="60" y1="60" x2="60" y2="20" stroke="#111111" stroke-width="2" stroke-linecap="round" transform="rotate(${minAngle} 60 60)"/>
            <circle cx="60" cy="60" r="3.5" fill="#111111"/>
          </svg>
          <div class="clock-write-line"></div>
        </div>
      `;

      return { id: `q-${index}`, rawText: `Clock ${answer}`, html, answer };
    },

    createComparisonQuestion(grade, index) {
      let val1, val2, label1, label2, answer;

      if (grade === '1') {
        const num1 = Math.floor(Math.random() * 50) + 1;
        const num2 = Math.floor(Math.random() * 50) + 1;
        label1 = `${num1}`;
        label2 = `${num2}`;
        val1 = num1;
        val2 = num2;
      } else if (grade === '2') {
        const o1 = Math.random() > 0.5 ? 'add' : 'sub';
        const o2 = Math.random() > 0.5 ? 'add' : 'sub';
        
        let n1_a = Math.floor(Math.random() * 20) + 5;
        let n1_b = Math.floor(Math.random() * 10) + 1;
        let n2_a = Math.floor(Math.random() * 20) + 5;
        let n2_b = Math.floor(Math.random() * 10) + 1;
        
        if (o1 === 'add') {
          val1 = n1_a + n1_b;
          label1 = `${n1_a} + ${n1_b}`;
        } else {
          val1 = Math.max(n1_a, n1_b) - Math.min(n1_a, n1_b);
          label1 = `${Math.max(n1_a, n1_b)} - ${Math.min(n1_a, n1_b)}`;
        }

        if (o2 === 'add') {
          val2 = n2_a + n2_b;
          label2 = `${n2_a} + ${n2_b}`;
        } else {
          val2 = Math.max(n2_a, n2_b) - Math.min(n2_a, n2_b);
          label2 = `${Math.max(n2_a, n2_b)} - ${Math.min(n2_a, n2_b)}`;
        }
      } else if (grade === '3') {
        const num1_a = Math.floor(Math.random() * 8) + 2;
        const num1_b = Math.floor(Math.random() * 9) + 2;
        val1 = num1_a * num1_b;
        label1 = `${num1_a} × ${num1_b}`;

        const num2_a = Math.floor(Math.random() * 50) + 10;
        val2 = num2_a;
        label2 = `${num2_a}`;
      } else if (grade === '4') {
        const num1_a = Math.floor(Math.random() * 20) + 10;
        const num1_b = Math.floor(Math.random() * 8) + 2;
        val1 = num1_a * num1_b;
        label1 = `${num1_a} × ${num1_b}`;

        const num2_a = Math.floor(Math.random() * 100) + 50;
        const num2_b = Math.floor(Math.random() * 50) + 10;
        val2 = num2_a + num2_b;
        label2 = `${num2_a} + ${num2_b}`;
      } else if (grade === '5') {
        const denoms = [2, 3, 4, 5, 6, 8];
        const d1 = denoms[Math.floor(Math.random() * denoms.length)];
        const d2 = denoms[Math.floor(Math.random() * denoms.length)];
        const n1 = Math.floor(Math.random() * (d1 - 1)) + 1;
        const n2 = Math.floor(Math.random() * (d2 - 1)) + 1;
        val1 = n1 / d1;
        val2 = n2 / d2;
        label1 = `<sup>${n1}</sup>/<sub>${d1}</sub>`;
        label2 = `<sup>${n2}</sup>/<sub>${d2}</sub>`;
      } else {
        if (Math.random() > 0.5) {
          const neg1 = -(Math.floor(Math.random() * 20) + 1);
          const neg2 = -(Math.floor(Math.random() * 20) + 1);
          val1 = neg1;
          val2 = neg2;
          label1 = `${neg1}`;
          label2 = `${neg2}`;
        } else {
          const dec = (Math.random() * 2).toFixed(1);
          const valDec = parseFloat(dec);
          const denoms = [2, 4, 5, 10];
          const d = denoms[Math.floor(Math.random() * denoms.length)];
          const n = Math.floor(Math.random() * (d * 2)) + 1;
          val1 = valDec;
          val2 = n / d;
          label1 = `${dec}`;
          label2 = `<sup>${n}</sup>/<sub>${d}</sub>`;
        }
      }

      if (val1 > val2) answer = '>';
      else if (val1 < val2) answer = '<';
      else answer = '=';

      const html = `
        <div class="worksheet-question-item">
          <span class="q-num">${index}.</span>
          <div class="math-horizontal-question" style="display:inline-flex; align-items:center; gap:16px;">
            <span style="font-size:18px;">${label1}</span>
            <span style="display:inline-block; width:34px; height:34px; border:2px solid var(--black); border-radius:4px; text-align:center; line-height:30px; font-weight:bold; font-size:20px; color:var(--primary); background-color:#fafafa; vertical-align:middle;" class="compare-box">
              <span class="reveal-answer compare-ans" style="display:none;">${answer}</span>
            </span>
            <span style="font-size:18px;">${label2}</span>
          </div>
        </div>
      `;

      return { id: `q-${index}`, rawText: `${label1} ${answer} ${label2}`, html, answer };
    },

    createWordProblemQuestion(grade, index) {
      const lang = app.state.lang || 'en';
      
      const namesEn = ['Anna', 'Bobby', 'Charlie', 'Daisy', 'Ethan', 'Fiona', 'George', 'Hannah'];
      const namesTh = ['ออม', 'บอย', 'ชมพู่', 'เดียร์', 'เอส', 'ฟ้า', 'เก่ง', 'หวาน'];
      const itemsEn = ['apples', 'oranges', 'stickers', 'pencils', 'books', 'crayons', 'marbles'];
      const itemsTh = ['แอปเปิ้ล', 'ส้ม', 'สติกเกอร์', 'ดินสอ', 'หนังสือ', 'สีเทียน', 'ลูกแก้ว'];

      const rName1 = (lang === 'th' ? namesTh : namesEn)[Math.floor(Math.random() * 8)];
      const rName2 = (lang === 'th' ? namesTh : namesEn)[Math.floor(Math.random() * 8)];
      const rItem = (lang === 'th' ? itemsTh : itemsEn)[Math.floor(Math.random() * 7)];

      let problemText = '';
      let answer = '';

      if (grade === '1' || grade === '2') {
        const n1 = Math.floor(Math.random() * 20) + 15;
        const n2 = Math.floor(Math.random() * 12) + 2;
        if (Math.random() > 0.5) {
          if (lang === 'th') {
            problemText = `${rName1} มี${rItem} ${n1} ชิ้น และได้รับจาก ${rName2} อีก ${n2} ชิ้น ตอนนี้ ${rName1} มี${rItem}ทั้งหมดกี่ชิ้น?`;
          } else {
            problemText = `${rName1} has ${n1} ${rItem}. ${rName2} gives them ${n2} more ${rItem}. How many ${rItem} does ${rName1} have in total?`;
          }
          answer = `${n1 + n2}`;
        } else {
          if (lang === 'th') {
            problemText = `${rName1} มี${rItem} ${n1} ชิ้น และแบ่งให้ ${rName2} ไป ${n2} ชิ้น ตอนนี้ ${rName1} เหลือ${rItem}กี่ชิ้น?`;
          } else {
            problemText = `${rName1} has ${n1} ${rItem}. They give ${n2} ${rItem} to ${rName2}. How many ${rItem} does ${rName1} have left?`;
          }
          answer = `${n1 - n2}`;
        }
      } else if (grade === '3' || grade === '4') {
        const n1 = Math.floor(Math.random() * 8) + 3;
        const n2 = Math.floor(Math.random() * 12) + 4;
        if (Math.random() > 0.5) {
          if (lang === 'th') {
            problemText = `${rName1} จัดเตรียมกล่องใส่${rItem}จำนวน ${n1} กล่อง แต่ละกล่องใส่${rItem}ไว้ ${n2} ชิ้น จะมี${rItem}ทั้งหมดกี่ชิ้น?`;
          } else {
            problemText = `${rName1} prepared ${n1} boxes of ${rItem}. Each box contains ${n2} ${rItem}. How many ${rItem} are there in total?`;
          }
          answer = `${n1 * n2}`;
        } else {
          const total = n1 * n2;
          if (lang === 'th') {
            problemText = `${rName1} ต้องการแบ่ง${rItem}จำนวน ${total} ชิ้น ให้แก่เด็กนักเรียน ${n1} คนเท่าๆ กัน นักเรียนจะได้${rItem}คนละกี่ชิ้น?`;
          } else {
            problemText = `${rName1} wants to share ${total} ${rItem} equally among ${n1} students. How many ${rItem} will each student receive?`;
          }
          answer = `${n2}`;
        }
      } else {
        if (Math.random() > 0.5) {
          const d = 12;
          const n1 = 2;
          const n2 = 5;
          if (lang === 'th') {
            problemText = `${rName1} ทานขนมปังไป <sup>${n1}</sup>/<sub>${d}</sub> ก้อน และ ${rName2} ทานไปอีก <sup>${n2}</sup>/<sub>${d}</sub> ก้อน ทั้งสองคนทานขนมปังรวมเป็นเศษส่วนเท่าใดของก้อน?`;
          } else {
            problemText = `${rName1} ate <sup>${n1}</sup>/<sub>${d}</sub> of a cake, and ${rName2} ate <sup>${n2}</sup>/<sub>${d}</sub> of the cake. What fraction of the cake did they eat in total?`;
          }
          const gcd = (a, b) => b ? gcd(b, a % b) : a;
          const sumN = n1 + n2;
          const divVal = gcd(sumN, d);
          answer = `${sumN / divVal}/${d / divVal}`;
        } else {
          const orig = [100, 200, 300, 500, 1000][Math.floor(Math.random() * 5)];
          const pct = [10, 20, 25, 50][Math.floor(Math.random() * 4)];
          const discount = (orig * pct) / 100;
          if (lang === 'th') {
            problemText = `หนังสือราคาปกติ ${orig} บาท ลดราคาพิเศษ ${pct}% ส่วนลดคิดเป็นเงินกี่บาท และราคาขายคือเท่าใด?`;
          } else {
            problemText = `A book costs $${orig}. It is on sale for ${pct}% off. What is the discount and the sale price?`;
          }
          answer = `Discount: $${discount}, Sale Price: $${orig - discount}`;
        }
      }

      const html = `
        <div class="word-problem-item" style="width:100%;">
          <div class="word-problem-text"><strong>Q${index}:</strong> ${problemText}</div>
          <div class="word-problem-workspace">
            <span class="word-problem-workspace-label">${lang === 'th' ? 'แสดงวิธีทำที่นี่' : 'Show your work here'}</span>
          </div>
        </div>
      `;

      return { id: `q-${index}`, rawText: problemText, html, answer };
    },

    createSingleMathEquation(op, grade, index) {
      let num1, num2, answer, html, rawText;
      
      if (grade === '1') {
        if (op === 'add') {
          num1 = Math.floor(Math.random() * 10) + 1;
          num2 = Math.floor(Math.random() * (19 - num1)) + 1;
          answer = num1 + num2;
          rawText = `${num1} + ${num2} = ?`;
          html = this.formatHorizontalMath(index, num1, '+', num2);
        } else {
          num1 = Math.floor(Math.random() * 15) + 5;
          num2 = Math.floor(Math.random() * num1) + 1;
          answer = num1 - num2;
          rawText = `${num1} - ${num2} = ?`;
          html = this.formatHorizontalMath(index, num1, '-', num2);
        }
      } 
      else if (grade === '2') {
        if (op === 'add') {
          const t1 = Math.floor(Math.random() * 5) + 1;
          const t2 = Math.floor(Math.random() * 4) + 1;
          const o1 = Math.floor(Math.random() * 5) + 0;
          const o2 = Math.floor(Math.random() * 4) + 0;
          num1 = t1 * 10 + o1;
          num2 = t2 * 10 + o2;
          answer = num1 + num2;
          rawText = `${num1} + ${num2}`;
          html = this.formatVerticalMath(index, num1, '+', num2);
        } else if (op === 'sub') {
          const t1 = Math.floor(Math.random() * 7) + 2;
          const t2 = Math.floor(Math.random() * t1) + 1;
          const o1 = Math.floor(Math.random() * 8) + 1;
          const o2 = Math.floor(Math.random() * o1) + 0;
          num1 = t1 * 10 + o1;
          num2 = t2 * 10 + o2;
          answer = num1 - num2;
          rawText = `${num1} - ${num2}`;
          html = this.formatVerticalMath(index, num1, '-', num2);
        } else {
          const tables = [2, 5, 10];
          num1 = tables[Math.floor(Math.random() * tables.length)];
          num2 = Math.floor(Math.random() * 10) + 1;
          answer = num1 * num2;
          rawText = `${num2} × ${num1}`;
          html = this.formatHorizontalMath(index, num2, '×', num1);
        }
      }
      else if (grade === '3') {
        if (op === 'add') {
          num1 = Math.floor(Math.random() * 700) + 100;
          num2 = Math.floor(Math.random() * 700) + 100;
          answer = num1 + num2;
          html = this.formatVerticalMath(index, num1, '+', num2);
        } else if (op === 'sub') {
          num1 = Math.floor(Math.random() * 800) + 200;
          num2 = Math.floor(Math.random() * (num1 - 50)) + 10;
          answer = num1 - num2;
          html = this.formatVerticalMath(index, num1, '-', num2);
        } else if (op === 'mul') {
          num1 = Math.floor(Math.random() * 9) + 2;
          num2 = Math.floor(Math.random() * 9) + 2;
          answer = num1 * num2;
          html = this.formatHorizontalMath(index, num1, '×', num2);
        } else {
          num2 = Math.floor(Math.random() * 8) + 2;
          answer = Math.floor(Math.random() * 9) + 2;
          num1 = num2 * answer;
          html = this.formatHorizontalMath(index, num1, '÷', num2);
        }
        rawText = `Q${index} Math`;
      }
      else if (grade === '4') {
        if (op === 'add' || op === 'sub') {
          num1 = Math.floor(Math.random() * 8000) + 1000;
          num2 = Math.floor(Math.random() * 8000) + 1000;
          if (op === 'add') {
            answer = num1 + num2;
            html = this.formatVerticalMath(index, num1, '+', num2);
          } else {
            const max = Math.max(num1, num2);
            const min = Math.min(num1, num2);
            answer = max - min;
            html = this.formatVerticalMath(index, max, '-', min);
          }
        } else if (op === 'mul') {
          num1 = Math.floor(Math.random() * 40) + 11;
          num2 = Math.floor(Math.random() * 9) + 2;
          answer = num1 * num2;
          html = this.formatVerticalMath(index, num1, '×', num2);
        } else {
          num2 = Math.floor(Math.random() * 8) + 2;
          num1 = (Math.floor(Math.random() * 50) + 10) * num2;
          answer = num1 / num2;
          html = this.formatHorizontalMath(index, num1, '÷', num2);
        }
        rawText = `Q${index} Grade 4`;
      }
      else if (grade === '5') {
        if (op === 'add' || op === 'sub') {
          num1 = (Math.random() * 20).toFixed(2);
          num2 = (Math.random() * 10).toFixed(2);
          const float1 = parseFloat(num1);
          const float2 = parseFloat(num2);
          if (op === 'add') {
            answer = (float1 + float2).toFixed(2);
            html = this.formatHorizontalMath(index, num1, '+', num2);
          } else {
            answer = (float1 + 10 - float2).toFixed(2);
            html = this.formatHorizontalMath(index, (float1 + 10).toFixed(2), '-', num2);
          }
        } else if (op === 'mul' || op === 'div') {
          const denominators = [2, 3, 4, 5, 6, 8];
          const d1 = denominators[Math.floor(Math.random() * denominators.length)];
          let d2 = denominators[Math.floor(Math.random() * denominators.length)];
          const n1 = Math.floor(Math.random() * (d1 - 1)) + 1;
          const n2 = Math.floor(Math.random() * (d2 - 1)) + 1;
          
          if (op === 'mul') {
            html = `
              <div class="worksheet-question-item">
                <span class="q-num">${index}.</span>
                <div class="math-horizontal-question">
                  <span class="fraction"><sup>${n1}</sup>/<sub>${d1}</sub></span>
                  <span>+</span>
                  <span class="fraction"><sup>${n2}</sup>/<sub>${d2}</sub></span>
                  <span>=</span>
                  <span class="math-inline-blank"></span>
                </div>
              </div>
            `;
            const ansN = n1 * d2 + n2 * d1;
            const ansD = d1 * d2;
            answer = reduceFraction(ansN, ansD);
          } else {
            html = `
              <div class="worksheet-question-item">
                <span class="q-num">${index}.</span>
                <div class="math-horizontal-question">
                  <span>1</span>
                  <span>-</span>
                  <span class="fraction"><sup>${n1}</sup>/<sub>${d1}</sub></span>
                  <span>=</span>
                  <span class="math-inline-blank"></span>
                </div>
              </div>
            `;
            answer = reduceFraction(d1 - n1, d1);
          }
        }
        rawText = `Q${index} Grade 5`;
      }
      else {
        if (Math.random() > 0.5) {
          const x = Math.floor(Math.random() * 8) + 2;
          const a = Math.floor(Math.random() * 5) + 2;
          const b = Math.floor(Math.random() * 15) + 1;
          const c = a * x + b;
          
          html = `
            <div class="worksheet-question-item">
              <span class="q-num">${index}.</span>
              <div class="math-horizontal-question">
                <span>Solve for x:</span>
                <span style="font-family:monospace; font-size:18px;">${a}x + ${b} = ${c}</span>
                <span style="margin-left: 20px;">x = _________</span>
              </div>
            </div>
          `;
          answer = `x = ${x}`;
        } else {
          const a = Math.floor(Math.random() * 5) + 2;
          const b = Math.floor(Math.random() * 6) + 1;
          const c = Math.floor(Math.random() * 5) + 2;
          const d = Math.floor(Math.random() * 10) + 1;
          answer = a * (b + c) - d;
          
          html = `
            <div class="worksheet-question-item">
              <span class="q-num">${index}.</span>
              <div class="math-horizontal-question">
                <span>${a} × (${b} + ${c}) - ${d} =</span>
                <span class="math-inline-blank"></span>
              </div>
            </div>
          `;
        }
        rawText = `Q${index} Grade 6`;
      }

      return { id: `q-${index}`, rawText, html, answer };
    },

    formatHorizontalMath(index, n1, op, n2) {
      return `
        <div class="worksheet-question-item">
          <span class="q-num">${index}.</span>
          <div class="math-horizontal-question">
            <span>${n1}</span>
            <span>${op}</span>
            <span>${n2}</span>
            <span>=</span>
            <span class="math-inline-blank"></span>
          </div>
        </div>
      `;
    },

    formatVerticalMath(index, n1, op, n2) {
      return `
        <div class="worksheet-question-item">
          <span class="q-num">${index}.</span>
          <div class="math-arithmetic-vertical">
            <div>${n1}</div>
            <div class="op-row"><span class="math-op-sign">${op}</span>${n2}</div>
            <div class="math-blank-result"></div>
          </div>
        </div>
      `;
    },

    generateMatchingWorksheet(subject, list) {
      const isEnglishThai = subject === 'vocab' && document.getElementById('ws-vocab-translation')?.value === 'en-th';
      const lang = app.state.lang || 'en';

      const words = list.map((item, index) => {
        let leftText = item.word;
        if (subject === 'science' || subject === 'social') {
          leftText = lang === 'th' ? (item.th || item.word) : item.word;
        }

        let rightText = item.def;
        if (subject === 'vocab' && isEnglishThai) {
          rightText = item.th;
        } else if (subject === 'thai') {
          rightText = item.def;
        }

        return {
          id: index,
          word: leftText,
          def: rightText
        };
      });

      const shuffledDefs = [...words].sort(() => Math.random() - 0.5);
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      
      const labeledDefs = shuffledDefs.map((defItem, index) => {
        return {
          letter: letters[index] || `A${index}`,
          defText: defItem.def,
          wordMatch: defItem.word
        };
      });

      this.currentWorksheet.shuffledVocab = {
        words: words,
        definitions: labeledDefs
      };

      words.forEach((item, index) => {
        const matched = labeledDefs.find(ld => ld.wordMatch === item.word);
        const letterCode = matched ? matched.letter : '?';

        this.currentWorksheet.questions.push({
          id: `vocab-${index}`,
          word: item.word,
          answer: `${index + 1} = ${letterCode} (${item.word})`
        });
      });
    },

    generateWordSearchWorksheet(list, lang) {
      const size = list.length > 10 ? 15 : 12;
      const grid = Array(size).fill(null).map(() => Array(size).fill(''));
      const placedWords = [];
      const cellAnswers = Array(size).fill(null).map(() => Array(size).fill(false));

      // Clean words for placement
      const cleanedWords = list.map(item => {
        const w = item.word.toUpperCase().replace(/\s+/g, '');
        return { original: item.word, clean: w };
      });

      cleanedWords.forEach(wordObj => {
        const word = wordObj.clean;
        let placed = false;
        let attempts = 0;

        while (!placed && attempts < 100) {
          attempts++;
          const row = Math.floor(Math.random() * size);
          const col = Math.floor(Math.random() * size);
          
          const directions = [
            [0, 1],   // right
            [1, 0],   // down
            [1, 1],   // down-right
            [-1, 1]   // up-right
          ];
          const dir = directions[Math.floor(Math.random() * directions.length)];
          const dRow = dir[0];
          const dCol = dir[1];

          let fits = true;
          for (let i = 0; i < word.length; i++) {
            const r = row + i * dRow;
            const c = col + i * dCol;
            if (r < 0 || r >= size || c < 0 || c >= size) {
              fits = false;
              break;
            }
            if (grid[r][c] !== '' && grid[r][c] !== word[i]) {
              fits = false;
              break;
            }
          }

          if (fits) {
            for (let i = 0; i < word.length; i++) {
              const r = row + i * dRow;
              const c = col + i * dCol;
              grid[r][c] = word[i];
              cellAnswers[r][c] = true;
            }
            placedWords.push(wordObj.original);
            placed = true;
          }
        }
      });

      // Fill remaining cells with random letters
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const thaiConsonants = 'กขคงจฉชซญดตถทธนบปผฝพฟมยรลวสหอฮ';

      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === '') {
            if (lang === 'th') {
              grid[r][c] = thaiConsonants[Math.floor(Math.random() * thaiConsonants.length)];
            } else {
              grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
            }
          }
        }
      }

      this.currentWorksheet.wordsearchData = {
        size,
        grid,
        cellAnswers,
        words: list.map(item => item.word)
      };

      list.forEach((item, index) => {
        this.currentWorksheet.questions.push({
          id: `ws-${index}`,
          word: item.word,
          answer: item.word
        });
      });
    },

    generateSentencesWorksheet(list) {
      list.forEach((item, index) => {
        this.currentWorksheet.questions.push({
          id: `sent-${index}`,
          word: item.word,
          answer: `Sentence for: ${item.word}`
        });
      });
    },

    generateHandwritingWorksheet(count) {
      const typeSelect = document.getElementById('ws-handwriting-type');
      const type = typeSelect ? typeSelect.value : 'english-az';
      
      let items = [];
      if (type === 'english-az') {
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (let i = 0; i < count; i++) {
          const idx = i % 26;
          const letter = alphabet[idx];
          items.push({ label: `${letter} ${letter.toLowerCase()}`, trace: `${letter}${letter.toLowerCase()} ` });
        }
      } else if (type === 'thai-koho') {
        const consonants = ['ก', 'ข', 'ฃ', 'ค', 'ฅ', 'ฆ', 'ง', 'จ', 'ฉ', 'ช', 'ซ', 'ฌ', 'ญ', 'ฎ', 'ฏ', 'ฐ', 'ฑ', 'ฒ', 'ณ', 'ด', 'ต', 'ถ', 'ท', 'ธ', 'น', 'บ', 'ป', 'ผ', 'ฝ', 'พ', 'ฟ', 'ภ', 'ม', 'ย', 'ร', 'ล', 'ว', 'ศ', 'ษ', 'ส', 'ห', 'ฬ', 'อ', 'ฮ'];
        for (let i = 0; i < count; i++) {
          const idx = i % consonants.length;
          const letter = consonants[idx];
          items.push({ label: letter, trace: `${letter} ` });
        }
      } else {
        const customTraceInput = document.getElementById('ws-custom-trace');
        const text = customTraceInput ? customTraceInput.value.trim() : "";
        let customWords = text.split(',').map(w => w.trim()).filter(w => w.length > 0);
        if (customWords.length === 0) {
          customWords = ['hello', 'school', 'teacher'];
        }
        for (let i = 0; i < count; i++) {
          const word = customWords[i % customWords.length];
          items.push({ label: word, trace: `${word} ` });
        }
      }

      this.currentWorksheet.handwritingData = items;
    },

    renderWorksheetPrintView() {
      const printTitle = document.getElementById('print-sheet-title');
      const printSub = document.getElementById('print-sheet-sub');
      const bodyEl = document.getElementById('print-sheet-body');
      const answersEl = document.getElementById('print-sheet-answers-body');

      if (!printTitle || !printSub || !bodyEl || !answersEl) return;

      printTitle.innerText = this.currentWorksheet.title;
      
      const activeClass = app.getActiveClass();
      const className = activeClass ? activeClass.name : 'All Classes';
      
      const lang = app.state.lang || 'en';
      const dateStr = new Date().toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-US');
      
      printSub.innerText = lang === 'th' 
        ? `${className} | วันที่จัดสร้าง: ${dateStr}` 
        : `${className} | Generated: ${dateStr}`;

      bodyEl.innerHTML = '';
      answersEl.innerHTML = '';

      // Apply Columns & Font sizes dynamically
      const printArea = document.getElementById('worksheet-print-area');
      if (printArea) {
        const columnsSelect = document.getElementById('ws-columns');
        const fontSizeSelect = document.getElementById('ws-font-size');
        const colsVal = columnsSelect ? columnsSelect.value : '2';
        const fontVal = fontSizeSelect ? fontSizeSelect.value : 'normal';

        printArea.classList.remove('cols-1', 'cols-2', 'cols-3', 'font-normal', 'font-large', 'font-xlarge');
        printArea.classList.add(`cols-${colsVal}`, `font-${fontVal}`);
      }

      // Sync custom instructions from control
      const printInstructions = document.getElementById('print-sheet-instructions');
      const instructionsInput = document.getElementById('ws-instructions-input');
      if (printInstructions && instructionsInput) {
        printInstructions.innerText = instructionsInput.value;
      }

      const subject = this.currentWorksheet.subject;

      if (subject === 'math') {
        const grid = document.createElement('div');
        grid.className = 'worksheet-grid';
        
        this.currentWorksheet.questions.forEach((q, idx) => {
          grid.innerHTML += q.html;
          const ansItem = document.createElement('div');
          ansItem.innerHTML = `<strong>${idx + 1}:</strong> <span class="reveal-answer">${q.answer}</span>`;
          answersEl.appendChild(ansItem);
        });
        bodyEl.appendChild(grid);
      } 
      else if (subject === 'handwriting') {
        const container = document.createElement('div');
        container.className = 'handwriting-container';

        this.currentWorksheet.handwritingData.forEach(item => {
          // repeat tracing text to fill line
          let repeatCount = 8;
          if (item.label.length > 5) repeatCount = 4;
          if (item.label.length > 10) repeatCount = 2;
          const repeatStr = item.trace.repeat(repeatCount);

          container.innerHTML += `
            <div class="handwriting-item">
              <div style="display:flex; align-items:baseline; justify-content:space-between; width:100%; margin-bottom:5px;">
                <span style="font-family:'Outfit', sans-serif; font-size:26px; font-weight:bold; color:var(--black);">${escapeHTML(item.label)}</span>
                <span style="font-family:monospace; font-size:24px; color:#cccccc; letter-spacing:14px; user-select:none;">${escapeHTML(repeatStr)}</span>
              </div>
              <div class="handwriting-line-guide"></div>
            </div>
          `;
        });

        bodyEl.appendChild(container);

        const ansItem = document.createElement('div');
        ansItem.innerHTML = `<em>${lang === 'th' ? 'การคัดลายมือไม่มีเฉลยวิเคราะห์' : 'Handwriting sheet does not require answer key.'}</em>`;
        answersEl.appendChild(ansItem);
      }
      else {
        // vocab, thai, science, social
        const layoutSelect = subject === 'vocab' 
          ? document.getElementById('ws-vocab-layout') 
          : document.getElementById('ws-general-layout');
        const layout = layoutSelect ? layoutSelect.value : 'match';

        if (layout === 'match') {
          const vocabData = this.currentWorksheet.shuffledVocab;
          if (!vocabData) return;

          const splitLayout = document.createElement('div');
          splitLayout.className = 'vocab-layout-split';

          const leftCol = document.createElement('div');
          leftCol.className = 'vocab-column';
          vocabData.words.forEach((item, index) => {
            leftCol.innerHTML += `
              <div class="vocab-word-item">
                <span class="vocab-letter-box"></span>
                <span>${index + 1}. <strong>${escapeHTML(item.word)}</strong></span>
              </div>
            `;
          });

          const rightCol = document.createElement('div');
          rightCol.className = 'vocab-column';
          vocabData.definitions.forEach((defObj) => {
            rightCol.innerHTML += `
              <div class="vocab-definition-item">
                <span class="vocab-letter-indicator">${defObj.letter}.</span>
                <span>${escapeHTML(defObj.defText)}</span>
              </div>
            `;
          });

          splitLayout.appendChild(leftCol);
          splitLayout.appendChild(rightCol);
          bodyEl.appendChild(splitLayout);

          this.currentWorksheet.questions.forEach((q, idx) => {
            const ansItem = document.createElement('div');
            ansItem.innerHTML = `<strong>${idx + 1}:</strong> <span class="reveal-answer">${q.answer}</span>`;
            answersEl.appendChild(ansItem);
          });
        } 
        else if (layout === 'wordsearch') {
          const wsData = this.currentWorksheet.wordsearchData;
          if (!wsData) return;

          const container = document.createElement('div');
          container.className = 'wordsearch-container';

          const gridEl = document.createElement('div');
          gridEl.className = 'wordsearch-grid';
          gridEl.style.gridTemplateColumns = `repeat(${wsData.size}, 1fr)`;
          gridEl.style.width = 'fit-content';
          gridEl.style.margin = '0 auto';

          for (let r = 0; r < wsData.size; r++) {
            for (let c = 0; c < wsData.size; c++) {
              const cell = document.createElement('div');
              cell.className = 'ws-grid-cell';
              cell.innerText = wsData.grid[r][c];
              gridEl.appendChild(cell);
            }
          }

          const bankEl = document.createElement('div');
          bankEl.className = 'wordsearch-bank';
          bankEl.innerHTML = `<div class="wordsearch-bank-title">${lang === 'th' ? 'รายการคำค้นหา' : 'Word Search Bank'}</div>`;
          
          wsData.words.forEach(word => {
            bankEl.innerHTML += `<span class="wordsearch-bank-word">${escapeHTML(word)}</span>`;
          });

          container.appendChild(gridEl);
          container.appendChild(bankEl);
          bodyEl.appendChild(container);

          // Render Answer Key with active highlights
          const ansGridEl = document.createElement('div');
          ansGridEl.className = 'wordsearch-grid';
          ansGridEl.style.gridTemplateColumns = `repeat(${wsData.size}, 1fr)`;
          ansGridEl.style.width = 'fit-content';
          ansGridEl.style.margin = '10px auto';

          for (let r = 0; r < wsData.size; r++) {
            for (let c = 0; c < wsData.size; c++) {
              const cell = document.createElement('div');
              cell.className = 'ws-grid-cell';
              cell.innerText = wsData.grid[r][c];
              if (wsData.cellAnswers[r][c]) {
                cell.classList.add('ws-grid-letter-active');
              }
              ansGridEl.appendChild(cell);
            }
          }
          answersEl.appendChild(ansGridEl);
        }
        else if (layout === 'sentences') {
          const container = document.createElement('div');
          container.className = 'sentences-linelist';

          this.currentWorksheet.questions.forEach((q, index) => {
            container.innerHTML += `
              <div class="sentence-prompt-item">
                <span>${index + 1}. ${lang === 'th' ? 'แต่งประโยคจากคำว่า' : 'Write a sentence using the word'}: <strong>${escapeHTML(q.word)}</strong></span>
                <div class="sentence-prompt-line"></div>
              </div>
            `;
          });

          bodyEl.appendChild(container);

          const ansItem = document.createElement('div');
          ansItem.innerHTML = `<em>${lang === 'th' ? 'กิจกรรมแต่งประโยคไม่มีเฉลยวิเคราะห์' : 'Sentence prompts do not require answer key.'}</em>`;
          answersEl.appendChild(ansItem);
        }
      }
    }
  };

  function reduceFraction(numerator, denominator) {
    let gcd = function(a, b) {
      return b ? gcd(b, a % b) : a;
    };
    let divisor = gcd(numerator, denominator);
    let finalN = numerator / divisor;
    let finalD = denominator / divisor;
    
    if (finalD === 1) return `${finalN}`;
    
    if (finalN > finalD) {
      const whole = Math.floor(finalN / finalD);
      const rem = finalN % finalD;
      return `${whole} ${rem}/${finalD}`;
    }
    
    return `${finalN}/${finalD}`;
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

  window.worksheetModule = worksheetModule;
}
