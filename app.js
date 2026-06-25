const data = {
  ms: {
    title: "Katalog Prompt Kakitangan Awam",
    subtitle: "Salin dan tampal prompt ini ke dalam Gemini atau Claude untuk memudahkan tugasan harian anda.",
    btnCopy: "Salin",
    toastSuccess: "Prompt berjaya disalin!",
    footerText: "Aplikasi ini dijana oleh",
    tabCatalog: "Katalog Prompt",
    tabTutorial: "Tutorial & Tips",
    tutorialContent: `
      <h2>Bagaimana Menggunakan Gemini / Claude dengan Efektif?</h2>
      <p>Sebagai penjawat awam, kecerdasan buatan (AI) dapat membantu menjimatkan masa anda dalam menyiapkan draf dokumen, laporan, dan e-mel. Untuk mendapatkan jawapan yang paling tepat, anda perlu menggunakan teknik <strong>Prompt Engineering</strong> (Kejuruteraan Prompt).</p>
      
      <h3>Formula Prompt yang Efektif: (P.T.K.F)</h3>
      <div class="formula-box">
        <p><strong>1. Persona (Peranan)</strong>: Beritahu AI siapa dia. <em>Contoh: "Bertindak sebagai Pegawai Tadbir Diplomatik yang berpengalaman..."</em></p>
        <p><strong>2. Tugasan (Task)</strong>: Nyatakan dengan jelas apa yang perlu dibuat. <em>Contoh: "...tuliskan satu draf e-mel jemputan mesyuarat..."</em></p>
        <p><strong>3. Konteks (Context)</strong>: Berikan maklumat latar belakang. <em>Contoh: "...kepada Jabatan Kesihatan mengenai isu denggi di kawasan X..."</em></p>
        <p><strong>4. Format (Format)</strong>: Nyatakan bentuk jawapan yang dimahukan. <em>Contoh: "...dalam format surat rasmi kerajaan, gunakan senarai bernombor (bullet points)."</em></p>
      </div>

      <h3>Tips Tambahan:</h3>
      <ul>
        <li><strong>Jangan kongsi maklumat terperingkat:</strong> Jangan masukkan sebarang data peribadi yang sensitif, nama sebenar, atau dokumen Rahsia Kerajaan ke dalam AI. Gantikan dengan <em>[Nama Pihak]</em> atau <em>[Isu Rahsia]</em>.</li>
        <li><strong>Perbaiki Jawapan:</strong> Jika jawapan pertama kurang tepat, minta AI perbaiki. <em>Contoh: "Tolong jadikan ayat di atas lebih rasmi dan sopan."</em></li>
      </ul>
    `,
    checklistTitle: "Checklist Prompt Berkesan",
    checklist: [
      "Adakah saya telah nyatakan PERANAN yang jelas?",
      "Adakah ARAHAN saya spesifik dan tidak kabur?",
      "Adakah saya menyertakan KONTEKS atau latar belakang isu?",
      "Adakah saya meminta FORMAT output tertentu (contoh: jadual, e-mel, rumusan)?",
      "PENTING: Adakah saya telah membuang SEMUA maklumat SULIT / RAHSIA kerajaan?"
    ],
    categories: {
      semua: "Semua",
      emel: "E-mel Rasmi & Memo",
      aduan: "Aduan Awam",
      mesyuarat: "Minit Mesyuarat",
      laporan: "Laporan & Kertas Kerja",
      ucapan: "Teks Ucapan",
      terjemahan: "Terjemahan & Semakan",
      acara: "Acara & Hebahan"
    },
    prompts: [
      {
        category: "emel",
        title: "Memohon Maklumat Rasmi",
        text: "Sebagai seorang pegawai kerajaan, tuliskan draf e-mel rasmi kepada [Nama Jabatan/Agensi] untuk memohon maklumat lanjut mengenai [Isu/Projek]. Gunakan format surat rasmi kerajaan dengan nada yang profesional, sopan, dan jelas. Nyatakan tarikh akhir maklum balas yang diperlukan pada [Tarikh]."
      },
      {
        category: "emel",
        title: "Memo Dalaman Arahan Tugas",
        text: "Bantu saya tuliskan memo dalaman kepada semua kakitangan di [Nama Unit/Bahagian] mengenai arahan [Tujuan Arahan, cth: penjimatan elektrik di pejabat]. Senaraikan 3 hingga 4 tindakan utama yang perlu diambil oleh setiap kakitangan. Gunakan nada arahan yang tegas namun mesra."
      },
      {
        category: "aduan",
        title: "Membalas Aduan Kelewatan",
        text: "Sila drafkan e-mel balasan kepada aduan orang awam mengenai kelewatan proses kelulusan permohonan [Nama Permohonan]. Mulakan dengan permohonan maaf atas kesulitan yang berlaku, terangkan secara ringkas sebab kelewatan (kerana lambakan permohonan), dan yakinkan pengadu bahawa tindakan segera sedang diambil."
      },
      {
        category: "aduan",
        title: "Maklum Balas Maklumat Tidak Lengkap",
        text: "Tuliskan e-mel balasan rasmi kepada pelanggan yang memaklumkan bahawa permohonan mereka untuk [Jenis Permohonan] tidak dapat diproses kerana dokumen sokongan tidak lengkap. Senaraikan dokumen yang tertinggal iaitu [Senarai Dokumen], dan berikan tempoh 7 hari bekerja untuk menghantar dokumen tersebut."
      },
      {
        category: "mesyuarat",
        title: "Merumuskan Minit Mesyuarat",
        text: "Berikut adalah nota perbincangan rawak semasa mesyuarat [Nama Mesyuarat]:\n[Tampal nota di sini]\n\nTolong susun dan ringkaskan nota ini menjadi format Minit Mesyuarat yang rasmi. Bahagikan kepada: 1. Keputusan yang dibuat, dan 2. Tindakan Susulan (nyatakan siapa yang bertanggungjawab jika ada)."
      },
      {
        category: "mesyuarat",
        title: "Jemputan Mesyuarat Rasmi",
        text: "Tuliskan e-mel jemputan memanggil mesyuarat rasmi mengenai [Agenda Utama]. Mesyuarat akan diadakan pada [Tarikh] jam [Masa] bertempat di [Lokasi/Pautan Dalam Talian]. Minta mereka mengesahkan kehadiran sebelum [Tarikh Sah]."
      },
      {
        category: "laporan",
        title: "Rangka Kertas Kerja Cadangan",
        text: "Bantu saya bina satu rangka (outline) untuk kertas kerja permohonan bajet bagi projek [Nama Projek]. Kertas kerja ini perlu mengandungi: Pengenalan, Objektif, Justifikasi, Implikasi Kewangan, dan Penutup. Huraikan serba sedikit poin penting bagi setiap bahagian untuk panduan saya menulis."
      },
      {
        category: "laporan",
        title: "Ringkasan Eksekutif Laporan",
        text: "Sila baca draf laporan di bawah dan hasilkan satu 'Ringkasan Eksekutif' sepanjang tidak lebih dari 200 patah perkataan. Ringkasan mesti padat dan merangkumi latar belakang, dapatan utama, dan cadangan penyelesaian.\n\n[Tampal teks laporan di sini]"
      },
      {
        category: "ucapan",
        title: "Ucapan Perasmian Program",
        text: "Tuliskan draf teks ucapan untuk [Jawatan VIP, cth: Ketua Pengarah] sempena majlis perasmian program [Nama Program]. Teks perlulah berdurasi sekitar 5 minit bacaan, mengandungi pantun pembuka dan penutup, dan menekankan aspirasi [Cth: Malaysia Madani] serta ucapan tahniah kepada jawatankuasa penganjur."
      },
      {
        category: "terjemahan",
        title: "Terjemahan Surat Rasmi (BM ke BI)",
        text: "Tolong terjemahkan teks surat rasmi bahasa Melayu di bawah kepada Bahasa Inggeris (British English). Pastikan lenggok bahasa yang digunakan sesuai untuk komunikasi rasmi kerajaan (Government-to-Business G2B komunikasi).\n\n[Tampal teks di sini]"
      },
      {
        category: "terjemahan",
        title: "Semakan Tatabahasa (Proofreading)",
        text: "Sila semak teks laporan di bawah dari segi ejaan, tatabahasa, dan struktur ayat mengikut format laras bahasa rasmi kerajaan Malaysia (Bahasa Melayu standard). Kekalkan makna asal tetapi betulkan sebarang kesalahan struktur.\n\n[Tampal teks di sini]"
      },
      {
        category: "acara",
        title: "Kapsyen Media Sosial Jabatan",
        text: "Sediakan 3 pilihan kapsyen untuk dimuat naik ke laman Facebook dan Instagram rasmi jabatan mengenai [Aktiviti/Hebahan, cth: Hari Bertemu Pelanggan]. Gunakan gaya bahasa yang mudah difahami oleh rakyat, mesra, tidak terlalu meleret, dan sertakan tanda pagar (hashtag) yang relevan."
      }
    ]
  },
  en: {
    title: "Civil Servant Prompt Catalog",
    subtitle: "Copy and paste these prompts into Gemini or Claude to streamline your daily tasks.",
    btnCopy: "Copy",
    toastSuccess: "Prompt copied successfully!",
    footerText: "This app is generated by",
    tabCatalog: "Prompt Catalog",
    tabTutorial: "Tutorial & Tips",
    tutorialContent: `
      <h2>How to Use Gemini / Claude Effectively?</h2>
      <p>As a civil servant, Artificial Intelligence (AI) can help save your time in drafting documents, reports, and emails. To get the most accurate answers, you should utilize <strong>Prompt Engineering</strong>.</p>
      
      <h3>Effective Prompt Formula: (P.T.C.F)</h3>
      <div class="formula-box">
        <p><strong>1. Persona (Role)</strong>: Tell the AI who it is. <em>Example: "Act as an experienced Diplomatic and Administrative Officer..."</em></p>
        <p><strong>2. Task</strong>: Clearly state what needs to be done. <em>Example: "...write a draft meeting invitation email..."</em></p>
        <p><strong>3. Context</strong>: Provide background information. <em>Example: "...to the Health Department regarding the dengue issue in area X..."</em></p>
        <p><strong>4. Format</strong>: Specify the desired format of the answer. <em>Example: "...in a formal government letter format, use bullet points."</em></p>
      </div>

      <h3>Additional Tips:</h3>
      <ul>
        <li><strong>Do not share classified information:</strong> Never input sensitive personal data, real names, or Government Secret documents into the AI. Replace them with <em>[Party Name]</em> or <em>[Secret Issue]</em>.</li>
        <li><strong>Refine the Output:</strong> If the first answer isn't perfect, ask the AI to revise it. <em>Example: "Please make the tone of the email above more formal and polite."</em></li>
      </ul>
    `,
    checklistTitle: "Effective Prompt Checklist",
    checklist: [
      "Did I specify a clear PERSONA/ROLE?",
      "Is my INSTRUCTION specific and unambiguous?",
      "Did I include the CONTEXT or background of the issue?",
      "Did I request a specific output FORMAT (e.g., table, email, summary)?",
      "IMPORTANT: Have I removed ALL CONFIDENTIAL / SECRET government information?"
    ],
    categories: {
      semua: "All",
      emel: "Official Emails & Memos",
      aduan: "Public Complaints",
      mesyuarat: "Meeting Minutes",
      laporan: "Reports & Proposals",
      ucapan: "Speeches",
      terjemahan: "Translation & Proofreading",
      acara: "Events & Announcements"
    },
    prompts: [
      {
        category: "emel",
        title: "Requesting Official Information",
        text: "As a government officer, write an official email draft to [Department/Agency Name] requesting further information regarding [Issue/Project]. Use a formal, professional, and clear tone. State the required deadline for feedback by [Date]."
      },
      {
        category: "emel",
        title: "Internal Directive Memo",
        text: "Help me write an internal memo to all staff in [Unit/Division Name] regarding the directive for [Purpose, e.g., electricity saving in the office]. List 3 to 4 key actions to be taken by every staff member. Use a firm but friendly directive tone."
      },
      {
        category: "aduan",
        title: "Replying to Delayed Service Complaint",
        text: "Draft a reply email to a public complaint regarding the delay in the approval process for [Application Name]. Begin with an apology for the inconvenience, briefly explain the reason for the delay (e.g., high volume of applications), and reassure the complainant that immediate action is being taken."
      },
      {
        category: "aduan",
        title: "Feedback on Incomplete Documents",
        text: "Write an official reply email to a client informing them that their application for [Application Type] cannot be processed due to incomplete supporting documents. List the missing documents as [List of Documents], and give them 7 working days to submit the documents."
      },
      {
        category: "mesyuarat",
        title: "Summarizing Meeting Minutes",
        text: "Here are some random discussion notes from the [Meeting Name] meeting:\n[Paste notes here]\n\nPlease organize and summarize these notes into a formal Meeting Minutes format. Divide it into: 1. Decisions made, and 2. Follow-up Actions (state who is responsible if applicable)."
      },
      {
        category: "mesyuarat",
        title: "Official Meeting Invitation",
        text: "Write an invitation email calling for an official meeting regarding [Main Agenda]. The meeting will be held on [Date] at [Time] located at [Location/Online Link]. Ask them to confirm their attendance by [RSVP Date]."
      },
      {
        category: "laporan",
        title: "Proposal Paper Outline",
        text: "Help me build an outline for a budget proposal paper for [Project Name]. The paper needs to contain: Introduction, Objectives, Justifications, Financial Implications, and Conclusion. Briefly elaborate on the key points for each section to guide my writing."
      },
      {
        category: "laporan",
        title: "Report Executive Summary",
        text: "Please read the report draft below and produce an 'Executive Summary' of no more than 200 words. The summary must be concise and cover the background, key findings, and proposed solutions.\n\n[Paste report text here]"
      },
      {
        category: "ucapan",
        title: "Program Officiating Speech",
        text: "Write a draft speech text for [VIP Title, e.g., Director General] in conjunction with the officiating ceremony of [Program Name]. The text should be around 5 minutes of reading time, contain opening and closing pantuns (traditional poems), and emphasize the aspirations of [e.g., Malaysia Madani] as well as congratulations to the organizing committee."
      },
      {
        category: "terjemahan",
        title: "Official Letter Translation (BM to EN)",
        text: "Please translate the Malay official letter text below into English (British English). Ensure the language style used is suitable for official government communication (Government-to-Business G2B communication).\n\n[Paste text here]"
      },
      {
        category: "terjemahan",
        title: "Grammar Checking (Proofreading)",
        text: "Please review the report text below in terms of spelling, grammar, and sentence structure according to the official language format of the Malaysian government. Retain the original meaning but correct any structural errors.\n\n[Paste text here]"
      },
      {
        category: "acara",
        title: "Department Social Media Captions",
        text: "Provide 3 caption options to be uploaded to the department's official Facebook and Instagram pages regarding [Activity/Announcement, e.g., Meet the Client Day]. Use a tone that is easily understood by the public, friendly, not too lengthy, and include relevant hashtags."
      }
    ]
  }
};

let currentLang = 'ms';
let currentCategory = 'semua';
let currentTab = 'catalog';

const els = {
  btnMs: document.getElementById('btn-ms'),
  btnEn: document.getElementById('btn-en'),
  title: document.getElementById('app-title'),
  subtitle: document.getElementById('app-subtitle'),
  categories: document.getElementById('categories'),
  grid: document.getElementById('prompt-grid'),
  toast: document.getElementById('toast'),
  footerText: document.getElementById('footer-text'),
  
  // Tabs
  tabCatalogBtn: document.getElementById('tab-catalog'),
  tabTutorialBtn: document.getElementById('tab-tutorial'),
  viewCatalog: document.getElementById('view-catalog'),
  viewTutorial: document.getElementById('view-tutorial'),
  
  // Tutorial
  tutorialContent: document.getElementById('tutorial-content'),
  checklistTitle: document.getElementById('checklist-title'),
  checklistItems: document.getElementById('checklist-items')
};

// SVG Icon for Copy
const copyIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>`;

function init() {
  els.btnMs.addEventListener('click', () => setLang('ms'));
  els.btnEn.addEventListener('click', () => setLang('en'));
  
  els.tabCatalogBtn.addEventListener('click', () => setTab('catalog'));
  els.tabTutorialBtn.addEventListener('click', () => setTab('tutorial'));
  
  render();
}

function setTab(tab) {
  currentTab = tab;
  
  els.tabCatalogBtn.classList.toggle('active', tab === 'catalog');
  els.tabTutorialBtn.classList.toggle('active', tab === 'tutorial');
  
  if (tab === 'catalog') {
    els.viewCatalog.classList.remove('hidden');
    els.viewTutorial.classList.add('hidden');
  } else {
    els.viewCatalog.classList.add('hidden');
    els.viewTutorial.classList.remove('hidden');
  }
}

function setLang(lang) {
  currentLang = lang;
  
  // Update Buttons
  els.btnMs.classList.toggle('active', lang === 'ms');
  els.btnEn.classList.toggle('active', lang === 'en');
  
  render();
}

function setCategory(cat) {
  currentCategory = cat;
  renderGrid();
  renderCategories();
}

function render() {
  const d = data[currentLang];
  
  // Update static text
  els.title.textContent = d.title;
  els.subtitle.textContent = d.subtitle;
  
  // Update Tabs
  els.tabCatalogBtn.textContent = d.tabCatalog;
  els.tabTutorialBtn.textContent = d.tabTutorial;
  
  // Update footer (using innerHTML to allow the link)
  els.footerText.innerHTML = `${d.footerText} <a href="https://cikgukb.my" target="_blank">cikgukb</a>`;
  
  renderCategories();
  renderGrid();
  renderTutorial();
}

function renderTutorial() {
  const d = data[currentLang];
  
  els.tutorialContent.innerHTML = d.tutorialContent;
  els.checklistTitle.textContent = d.checklistTitle;
  
  els.checklistItems.innerHTML = '';
  d.checklist.forEach(item => {
    const li = document.createElement('li');
    // using SVG for checkmark
    li.innerHTML = `<svg class="check-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> <span>${item}</span>`;
    els.checklistItems.appendChild(li);
  });
}

function renderCategories() {
  const d = data[currentLang];
  els.categories.innerHTML = '';
  
  Object.entries(d.categories).forEach(([key, val]) => {
    const btn = document.createElement('button');
    btn.className = `chip ${currentCategory === key ? 'active' : ''}`;
    btn.textContent = val;
    btn.onclick = () => setCategory(key);
    els.categories.appendChild(btn);
  });
}

function renderGrid() {
  const d = data[currentLang];
  els.grid.innerHTML = '';
  
  const filteredPrompts = currentCategory === 'semua' 
    ? d.prompts 
    : d.prompts.filter(p => p.category === currentCategory);
    
  filteredPrompts.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    
    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = p.title;
    
    const promptText = document.createElement('div');
    promptText.className = 'card-prompt';
    promptText.textContent = p.text;
    
    const actions = document.createElement('div');
    actions.className = 'card-actions';
    
    const copyBtn = document.createElement('button');
    copyBtn.className = 'btn-copy';
    copyBtn.innerHTML = `${copyIcon} ${d.btnCopy}`;
    copyBtn.onclick = () => copyToClipboard(p.text);
    
    actions.appendChild(copyBtn);
    
    card.appendChild(title);
    card.appendChild(promptText);
    card.appendChild(actions);
    
    els.grid.appendChild(card);
  });
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast();
  }).catch(err => {
    console.error('Failed to copy: ', err);
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
    showToast();
  });
}

function showToast() {
  const d = data[currentLang];
  els.toast.textContent = d.toastSuccess;
  els.toast.classList.add('show');
  
  setTimeout(() => {
    els.toast.classList.remove('show');
  }, 3000);
}

// Start
init();
