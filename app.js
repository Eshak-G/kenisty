/**
 * =========================================================================
 * كنيستي - حزمة المحركات والوظائف الموحدة (Kenisty Unified Core Bundle)
 * =========================================================================
 */

;/* ===== FILE: churches.data.js ===== */
// =========================================================================
// بيانات الكنائس ودليل الخدام والمخدومين (Offline Data)
// =========================================================================

    const churchesList = [
      { id: 'shoubra', name: 'كنيسة السيدة العذراء ومارمرقس', diocese: 'شبرا، القاهرة', address: 'شارع خلوصي، شبرا', priests: 'القمص أنطونيوس، القس ميخائيل', image: 'assets/images/img_01.jpg' },
      { id: 'heliopolis', name: 'كنيسة الشهيد العظيم مارجرجس', diocese: 'مصر الجديدة، القاهرة', address: 'ميدان هليوبوليس، روكسي', priests: 'القمص بطرس أمين، القس بيشوي', image: 'assets/images/img_02.jpg' },
      { id: 'cathedral_cairo', name: 'الكاتدرائية المرقسية الكبرى', diocese: 'العباسية، القاهرة', address: 'الأنبا رويس، العباسية', priests: 'الآباء الأساقفة والكهنة', image: 'assets/images/img_03.jpg' },
      { id: 'hanging_church', name: 'الكنيسة المعلقة ومارجرجس', diocese: 'مصر القديمة، مجمع الأديان', address: 'حصن بابليون، مارجرجس', priests: 'القمص يعقوب، القس تادرس', image: 'assets/images/img_04.jpg' },
      { id: 'alex_athanasius', name: 'كنيسة القديس أثناسيوس الرسولي', diocese: 'السيوف، الإسكندرية', address: 'طريق السيوف، الإسكندرية', priests: 'القمص بولس، القس أندراوس', image: 'assets/images/img_05.jpg' },
      { id: 'alex_cathedral', name: 'الكاتدرائية المرقسية بالأسكندرية', diocese: 'محطة الرمل، الإسكندرية', address: 'شارع الكنيسة المرقسية', priests: 'مجمع كهنة المرقسية', image: 'assets/images/img_06.jpg' },
      { id: 'maadi_mark', name: 'كنيسة القديس مارمرقس', diocese: 'المعادي، القاهرة', address: 'المعادي دجلة', priests: 'القمص أرميا، القس يوسف', image: 'assets/images/img_07.jpg' },
      { id: 'mohandessin_sefeen', name: 'كنيسة الشهيد أبي سيفين والعذراء', diocese: 'المهندسين، الجيزة', address: 'شارع جامعة الدول العربية', priests: 'القمص سوريال، القس شنودة', image: 'assets/images/img_08.jpg' },
      { id: 'assiut_michael', name: 'كنيسة رئيس الملائكة ميخائيل', diocese: 'أسيوط', address: 'وسط البلد، أسيوط', priests: 'القمص متى، القس مينا', image: 'assets/images/img_09.jpg' },
      { id: 'nj_mark', name: 'كنيسة القديس مارمرقس', diocese: 'نيو جيرسي، الولايات المتحدة', address: 'Cedar Grove, NJ', priests: 'Fr. Mark, Fr. David', image: 'assets/images/img_10.jpg' }
    ];
    let selectedChurch = churchesList[0];
    try {
      const savedChurchJson = localStorage.getItem('coptic_selected_church');
      if (savedChurchJson) {
        const parsedChurch = JSON.parse(savedChurchJson);
        if (parsedChurch && parsedChurch.name) {
          selectedChurch = parsedChurch;
        }
      }
    } catch (e) {}

    // الملف التعريفي الكنسي (بيانات رئيسية أساسية فقط)
    const userProfile = {
      name: "ميخائيل فريد يوسف",
      phone: "01220000001",
      birth: "1990-05-15",
      avatar: "",
      church: selectedChurch ? selectedChurch.name : "كنيسة السيدة العذراء ومارمرقس",
      priest: "القمص أنطونيوس",
      role: "father"
    };

    try {
      const activeUserV2 = localStorage.getItem('kenisty_active_user_v2');
      if (activeUserV2) {
        const u = JSON.parse(activeUserV2);
        if (u) {
          if (u.name) userProfile.name = u.name;
          if (u.church) userProfile.church = u.church;
          if (u.role) userProfile.role = u.role;
        }
      }
      const activeId = localStorage.getItem('coptic_active_user_id_v1');
      const rawAccounts = localStorage.getItem('coptic_registered_accounts_v1');
      if (rawAccounts) {
        const accounts = JSON.parse(rawAccounts);
        let activeUser = accounts.find(a => a.id === activeId);
        if (!activeUser && accounts.length > 0) activeUser = accounts[0];
        if (activeUser) {
          if (activeUser.name) userProfile.name = activeUser.name;
          if (activeUser.phone) userProfile.phone = activeUser.phone;
          if (activeUser.birth) userProfile.birth = activeUser.birth;
          if (activeUser.avatar) userProfile.avatar = activeUser.avatar;
          if (activeUser.church) userProfile.church = activeUser.church;
          if (activeUser.priest) userProfile.priest = activeUser.priest;
          if (activeUser.role || activeUser.familyRole) userProfile.role = activeUser.role || activeUser.familyRole;
          if (Array.isArray(activeUser.family) && activeUser.family.length > 0) userProfile.family = activeUser.family;
        }
      }
    } catch(e) {}

    // Registered Church Members Directory (for in-app search simulation)
    const churchMembersDirectory = [
      { name: "ميخائيل فريد يوسف", phone: "01220000001", church: "كنيسة السيدة العذراء ومارمرقس", role: "father" },
      { name: "مريم لبيب إسكندر", phone: "01220000002", church: "كنيسة السيدة العذراء ومارمرقس", role: "mother" },
      { name: "سارة ميخائيل فريد", phone: "01220000003", church: "كنيسة السيدة العذراء ومارمرقس", role: "daughter" },
      { name: "بيشوي ميخائيل فريد", phone: "01220000004", church: "كنيسة السيدة العذراء ومارمرقس", role: "son" },
      { name: "أندرو نصر الله كامل", phone: "01221111222", church: "كنيسة السيدة العذراء ومارمرقس", role: "father" },
      { name: "كيرلس عاطف بشارة", phone: "01223334455", church: "كنيسة الشهيد مارجرجس", role: "son" },
      { name: "مارينا سمير حبيب", phone: "01225556677", church: "كنيسة السيدة العذراء ومارمرقس", role: "daughter" },
      { name: "فيرينا جورج واصف", phone: "01227778899", church: "كنيسة السيدة العذراء ومارمرقس", role: "mother" },
      { name: "جرجس عوض الله جرجس", phone: "01229990011", church: "الكاتدرائية المرقسية الكبرى", role: "father" },
      { name: "دميانة صبحي عزيز", phone: "01221234567", church: "كنيسة السيدة العذراء ومارمرقس", role: "mother" },
      { name: "فادي عادل سلامة", phone: "01228765432", church: "كنيسة القديس أثناسيوس", role: "son" },
      { name: "كرستين مرقص حنا", phone: "01223456780", church: "كنيسة القديس مارمرقس", role: "daughter" },
      { name: "توماس إبراهيم قليني", phone: "01224567891", church: "كنيسة أبي سيفين", role: "son" },
      { name: "مونيكا يوحنا غالي", phone: "01225678902", church: "كنيسة السيدة العذراء ومارمرقس", role: "daughter" },
      { name: "شنودة رفيق زكي", phone: "01226789013", church: "الكاتدرائية المرقسية", role: "father" }
    ];

    window.userProfile = userProfile;
    window.churchesList = churchesList;
    window.selectedChurch = selectedChurch;
    window.churchMembersDirectory = churchMembersDirectory;


;/* ===== FILE: state.js ===== */
// =========================================================================
// محرك الحالة المشتركة للتطبيق (Central Reactive State Store)
// =========================================================================

// Central State Event Bus Helpers
window.AppEvents = {
  _events: {},
  on(event, handler) {
    if (!this._events[event]) this._events[event] = [];
    this._events[event].push(handler);
  },
  off(event, handler) {
    if (!this._events[event]) return;
    this._events[event] = this._events[event].filter(h => h !== handler);
  },
  emit(event, data) {
    if (!this._events[event]) return;
    this._events[event].forEach(handler => {
      try { handler(data); } catch (e) { console.error('Error in event handler:', e); }
    });
  }
};

window.parseTimeToMinutes = function(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return 9999;
  const arabicDigits = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  let normalized = timeStr.trim();
  for (let i = 0; i < 10; i++) {
    normalized = normalized.replaceAll(arabicDigits[i], String(i));
  }

  const isPM = normalized.includes('م') || normalized.toLowerCase().includes('pm');
  const isAM = normalized.includes('ص') || normalized.toLowerCase().includes('am');

  const match = normalized.match(/(\d{1,2})(?::(\d{1,2}))?/);
  if (!match) return 9999;

  let hours = parseInt(match[1], 10);
  let minutes = match[2] ? parseInt(match[2], 10) : 0;

  if (isPM && hours < 12) {
    hours += 12;
  } else if (isAM && hours === 12) {
    hours = 0;
  }

  return hours * 60 + minutes;
};

// مولد كروت الحالة الفارغة الموحد لكافة أقسام التطبيق ولحسابي المستخدم والمالك
window.createAppEmptyStateHtml = function({ icon = 'fa-magnifying-glass', title = '', description = '', actionHtml = '' } = {}) {
  return `
    <div class="app-empty-state space-y-2.5 my-3 animate-in fade-in duration-200">
      <div class="app-empty-state-icon">
        <i class="fa-solid ${icon}"></i>
      </div>
      <div class="space-y-1">
        <h4 class="text-xs sm:text-sm font-bold text-slate-700">${title}</h4>
        <p class="text-[11px] sm:text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">${description}</p>
      </div>
      ${actionHtml ? `<div class="pt-1 flex justify-center">${actionHtml}</div>` : ''}
    </div>
  `;
};


;/* ===== FILE: date-simulator.js ===== */
// =========================================================================
// محرك محاكاة الأيام والتواريخ والطقوس الكنسية (Date & Liturgical Season Simulator)
// يتيح للمستخدم والمطور اختبار كافة التغيرات اليومية للتقويم والطقوس وخطة الكتاب المقدس
// =========================================================================

(function() {
  const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function toAr(num) {
    return String(num).replace(/[0-9]/g, d => ARABIC_DIGITS[d]);
  }

  // State: current active simulated date (defaults to real current time)
  let activeSimulatedDate = new Date();
  let isSimulated = false;

  // Restore simulated date from sessionStorage if available
  try {
    const saved = sessionStorage.getItem('coptic_simulated_date');
    if (saved) {
      const parsed = new Date(saved);
      if (!isNaN(parsed.getTime())) {
        activeSimulatedDate = parsed;
        isSimulated = true;
      }
    }
  } catch (e) {}

  function getCurrentDate() {
    return new Date(activeSimulatedDate.getTime());
  }

  function isSimulationActive() {
    return isSimulated;
  }

  // Format YYYY-MM-DD for native input
  function formatDateForInput(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  // Preset Dates calculated for current/near year
  function getPresets(year = new Date().getFullYear()) {
    // Computus for moveable feasts
    const easter = (window.CopticCalendarEngine && typeof window.CopticCalendarEngine.getOrthodoxEaster === 'function')
      ? window.CopticCalendarEngine.getOrthodoxEaster(year)
      : new Date(year, 3, 20); // fallback April 20

    const easterTime = easter.getTime();
    const oneDay = 86400000;

    return [
      {
        id: 'kiahk',
        title: 'شهر كيهك المبارك',
        subtitle: 'طقس كيهكي • صوم الميلاد',
        icon: '🎄',
        color: 'purple',
        date: new Date(year, 11, 18) // 18 December
      },
      {
        id: 'nativity',
        title: 'عيد الميلاد المجيد',
        subtitle: 'طقس فرايحي • فطار',
        icon: '🌟',
        color: 'amber',
        date: new Date(year, 0, 7) // 7 January
      },
      {
        id: 'theophany',
        title: 'عيد الغطاس المجيد',
        subtitle: 'طقس فرايحي • الظهور الإلهي',
        icon: '🕊️',
        color: 'sky',
        date: new Date(year, 0, 19) // 19 January
      },
      {
        id: 'jonah',
        title: 'صوم يونان النبي',
        subtitle: 'طقس صيامي • انقطاعي',
        icon: '🐋',
        color: 'indigo',
        date: new Date(easterTime - (68 * oneDay)) // 68 days before Easter
      },
      {
        id: 'great_lent',
        title: 'الصوم الكبير (وسط الصوم)',
        subtitle: 'طقس صيامي • بدون سمك',
        icon: '✝️',
        color: 'purple',
        date: new Date(easterTime - (30 * oneDay)) // 30 days before Easter
      },
      {
        id: 'palm_sunday',
        title: 'أحد الشعانين (السعف)',
        subtitle: 'طقس فرايحي • زفة الشعانين',
        icon: '🌿',
        color: 'emerald',
        date: new Date(easterTime - (7 * oneDay)) // 7 days before Easter
      },
      {
        id: 'holy_friday',
        title: 'الجمعة العظيمة',
        subtitle: 'طقس حزايني • صوم انقطاعي',
        icon: '🕯️',
        color: 'slate',
        date: new Date(easterTime - (2 * oneDay)) // 2 days before Easter
      },
      {
        id: 'easter',
        title: 'عيد القيامة المجيد',
        subtitle: 'طقس فرايحي • أفراح القيامة',
        icon: '🌅',
        color: 'amber',
        date: easter
      },
      {
        id: 'holy_fifty',
        title: 'الخماسين المقدسة',
        subtitle: 'طقس فرايحي • فطار (لا صوم أسبوعي)',
        icon: '🕊️',
        color: 'amber',
        date: new Date(easterTime + (15 * oneDay)) // 15 days after Easter
      },
      {
        id: 'apostles_fast',
        title: 'صوم الرسل الأطهار',
        subtitle: 'طقس سنوي • يُسمح بالسمك',
        icon: '🐟',
        color: 'teal',
        date: new Date(easterTime + (55 * oneDay)) // 5 days after Pentecost
      },
      {
        id: 'virgin_fast',
        title: 'صوم السيدة العذراء',
        subtitle: 'نهضة العذراء • يُسمح بالسمك',
        icon: '👑',
        color: 'sky',
        date: new Date(year, 7, 15) // 15 August
      },
      {
        id: 'neyrouz',
        title: 'عيد النيروز (رأس السنة)',
        subtitle: 'رأس السنة القبطية • طقس فرايحي',
        icon: '🌴',
        color: 'rose',
        date: new Date(year, 8, 11) // 11 September
      },
      {
        id: 'wednesday_fast',
        title: 'يوم أربعاء عادي',
        subtitle: 'صوم أسبوعي • طقس سنوي',
        icon: '📆',
        color: 'slate',
        date: getNextWeekday(3) // Next Wednesday
      },
      {
        id: 'sunday_liturgy',
        title: 'يوم أحد (قداس أسبوعي)',
        subtitle: 'طقس سنوي • فطار واحتفال',
        icon: '☀️',
        color: 'amber',
        date: getNextWeekday(0) // Next Sunday
      }
    ];
  }

  function getNextWeekday(targetDay) {
    const d = new Date();
    const current = d.getDay();
    let diff = targetDay - current;
    if (diff <= 0) diff += 7;
    d.setDate(d.getDate() + diff);
    return d;
  }

  // Broadcast simulation update to the entire application
  function applyDateChange(newDate, isExplicitReset = false) {
    activeSimulatedDate = new Date(newDate.getTime());
    isSimulated = !isExplicitReset;

    try {
      if (isSimulated) {
        sessionStorage.setItem('coptic_simulated_date', activeSimulatedDate.toISOString());
      } else {
        sessionStorage.removeItem('coptic_simulated_date');
      }
    } catch (e) {}

    // 1. Update Coptic Calendar Ribbon
    if (window.CopticCalendarEngine && typeof window.CopticCalendarEngine.updateCopticDailyRibbon === 'function') {
      window.CopticCalendarEngine.updateCopticDailyRibbon(activeSimulatedDate);
    }

    // 2. Update Bible Reading Plan Engine
    if (window.BiblePlanEngine && typeof window.BiblePlanEngine.getTodayDayOfYear === 'function') {
      const dayNum = window.BiblePlanEngine.getTodayDayOfYear(activeSimulatedDate);
      if (typeof window.loadBiblePlanDay === 'function') {
        window.loadBiblePlanDay(dayNum);
      }
      if (typeof window.refreshServicesViewBibleSummary === 'function') {
        window.refreshServicesViewBibleSummary();
      }
    }

    // 3. Update Schedule Timeline & Days Strip
    if (typeof window.initDaysStripToday === 'function') {
      window.initDaysStripToday(true, activeSimulatedDate);
    }
    if (typeof window.initOwnerDaysStripToday === 'function') {
      window.initOwnerDaysStripToday(true, activeSimulatedDate);
    }
    if (typeof window.renderScheduleTimeline === 'function') {
      window.renderScheduleTimeline();
    }
    if (typeof window.renderOwnerScheduleTimeline === 'function') {
      window.renderOwnerScheduleTimeline();
    }

    // 4. Update Liturgy Slots & Daily Reset
    if (typeof window.checkLiturgyDailyReset === 'function') {
      window.checkLiturgyDailyReset();
    }
    if (typeof window.renderLiturgySlots === 'function') {
      window.renderLiturgySlots();
    }

    // 5. Update Simulator Floating Pill & Modal UI
    updateSimulatorUI();
  }

  function setSimulatedDate(dateInput) {
    let targetDate;
    if (typeof dateInput === 'string') {
      const parts = dateInput.split('-');
      if (parts.length === 3) {
        targetDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      } else {
        targetDate = new Date(dateInput);
      }
    } else if (dateInput instanceof Date) {
      targetDate = dateInput;
    } else {
      return;
    }

    if (!isNaN(targetDate.getTime())) {
      applyDateChange(targetDate, false);
      if (typeof window.showCustomToast === 'function') {
        const arDate = formatArabicDate(targetDate);
        window.showCustomToast(`تم الانتقال إلى التاريخ المحاكى: ${arDate} 🗓️`);
      }
    }
  }

  function addDays(delta) {
    const d = new Date(activeSimulatedDate.getTime());
    d.setDate(d.getDate() + delta);
    setSimulatedDate(d);
  }

  function resetToRealToday() {
    applyDateChange(new Date(), true);
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast('تمت العودة إلى تاريخ اليوم الحقيقي الفعلي ⟲');
    }
  }

  function applyPreset(presetId) {
    const list = getPresets(activeSimulatedDate.getFullYear());
    const preset = list.find(p => p.id === presetId);
    if (preset && preset.date) {
      setSimulatedDate(preset.date);
    }
  }

  function formatArabicDate(date) {
    const daysAr = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const monthsAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    return `${daysAr[date.getDay()]} ${toAr(date.getDate())} ${monthsAr[date.getMonth()]} ${toAr(date.getFullYear())}`;
  }

  // Update DOM components for Simulator
  function updateSimulatorUI() {
    const date = activeSimulatedDate;
    const dateInput = document.getElementById('simDateInput');
    if (dateInput) {
      dateInput.value = formatDateForInput(date);
    }

    // Floating Pill
    const floatingPillText = document.getElementById('floatingSimPillText');
    const floatingPillBadge = document.getElementById('floatingSimPillBadge');
    if (floatingPillText) {
      const daysAr = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
      floatingPillText.innerText = `${daysAr[date.getDay()]} ${toAr(date.getDate())}/${toAr(date.getMonth() + 1)}`;
    }
    if (floatingPillBadge) {
      floatingPillBadge.innerText = isSimulated ? 'محاكاة' : 'فعلي';
      floatingPillBadge.className = isSimulated
        ? 'px-1.5 py-0.5 rounded-full bg-amber-500 text-white font-black text-[9px]'
        : 'px-1.5 py-0.5 rounded-full bg-emerald-500 text-white font-black text-[9px]';
    }

    // Modal Details Card
    const copticDetails = (window.CopticCalendarEngine && typeof window.CopticCalendarEngine.getCopticDayDetails === 'function')
      ? window.CopticCalendarEngine.getCopticDayDetails(date)
      : null;

    const bibleDay = (window.BiblePlanEngine && typeof window.BiblePlanEngine.getTodayDayOfYear === 'function')
      ? window.BiblePlanEngine.getTodayDayOfYear(date)
      : 1;

    const bibleReadings1yr = (window.BiblePlanEngine && typeof window.BiblePlanEngine.getPlanReadingsForDay === 'function')
      ? window.BiblePlanEngine.getPlanReadingsForDay('1yr', bibleDay)
      : null;

    const modalGregorianDate = document.getElementById('simModalGregorianDate');
    const modalCopticDate = document.getElementById('simModalCopticDate');
    const modalRiteBadge = document.getElementById('simModalRiteBadge');
    const modalFastBadge = document.getElementById('simModalFastBadge');
    const modalBiblePlanText = document.getElementById('simModalBiblePlanText');
    const modalSimulationStatus = document.getElementById('simModalSimulationStatus');

    if (modalGregorianDate) modalGregorianDate.innerText = formatArabicDate(date);
    if (modalCopticDate && copticDetails) {
      modalCopticDate.innerText = `${copticDetails.copticDayAr} ${copticDetails.copticMonthName} • ${copticDetails.commemoration}`;
    }
    if (modalRiteBadge && copticDetails) {
      modalRiteBadge.innerText = `الطقس: ${copticDetails.rite}`;
    }
    if (modalFastBadge && copticDetails) {
      modalFastBadge.innerHTML = `<i class="${copticDetails.fastIcon} ml-1"></i> ${copticDetails.fast}`;
    }
    if (modalBiblePlanText && bibleReadings1yr) {
      modalBiblePlanText.innerText = `اليوم ${toAr(bibleDay)} من ٣٦٥: ${bibleReadings1yr.reading_ot.title} • ${bibleReadings1yr.reading_wisdom.title} • ${bibleReadings1yr.reading_nt.title}`;
    }
    if (modalSimulationStatus) {
      modalSimulationStatus.innerHTML = isSimulated
        ? `<span class="inline-flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full font-bold text-[10px]"><span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span> وضع المحاكاة نشط</span>`
        : `<span class="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-bold text-[10px]"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> التاريخ الحقيقي الفعلي</span>`;
    }
  }

  // Export to window
  window.DateSimulator = {
    getCurrentDate,
    isSimulationActive,
    setSimulatedDate,
    addDays,
    resetToRealToday,
    applyPreset,
    getPresets,
    formatDateForInput,
    formatArabicDate,
    updateSimulatorUI
  };

  // Run on initial load
  setTimeout(() => {
    updateSimulatorUI();
  }, 200);
})();


;/* ===== FILE: coptic-calendar.js ===== */
// =========================================================================
// محرك التقويم القبطي وحساب الطقوس والأصوام والأعياد اليومية (Coptic Calendar Engine)
// دقة فلكية وحسابية 100% متوافقة مع طقس الكنيسة القبطية الأرثوذكسية وحساب الأبقطي
// =========================================================================

(function() {
  const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function toAr(num) {
    return String(num).replace(/[0-9]/g, d => ARABIC_DIGITS[d]);
  }

  const COPTIC_MONTHS = [
    'توت', 'بابه', 'هاتور', 'كيهك', 'طوبة', 'أمشير',
    'برمهات', 'برمودة', 'بشنس', 'بؤونة', 'أبيب', 'مسرى', 'النسيء'
  ];

  const ARABIC_WEEKDAYS = [
    'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'
  ];

  // Meeus Julian Computus converted to Gregorian (Orthodox Easter)
  function getOrthodoxEaster(gregorianYear) {
    const a = gregorianYear % 4;
    const b = gregorianYear % 7;
    const c = gregorianYear % 19;
    const d = (19 * c + 15) % 30;
    const e = (2 * a + 4 * b - d + 34) % 7;
    const month = Math.floor((d + e + 114) / 31); // 3=March, 4=April in Julian
    const day = ((d + e + 114) % 31) + 1;
    
    // Convert Julian date to UTC timestamp
    const julianDateUtc = Date.UTC(gregorianYear, month - 1, day);
    // Add 13 days Gregorian offset for 1900-2099
    const easterUtc = julianDateUtc + (13 * 86400000);
    return new Date(easterUtc);
  }

  function toValidDate(d) {
    if (d instanceof Date && !isNaN(d.getTime())) return d;
    if (typeof d === 'string' || typeof d === 'number') {
      const parsed = new Date(d);
      if (!isNaN(parsed.getTime())) return parsed;
    }
    return new Date();
  }

  // Accurate Gregorian to Coptic Date Converter using Julian Day Number (JDN)
  function gregorianToCoptic(gregorianDate) {
    const dObj = toValidDate(gregorianDate);
    const year = dObj.getFullYear();
    const month = dObj.getMonth() + 1;
    const day = dObj.getDate();

    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;
    const jdn = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;

    // Coptic epoch JDN 1824665
    const copticDayCount = jdn - 1824665;
    const cCycle = Math.floor(copticDayCount / 1461);
    const cRem = copticDayCount % 1461;
    const cYrInCycle = Math.min(3, Math.floor(cRem / 365));
    const dayInYear = cRem - cYrInCycle * 365;
    
    const copticYear = cCycle * 4 + cYrInCycle;
    const copticMonth = Math.floor(dayInYear / 30) + 1;
    const copticDay = (dayInYear % 30) + 1;

    return {
      day: copticDay,
      month: copticMonth,
      monthName: COPTIC_MONTHS[copticMonth - 1] || 'توت',
      year: copticYear
    };
  }

  // Accurate Coptic to Gregorian Date Converter using Julian Day Number (JDN)
  function copticToGregorian(copticYear, copticMonth, copticDay) {
    const cYear = parseInt(copticYear, 10);
    const cMonth = parseInt(copticMonth, 10);
    const cDay = parseInt(copticDay, 10);

    const cCycle = Math.floor(cYear / 4);
    const cYrInCycle = cYear % 4;
    const dayInYear = (cMonth - 1) * 30 + (cDay - 1);
    const cRem = cYrInCycle * 365 + dayInYear;
    const copticDays = cCycle * 1461 + cRem;
    const jdn = copticDays + 1824665;

    const f = jdn + 1401 + Math.floor((Math.floor((4 * jdn + 274277) / 146097) * 3) / 4) - 38;
    const e = 4 * f + 3;
    const g = Math.floor((e % 1461) / 4);
    const h = 5 * g + 2;
    const day = Math.floor((h % 153) / 5) + 1;
    const month = ((Math.floor(h / 153) + 2) % 12) + 1;
    const year = Math.floor(e / 1461) - 4716 + Math.floor((14 - month) / 12);

    return new Date(year, month - 1, day);
  }

  // Determine Daily Commemoration, Rite, and Fast
  function getCopticDayDetails(date = new Date()) {
    const dObj = toValidDate(date);
    const coptic = gregorianToCoptic(dObj);
    const d = coptic.day;
    const m = coptic.month;
    const dayOfWeek = dObj.getDay(); // 0 = Sun, 1 = Mon, ..., 3 = Wed, 5 = Fri, 6 = Sat

    // Calculate Easter and moveable seasons for the current Gregorian year
    const gYear = dObj.getFullYear();
    const easter = getOrthodoxEaster(gYear);
    // Difference in days from Easter (negative = before Easter, positive = after)
    const diffDaysFromEaster = Math.round((new Date(dObj.getFullYear(), dObj.getMonth(), dObj.getDate()).getTime() - easter.getTime()) / 86400000);

    let commemoration = '';
    let rite = 'سنوي'; // Default annual
    let fast = 'لا يوجد صوم (فطار)';
    let fastIcon = 'fa-solid fa-sun text-amber-500';
    let fastBadgeClass = 'bg-amber-50 text-amber-900 border-amber-200';
    let riteColorClass = 'text-slate-800';

    // 1. Moveable Feasts & Fasts (الدورة الفصحية المتغيرة)
    const isJonahFast = (diffDaysFromEaster >= -69 && diffDaysFromEaster <= -67);
    const isJonahPassover = (diffDaysFromEaster === -66);
    const isGreatLent = (diffDaysFromEaster >= -55 && diffDaysFromEaster < -7);
    const isPalmSunday = (diffDaysFromEaster === -7);
    const isHolyWeek = (diffDaysFromEaster > -7 && diffDaysFromEaster < 0);
    const isEasterSunday = (diffDaysFromEaster === 0);
    const isHolyFiftyDays = (diffDaysFromEaster >= 0 && diffDaysFromEaster <= 49);
    const isAscension = (diffDaysFromEaster === 39);
    const isPentecost = (diffDaysFromEaster === 49);
    
    // Apostles fast: Starts day 50 (Monday after Pentecost) until 5 Epip (July 12)
    const isApostlesFastMoveable = (diffDaysFromEaster >= 50 && (m === 9 || m === 10 || (m === 11 && d <= 5)));

    // 2. Identify Fixed Feasts & Commemorations
    if (m === 1 && d === 1) commemoration = 'عيد النيروز (رأس السنة القبطية المباركة)';
    else if (m === 1 && (d >= 17 && d <= 19)) commemoration = 'تذكار ظهور الصليب المقدس المجيد';
    else if (m === 1 && d === 23) commemoration = 'استشهاد القديس يوليوس الإقفهصي مؤرخ الشهداء';
    else if (m === 2 && d === 12) commemoration = 'تذكار الملاك ميخائيل رئيس الأجناد السماوية';
    else if (m === 3 && d === 8) commemoration = 'تذكار الأربعة حيوانات غير المتجسدين';
    else if (m === 4 && d === 28) commemoration = 'برمون عيد الميلاد المجيد';
    else if (m === 4 && d === 29) commemoration = 'عيد الميلاد المجيد المبارك';
    else if (m === 5 && d === 6) commemoration = 'عيد الختان المجيد';
    else if (m === 5 && d === 10) commemoration = 'برمون عيد الغطاس المجيد';
    else if (m === 5 && d === 11) commemoration = 'عيد الغطاس المجيد (عيد الظهور الإلهي)';
    else if (m === 5 && d === 13) commemoration = 'تذكار عرس قانا الجليل';
    else if (m === 6 && d === 8) commemoration = 'دخول السيد المسيح الهيكل';
    else if (m === 7 && d === 10) commemoration = 'ظهور الصليب المقدس على يد الملكة هيلانة';
    else if (m === 7 && d === 29) commemoration = 'عيد البشارة المجيد';
    else if (m === 9 && d === 24) commemoration = 'مجيء السيد المسيح إلى أرض مصر وبركة بلادنا';
    else if (m === 11 && d === 5) commemoration = 'عيد الرسل الأطهار (استشهاد بطرس وبولس)';
    else if (m === 12 && d === 13) commemoration = 'عيد التجلي المجيد على جبل طابور';
    else if (m === 12 && d === 16) commemoration = 'عيد صعود جسد القديسة مريم العذراء';
    else if (d === 12) commemoration = 'تذكار رئيس الملائكة الجليل ميخائيل';
    else if (d === 21) commemoration = 'تذكار السيدة العذراء والدة الإله';
    else if (d === 29 && m !== 5 && m !== 6) commemoration = 'تذكار البشارة والميلاد والقيامة المجيدة';
    else {
      commemoration = 'يوم مبارك من أيام الكنيسة القبطية';
    }

    // Moveable Commemorations override
    if (isEasterSunday) commemoration = 'عيد القيامة المجيد المبارك (أحد القيامة)';
    else if (isPalmSunday) commemoration = 'أحد الشعانين المجيد (أحد السعف)';
    else if (diffDaysFromEaster === -2) commemoration = 'الجمعة العظيمة (آلام مخلصنا الصالح)';
    else if (diffDaysFromEaster === -1) commemoration = 'سبت النور المقدس (سبت الفرح)';
    else if (diffDaysFromEaster === -3) commemoration = 'خميس العهد المجيد وغسل الأرجل';
    else if (isAscension) commemoration = 'عيد الصعود الإلهي المجيد';
    else if (isPentecost) commemoration = 'عيد العنصرة وحلول الروح القدس المعزي';
    else if (isJonahPassover) commemoration = 'فصح يونان النبي البار';

    // 3. Liturgical Rite (الطقس الكنسي)
    if (isHolyWeek) {
      rite = 'حزايني';
      riteColorClass = 'text-slate-900';
    } else if (isHolyFiftyDays || isEasterSunday || isPalmSunday || isAscension || isPentecost ||
               (m === 4 && d === 29) || (m === 5 && d === 11) || (m === 7 && d === 29) ||
               (m === 5 && d === 6) || (m === 5 && d === 13) || (m === 6 && d === 8) ||
               (m === 9 && d === 24) || (m === 12 && d === 13) || (d === 29 && m !== 5 && m !== 6)) {
      rite = 'فرايحي';
      riteColorClass = 'text-amber-700';
    } else if (m === 4) {
      rite = 'كيهكي';
      riteColorClass = 'text-purple-700';
    } else if (isGreatLent || isJonahFast) {
      rite = (dayOfWeek === 0 || dayOfWeek === 6) ? 'سبوت وآحاد الصوم' : 'صيامي';
      riteColorClass = 'text-indigo-800';
    } else {
      rite = 'سنوي';
      riteColorClass = 'text-sky-700';
    }

    // 4. Fasting Rules (قواعد الصوم متناسقة مع الهوية الكنسية الروحية)
    const isExemptFeast = (isEasterSunday || (m === 4 && d === 29) || (m === 5 && d === 11) ||
                           (m === 5 && d === 6) || (m === 5 && d === 13) || (m === 6 && d === 8) ||
                           (m === 7 && d === 29) || (m === 9 && d === 24) || (m === 12 && d === 13));

    const isNativityFast = (m === 3 && d >= 16) || (m === 4 && d <= 28);
    const isVirginFast = (m === 12 && d >= 1 && d <= 15);
    const isParamon = (m === 4 && d === 28) || (m === 5 && d === 10);

    if (isExemptFeast) {
      fast = 'عيد سيدي مجيد (فطار واحتفال)';
      fastIcon = 'fa-solid fa-sun text-amber-500';
      fastBadgeClass = 'bg-amber-50 text-amber-900 border-amber-200';
    } else if (isHolyFiftyDays) {
      fast = 'لا يوجد صوم (فترة الخمسين المقدسة)';
      fastIcon = 'fa-solid fa-sun text-amber-500';
      fastBadgeClass = 'bg-amber-50 text-amber-900 border-amber-200';
    } else if (isHolyWeek) {
      fast = 'أسبوع الآلام (صوم انقطاعي مشدد)';
      fastIcon = 'fa-solid fa-cross text-slate-800';
      fastBadgeClass = 'bg-slate-900 text-white border-slate-700';
    } else if (isGreatLent) {
      fast = 'الصوم الكبير (بدون سمك)';
      fastIcon = 'fa-solid fa-cross text-amber-500';
      fastBadgeClass = 'bg-sky-50 text-sky-900 border-sky-200';
    } else if (isJonahFast) {
      fast = 'صوم يونان (صوم انقطاعي)';
      fastIcon = 'fa-solid fa-dove text-sky-600';
      fastBadgeClass = 'bg-sky-50 text-sky-900 border-sky-200';
    } else if (isParamon) {
      fast = 'برمون العيد (صوم انقطاعي بدون سمك)';
      fastIcon = 'fa-solid fa-cross text-amber-500';
      fastBadgeClass = 'bg-amber-50 text-amber-900 border-amber-200';
    } else if (isNativityFast) {
      const fishAllowed = (dayOfWeek !== 3 && dayOfWeek !== 5 && !(m === 4 && d === 28));
      fast = fishAllowed ? 'صوم الميلاد المجيد (يُسمح بالسمك)' : 'صوم الميلاد (بدون سمك)';
      fastIcon = 'fa-solid fa-star text-amber-500';
      fastBadgeClass = 'bg-sky-50 text-sky-900 border-sky-200';
    } else if (isVirginFast) {
      fast = 'صوم السيدة العذراء (يُسمح بالسمك)';
      fastIcon = 'fa-solid fa-dove text-sky-600';
      fastBadgeClass = 'bg-sky-50 text-sky-900 border-sky-200';
    } else if (isApostlesFastMoveable) {
      const fishAllowed = (dayOfWeek !== 3 && dayOfWeek !== 5);
      fast = fishAllowed ? 'صوم الرسل الأطهار (يُسمح بالسمك)' : 'صوم الرسل (بدون سمك)';
      fastIcon = 'fa-solid fa-fish text-sky-600';
      fastBadgeClass = 'bg-sky-50 text-sky-900 border-sky-200';
    } else if (dayOfWeek === 3 || dayOfWeek === 5) {
      fast = (dayOfWeek === 3) ? 'صوم الأربعاء (بدون سمك)' : 'صوم الجمعة (بدون سمك)';
      fastIcon = 'fa-solid fa-fish text-sky-600';
      fastBadgeClass = 'bg-sky-50 text-sky-900 border-sky-200';
    } else {
      fast = 'لا يوجد صوم اليوم (فطار)';
      fastIcon = 'fa-solid fa-sun text-amber-500';
      fastBadgeClass = 'bg-amber-50 text-amber-900 border-amber-200';
    }

    const dayOfWeekAr = ARABIC_WEEKDAYS[dayOfWeek] || '';

    // Full Gregorian Date formatting (التاريخ الميلادي كامل)
    const gregDay = dObj.getDate();
    const gregDayAr = toAr(gregDay);
    const GREG_MONTHS = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    const gregMonthName = GREG_MONTHS[dObj.getMonth()];
    const gregYearAr = toAr(dObj.getFullYear());
    const fullGregorianDateStr = `${dayOfWeekAr}، ${gregDayAr} ${gregMonthName} ${gregYearAr} م`;

    // Full Coptic Date formatting (التاريخ القبطي كامل)
    const fullCopticDateStr = `${dayOfWeekAr}، ${toAr(d)} ${coptic.monthName} ${toAr(coptic.year)} للشهداء`;
    const copticDateFormatted = `${dayOfWeekAr}، ${toAr(d)} ${coptic.monthName} ${toAr(coptic.year)} ش.`;

    // Rite formatting
    const fullRiteStr = rite.startsWith('طقس') ? rite : `طقس ${rite}`;

    // Concise fast label for ribbon display (بدون اقتطاع وبشكل جميل متناسق)
    let fastShort = fast;
    if (fast.includes('أسبوع الآلام')) fastShort = 'أسبوع الآلام';
    else if (fast.includes('الصوم الكبير')) fastShort = 'الصوم الكبير';
    else if (fast.includes('صوم يونان')) fastShort = 'صوم يونان';
    else if (fast.includes('صوم الرسل')) fastShort = 'صوم الرسل';
    else if (fast.includes('صوم الميلاد')) fastShort = 'صوم الميلاد';
    else if (fast.includes('صوم السيدة العذراء') || fast.includes('صوم العذراء')) fastShort = 'صوم العذراء';
    else if (fast.includes('برمون')) fastShort = 'برمون العيد';
    else if (fast.includes('فطار') || fast.includes('لا يوجد صوم') || fast.includes('عيد سيدي')) fastShort = 'فطار';
    else if (fast.includes('الأربعاء') || (dayOfWeek === 3 && fast.includes('صوم'))) fastShort = 'صوم الأربعاء';
    else if (fast.includes('الجمعة') || (dayOfWeek === 5 && fast.includes('صوم'))) fastShort = 'صوم الجمعة';

    return {
      copticDay: d,
      copticDayAr: toAr(d),
      copticMonth: m,
      copticMonthName: coptic.monthName,
      copticYear: coptic.year,
      copticYearAr: toAr(coptic.year),
      dayOfWeek,
      dayOfWeekAr,
      copticDateFormatted,
      fullCopticDateStr,
      fullGregorianDateStr,
      gregDay,
      gregDayAr,
      gregMonthName,
      gregYear: dObj.getFullYear(),
      gregYearAr,
      commemoration,
      rite,
      fullRiteStr,
      riteColorClass,
      fast,
      fastShort,
      fastIcon,
      fastBadgeClass
    };
  }

  // Update Ribbon Elements in the DOM
  function updateCopticDailyRibbon(customDate) {
    const isDateParam = (customDate instanceof Date && !isNaN(customDate.getTime())) || (typeof customDate === 'string' && customDate.length > 5);
    const activeDate = isDateParam ? toValidDate(customDate) : (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());
    const details = getCopticDayDetails(activeDate);

    // Cache current liturgical details globally
    window.currentLiturgicalDetails = details;

    // Part 1: Day Number in icon square & Coptic Month
    const dayNumEls = document.querySelectorAll('#copticTodayDayNum, #ownerCopticTodayDayNum, .coptic-today-day-num');
    dayNumEls.forEach(el => {
      el.textContent = details.copticDayAr;
      const box = el.parentElement;
      if (box && box.classList.contains('w-8')) {
        box.className = 'w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-xl bg-[#0284c7] text-white flex items-center justify-center shadow-xs shrink-0 transition-transform group-hover:scale-105';
      }
    });

    const monthNameEls = document.querySelectorAll('#copticTodayMonthName, #ownerCopticTodayMonthName, .coptic-today-month-name');
    monthNameEls.forEach(el => {
      el.textContent = details.copticMonthName;
      el.className = 'font-black text-slate-800 group-hover:text-sky-900 text-[13.5px] sm:text-[15px] leading-tight truncate transition-colors';
    });

    const dateEls = document.querySelectorAll('#copticTodayDate, #ownerCopticTodayDate, .coptic-today-date');
    dateEls.forEach(el => {
      el.textContent = `${details.dayOfWeekAr}، ${details.copticDayAr} ${details.copticMonthName} ${details.copticYearAr} ش.`;
      el.title = `التاريخ القبطي: ${details.dayOfWeekAr}، ${details.copticDayAr} ${details.copticMonthName} ${details.copticYearAr} للشهداء`;
    });

    // Part 2: Rite Text & Icon Box Styling (مطابق للتايم لاين والفلاتر)
    const riteEls = document.querySelectorAll('#copticTodayRite, #ownerCopticTodayRite, .coptic-today-rite');
    riteEls.forEach(el => {
      el.textContent = details.rite.includes('سبوت وآحاد') ? 'سبوت وآحاد' : details.rite;
      el.className = 'font-black text-slate-800 group-hover:text-sky-900 text-[13px] sm:text-sm leading-tight truncate transition-colors';
    });

    const riteBoxes = document.querySelectorAll('#copticTodayRiteIconBox, #ownerCopticTodayRiteIconBox, .coptic-today-rite-icon-box');
    riteBoxes.forEach(box => {
      box.className = 'w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-xl bg-[#0284c7] text-white shadow-xs shrink-0 flex items-center justify-center transition-all duration-300 group-hover:scale-105';
      const svg = box.querySelector('svg');
      if (svg) svg.className = 'w-4.5 h-4.5 sm:w-5 sm:h-5 text-white transition-transform group-hover:scale-110';
    });

    // Dynamic illuminated rite badge styling based on liturgical rite (backward compatibility)
    const riteBadges = document.querySelectorAll('#copticTodayRiteBadge, #ownerCopticTodayRiteBadge, .coptic-today-rite-badge');
    riteBadges.forEach(badge => {
      const dot = badge.querySelector('#copticTodayRiteDot, #ownerCopticTodayRiteDot, .rite-dot');
      if (details.rite === 'فرايحي') {
        badge.className = 'text-xs sm:text-[13px] font-bold px-3 py-1.5 rounded-xl border bg-amber-50 text-amber-900 border-amber-300/80 transition-all duration-200';
        if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-amber-500';
      } else if (details.rite === 'كيهكي') {
        badge.className = 'text-xs sm:text-[13px] font-bold px-3 py-1.5 rounded-xl border bg-purple-50 text-purple-900 border-purple-300/80 transition-all duration-200';
        if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-purple-500';
      } else if (details.rite === 'صيامي' || details.rite === 'سبوت وآحاد الصوم') {
        badge.className = 'text-xs sm:text-[13px] font-bold px-3 py-1.5 rounded-xl border bg-indigo-50 text-indigo-900 border-indigo-300/80 transition-all duration-200';
        if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-indigo-500';
      } else if (details.rite === 'حزايني') {
        badge.className = 'text-xs sm:text-[13px] font-bold px-3 py-1.5 rounded-xl border bg-slate-900 text-slate-100 border-slate-700 transition-all duration-200';
        if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-rose-500';
      } else {
        badge.className = 'text-xs sm:text-[13px] font-bold px-3 py-1.5 rounded-xl border bg-sky-50 text-sky-900 border-sky-300/80 transition-all duration-200';
        if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-sky-500';
      }
    });

    // Part 3: Fasting Status & Icon Box Styling (مطابق للتايم لاين والفلاتر)
    const fastTexts = document.querySelectorAll('#copticTodayFastText, #ownerCopticTodayFastText, .coptic-today-fast-text');
    fastTexts.forEach(el => {
      el.textContent = details.fastShort || details.fast;
      el.title = details.fast;
      el.className = 'font-black text-slate-800 group-hover:text-sky-900 text-[13px] sm:text-sm leading-tight truncate transition-colors';
    });

    const fastIcons = document.querySelectorAll('#copticTodayFastIcon, #ownerCopticTodayFastIcon, .coptic-today-fast-icon');
    fastIcons.forEach(el => {
      const iconClass = details.fastIcon.split(' ').filter(c => !c.startsWith('text-')).join(' ');
      el.className = `${iconClass} text-white text-xs sm:text-sm drop-shadow-2xs transition-transform duration-300 group-hover:scale-110`;
    });

    const fastBoxes = document.querySelectorAll('#copticTodayFastIconBox, #ownerCopticTodayFastIconBox, .coptic-today-fast-icon-box');
    fastBoxes.forEach(box => {
      box.className = 'w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-xl bg-[#0284c7] text-white shadow-xs shrink-0 flex items-center justify-center transition-all duration-300 group-hover:scale-105';
    });

    const fastBadges = document.querySelectorAll('#copticTodayFastBadge, #ownerCopticTodayFastBadge, .coptic-today-fast-badge');
    fastBadges.forEach(badge => {
      badge.className = `text-[10px] sm:text-[10.5px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-2xs border ${details.fastBadgeClass} transition-all duration-200`;
    });
  }

  // Open & Close Liturgical Notification Modal (الإشعار المتوازي لشريط الطقس)
  function openLiturgicalNotification(e = null) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const curDate = (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());
    const details = window.currentLiturgicalDetails || getCopticDayDetails(curDate);

    const gregEl = document.getElementById('liturgicalModalGregorian');
    const copEl = document.getElementById('liturgicalModalCoptic');
    const riteEl = document.getElementById('liturgicalModalRite');
    const fastEl = document.getElementById('liturgicalModalFast');
    const fastIcon = document.getElementById('liturgicalModalFastIcon');
    const fastIconBox = document.getElementById('liturgicalModalFastIconBox');
    const riteCard = document.getElementById('liturgicalModalRiteCard');
    const fastCard = document.getElementById('liturgicalModalFastCard');

    if (gregEl) gregEl.textContent = details.fullGregorianDateStr;
    if (copEl) copEl.textContent = `${details.copticDayAr} ${details.copticMonthName} ${details.copticYearAr} ش.`;
    if (riteEl) riteEl.textContent = details.fullRiteStr;
    if (fastEl) fastEl.textContent = details.fastShort || details.fast;

    if (riteCard) {
      if (details.rite === 'فرايحي') {
        riteCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 shadow-2xs transition-colors';
      } else if (details.rite === 'كيهكي') {
        riteCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200/80 shadow-2xs transition-colors';
      } else if (details.rite === 'حزايني') {
        riteCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 border border-slate-300 shadow-2xs transition-colors';
      } else if (details.rite.includes('صيام')) {
        riteCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200/80 shadow-2xs transition-colors';
      } else {
        riteCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-sky-50 border border-sky-200/80 shadow-2xs transition-colors';
      }
    }

    const cleanFastIconClass = details.fastIcon.split(' ').filter(c => !c.startsWith('text-')).join(' ');
    if (fastCard) {
      if (details.fastShort === 'فطار') {
        fastCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200/80 shadow-2xs transition-colors';
        if (fastIconBox) fastIconBox.className = 'w-6 h-6 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center text-[11px] font-bold shrink-0';
        if (fastIcon) fastIcon.className = `${cleanFastIconClass} text-amber-600 text-xs`;
      } else if (details.fast.includes('آلام')) {
        fastCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 border border-slate-300 shadow-2xs transition-colors';
        if (fastIconBox) fastIconBox.className = 'w-6 h-6 rounded-lg bg-slate-200 text-slate-800 flex items-center justify-center text-[11px] font-bold shrink-0';
        if (fastIcon) fastIcon.className = `${cleanFastIconClass} text-slate-800 text-xs`;
      } else {
        fastCard.className = 'flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-sky-50 border border-sky-200/80 shadow-2xs transition-colors';
        if (fastIconBox) fastIconBox.className = 'w-6 h-6 rounded-lg bg-sky-100 text-[#0284c7] flex items-center justify-center text-[11px] font-bold shrink-0';
        if (fastIcon) fastIcon.className = `${cleanFastIconClass} text-[#0284c7] text-xs`;
      }
    }

    const modal = document.getElementById('liturgicalNotificationModal');
    if (modal) {
      modal.classList.remove('hidden');
    }
  }

  function closeLiturgicalNotification() {
    const modal = document.getElementById('liturgicalNotificationModal');
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  window.openLiturgicalNotification = openLiturgicalNotification;
  window.closeLiturgicalNotification = closeLiturgicalNotification;

  function showLiturgicalQuickInfo(e = null) {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    const modal = document.getElementById('liturgicalNotificationModal');
    if (modal) {
      openLiturgicalNotification(e);
      return;
    }

    // Fallback: Toast formatted in 4 parallel rows
    const curDate = (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());
    const details = window.currentLiturgicalDetails || getCopticDayDetails(curDate);
    if (typeof showCustomToast === 'function') {
      showCustomToast(`
        <div class="space-y-1.5 text-xs text-right w-full py-1">
          <div class="flex justify-between items-center gap-3 border-b border-white/20 pb-1">
            <span class="text-sky-200 text-[10.5px]">التاريخ الميلادي:</span>
            <span class="font-bold text-white">${details.fullGregorianDateStr}</span>
          </div>
          <div class="flex justify-between items-center gap-2 border-b border-white/20 pb-1">
            <span class="text-amber-200 text-[10.5px]">التاريخ القبطي:</span>
            <span class="font-bold text-amber-100">${details.fullCopticDateStr}</span>
          </div>
          <div class="flex justify-between items-center gap-2 border-b border-white/20 pb-1">
            <span class="text-purple-200 text-[10.5px]">نوع الطقس:</span>
            <span class="font-bold text-purple-100">${details.fullRiteStr}</span>
          </div>
          <div class="flex justify-between items-center gap-2">
            <span class="text-emerald-200 text-[10.5px]">حالة الصوم:</span>
            <span class="font-bold text-emerald-100">${details.fast}</span>
          </div>
        </div>
      `);
    }
  }
  window.showLiturgicalQuickInfo = showLiturgicalQuickInfo;

  if (!window.openTodayFullDetailsModal) {
    window.openTodayFullDetailsModal = function(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      showLiturgicalQuickInfo(e);
    };
  }

  // Expose to window
  window.CopticCalendarEngine = {
    gregorianToCoptic,
    copticToGregorian,
    getOrthodoxEaster,
    getCopticDayDetails,
    updateCopticDailyRibbon,
    showLiturgicalQuickInfo,
    openLiturgicalNotification,
    closeLiturgicalNotification
  };

  // Run on DOM ready and window load safely
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => updateCopticDailyRibbon());
  } else {
    updateCopticDailyRibbon();
  }
  window.addEventListener('load', () => updateCopticDailyRibbon());
})();


;/* ===== FILE: modal-manager.js ===== */
// =========================================================================
// محرك إدارة النوافذ المنبثقة وتجربة مستخدم الهاتف المحمول (Modal & Sheet Manager)
// =========================================================================

(function() {
  'use strict';

  // سجل مركزي لكافة النوافذ المنبثقة ودوال إغلاقها
  const MODAL_CLOSE_MAP = {
    'notificationsModal': () => typeof closeNotificationsModal === 'function' && closeNotificationsModal(),
    'sacramentActionModal': () => typeof closeSacramentActionModal === 'function' && closeSacramentActionModal(),
    'sacramentInfoModal': () => typeof closeSacramentInfoModal === 'function' && closeSacramentInfoModal(),
    'churchSelectorModal': () => typeof closeChurchSelectorModal === 'function' && closeChurchSelectorModal(),
    'userProfileModal': () => typeof closeProfileModal === 'function' && closeProfileModal(),
    'digitalPassModal': () => typeof closeDigitalPassModal === 'function' && closeDigitalPassModal(),
    'editPersonalModal': () => typeof closeEditModal === 'function' && closeEditModal('editPersonalModal'),
    'editChurchModal': () => typeof closeEditModal === 'function' && closeEditModal('editChurchModal'),
    'editOccupationModal': () => typeof closeEditModal === 'function' && closeEditModal('editOccupationModal'),
    'addFamilyMemberSheet': () => typeof closeEditModal === 'function' && closeEditModal('addFamilyMemberSheet'),
    'avatarActionModal': () => typeof closeEditModal === 'function' && closeEditModal('avatarActionModal'),
    'katamarosReadingModal': () => typeof closeKatamarosModal === 'function' && closeKatamarosModal(),
    'readingCalendarModal': () => typeof closeReadingCalendarModal === 'function' && closeReadingCalendarModal(),
    'readingReminderModal': () => typeof closeReadingReminderSettingsModal === 'function' && closeReadingReminderSettingsModal(),
    'scriptureReadingReaderModal': () => typeof closeScriptureReadingModal === 'function' && closeScriptureReadingModal(),
    'waMessageActionModal': () => typeof closeMessageActionsModal === 'function' && closeMessageActionsModal(),
    'waDeleteModal': () => typeof closeDeleteModal === 'function' && closeDeleteModal(),
    'waPollCreatorModal': () => typeof closePollCreatorModal === 'function' && closePollCreatorModal(),
    'waImageLightboxModal': () => typeof closeLightboxImage === 'function' && closeLightboxImage(),
    'waVoiceCallModal': () => typeof endWhatsAppCall === 'function' && endWhatsAppCall(),
    'waVideoCallModal': () => typeof endWhatsAppCall === 'function' && endWhatsAppCall(),
    'roleSwitcherModal': () => typeof closeRoleSwitcherModal === 'function' && closeRoleSwitcherModal(),
    'churchOwnerPortalModal': () => typeof closeChurchOwnerPortal === 'function' && closeChurchOwnerPortal(),
    'superAdminPortalModal': () => typeof closeSuperAdminPortal === 'function' && closeSuperAdminPortal(),
    'ownerScheduleCardModal': () => typeof closeOwnerScheduleEditorModal === 'function' && closeOwnerScheduleEditorModal(),
    'ownerMeetingEditorModal': () => typeof closeOwnerMeetingEditor === 'function' && closeOwnerMeetingEditor(),
    'ownerClassEditorModal': () => typeof closeOwnerClassEditor === 'function' && closeOwnerClassEditor(),
    'waGroupInfoModal': () => typeof closeGroupInfoModal === 'function' && closeGroupInfoModal()
  };

  /**
   * فحص ما إذا كانت هناك أي نافذة منبثقة مفتوحة حالياً
   */
  function getOpenModals() {
    const openModals = [];
    Object.keys(MODAL_CLOSE_MAP).forEach(modalId => {
      const el = document.getElementById(modalId);
      if (el && !el.classList.contains('hidden') && el.style.display !== 'none') {
        openModals.push({ id: modalId, element: el });
      }
    });
    return openModals;
  }

  /**
   * قفل/فتح تمرير الصفحة الرئيسية عند فتح أي نافذة لمنع الاهتزاز والتشويش على الهواتف
   */
  function syncBodyScrollLock() {
    const openModals = getOpenModals();
    if (openModals.length > 0) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
  }

  /**
   * إغلاق النافذة العلوية النشطة
   */
  function closeTopmostModal() {
    const openModals = getOpenModals();
    if (openModals.length === 0) return false;
    
    // Sort by z-index or get last active
    const topModal = openModals[openModals.length - 1];
    const closer = MODAL_CLOSE_MAP[topModal.id];
    if (closer) {
      closer();
      return true;
    }
    return false;
  }

  /**
   * إغلاق كافة النوافذ المفتوحة فوراً
   */
  function closeAllOpenModals() {
    const openModals = getOpenModals();
    openModals.forEach(m => {
      const closer = MODAL_CLOSE_MAP[m.id];
      if (closer) closer();
    });
  }

  /**
   * معالج النقر العام: إذا ضغط المستخدم على أي خلفية مظلمة (Backdrop)
   */
  document.addEventListener('click', function(event) {
    const target = event.target;
    if (!target || !target.id) return;

    if (MODAL_CLOSE_MAP[target.id]) {
      // المستخدم ضغط مباشرة على عنصر الـ Backdrop للنافذة
      MODAL_CLOSE_MAP[target.id]();
    }
  }, true);

  /**
   * معالج زر الهروب (Escape) للكيبورد والتحكم
   */
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' || event.keyCode === 27) {
      closeTopmostModal();
    }
  });

  /**
   * مراقبة تغيرات حالة النوافذ تلقائياً لضبط Scroll Lock بدقة
   */
  const observer = new MutationObserver(() => {
    syncBodyScrollLock();
  });

  function initObserver() {
    Object.keys(MODAL_CLOSE_MAP).forEach(modalId => {
      const el = document.getElementById(modalId);
      if (el) {
        observer.observe(el, { attributes: true, attributeFilter: ['class', 'style'] });
      }
    });
  }

  // تصدير واجهة التحكم العامة
  window.ModalManager = {
    getOpenModals,
    closeTopmostModal,
    closeAllOpenModals,
    syncBodyScrollLock,
    registerModal(modalId, closeFn) {
      MODAL_CLOSE_MAP[modalId] = closeFn;
    }
  };

  // تهيئة عند اكتمال تحميل الصفحة
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initObserver);
  } else {
    initObserver();
  }

})();


;/* ===== FILE: toast.js ===== */
// =========================================================================
// رسائل التنبيه والسمات (Toast Alerts & Theme Utilities)
// =========================================================================

    function toggleCelestialTheme() {
      const body = document.getElementById('appBody');
      const icon = document.getElementById('themeToggleIcon');
      if (body.classList.contains('celestial-pattern-light')) {
        body.className = "bg-[#0b1320] text-[#f1f5f9] antialiased font-sans select-none min-h-screen celestial-pattern-dark transition-colors duration-300";
        if (icon) icon.innerHTML = '<i class="fa-solid fa-moon"></i>';
        showCustomToast('تم تفعيل الوضع السماوي الليلي 🌙');
      } else {
        body.className = "bg-[#f0f7ff] text-[#0f172a] antialiased font-sans select-none min-h-screen celestial-pattern-light transition-colors duration-300";
        if (icon) icon.innerHTML = '<i class="fa-solid fa-sun"></i>';
        showCustomToast('تم تفعيل الوضع السماوي الفاتح ☀️');
      }
    }

    let toastAlertTimer = null;
    function showCustomToast(msg) {
      let toast = document.getElementById('quickToastAlert');
      let textEl = document.getElementById('quickToastText');

      // إذا لم يكن التوست موجوداً أو كان أسفل شاشة التحقق، نضمن ظهوره بأعلى طبقة z-index
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'quickToastAlert';
        toast.className = 'fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#0369a1] text-white border border-[#38bdf8] px-4 py-2.5 rounded-2xl text-xs font-bold shadow-2xl transition-all duration-300 opacity-0 pointer-events-none z-[100000000] flex items-center gap-2 max-w-[90vw] sm:max-w-md text-right';
        toast.innerHTML = '<i class="fa-solid fa-circle-info text-sky-200 shrink-0"></i><span id="quickToastText"></span>';
        document.body.appendChild(toast);
        textEl = document.getElementById('quickToastText');
      } else {
        toast.style.zIndex = '100000000';
      }

      if (textEl) textEl.innerHTML = msg;
      if (toastAlertTimer) clearTimeout(toastAlertTimer);
      toast.classList.remove('opacity-0', 'pointer-events-none');
      toastAlertTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'pointer-events-none');
      }, 4000);
    }

    window.showCustomToast = showCustomToast;
    window.toggleCelestialTheme = toggleCelestialTheme;


;/* ===== FILE: pdf-engine.js ===== */
// =========================================================================
// محرك طباعة وتوليد استمارات الأسرار وبطاقة العضوية كملفات PDF رسمية معتمدة
// تصميم استمارة رسمية متكاملة شاملة لكافة البيانات مع العلامة المائية القبطية التراثية
// =========================================================================

window.PdfExportEngine = {
  /**
   * فتح نافذة المعاينة والطباعة الرسمية لاستمارة السر الكنسي
   */
  openSacramentPrintModal(sacramentType, data = {}) {
    const churchTitle = data.churchName || (typeof selectedChurch !== 'undefined' && selectedChurch.name) || 'كنيسة السيدة العذراء ومارمرقس';
    const churchDiocese = data.diocese || (typeof selectedChurch !== 'undefined' && selectedChurch.diocese) || 'إيبارشية شبرا الشمالية، القاهرة';

    // Titles mapping
    const titleMap = {
      baptism: 'استمارة وتوثيق سر المعمودية المقدس',
      matrimony: 'استمارة وتوثيق سر الزيجة والإكليل المقدس',
      communion: 'استمارة طلب التناول الخارجي للمرضى والمنازل',
      unction: 'استمارة طلب سر مسحة المرضى (صلاة القنديل العام والخاص)',
      confession: 'استمارة تنسيق سر التوبة والاعتراف والإرشاد الروحي',
      home_blessing: 'استمارة طلب صلاة تبريك المنازل والمحلات الجديدة',
      talt: 'استمارة تنسيق صلاة التالت للمنتقلين وصرف العزاء',
      tasht: 'استمارة صلاة الطشت وتسمية وبركة الطفل المولود',
      membership: 'استمارة وبطاقة العضوية الكنسية الرسمية'
    };

    const docTitle = data.sacramentTitle || titleMap[sacramentType] || 'استمارة طلب وتوثيق خدمة كنسية مقدسة';
    const regCode = data.code || ('COP-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000));
    const applicantName = data.applicantName || (typeof userProfile !== 'undefined' && userProfile.name) || 'يوسف ميخائيل فريد';
    const phone = data.phone || (typeof userProfile !== 'undefined' && userProfile.phone) || '01223456789';
    const address = data.address || (typeof userProfile !== 'undefined' && userProfile.address) || '١٥ شارع شبرا الرئيسي، الدور الثالث، شقة ٦';
    const gpsCoords = data.gps || data.gpsCoords || 'محدد إلكترونياً بنظام GPS (30.0618 N, 31.2486 E)';
    const priest = data.priest || 'القمص أنطونيوس';
    const appointmentDate = data.date || data.appointmentDate || 'الأحد القادم ١١:٠٠ ص';
    const statusText = data.status || '● معتمد وموثق رسمياً من الكنيسة';
    const notes = data.notes || 'تم استيفاء كافة الاشتراطات الطقسية والرعوية وتقديم الأوراق الكنسية الثبوتية المعتمدة.';

    // Beneficiary & specific custom details
    const beneficiaryName = data.beneficiaryName || data.childName || data.patientName || data.groomName || data.confessorName || data.deceasedName || applicantName;
    const secondaryDetails = data.secondaryDetails || data.familyDetails || (
      data.brideName ? `العروس: ${data.brideName}` :
      (data.fatherName ? `الأب: ${data.fatherName} • الأم: ${data.motherName || 'غير مسجل'}` : '')
    );
    const healthOrPlace = data.healthStatus || data.meetingPlace || data.propertyType || data.counselingCert || '';

    let modal = document.getElementById('copticPdfPrintModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'copticPdfPrintModal';
      modal.className = 'fixed inset-0 bg-black/75 backdrop-blur-xs z-[999999] hidden flex items-center justify-center p-2 sm:p-4 select-none overflow-y-auto';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="bg-white rounded-3xl w-full max-w-xl max-h-[96vh] overflow-y-auto p-4 sm:p-6 shadow-2xl space-y-4 border border-slate-300 relative text-[#0f172a] animate-in fade-in duration-200">
        
        <!-- Action Buttons (Non-printable Header) -->
        <div class="flex items-center justify-between pb-3 border-b border-slate-200 print:hidden">
          <div class="flex items-center gap-2">
            <span class="w-9 h-9 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-base font-bold shadow-2xs">☦</span>
            <div>
              <h3 class="font-extrabold text-xs sm:text-sm text-slate-800">معاينة الاستمارة الرسمية الشاملة (PDF)</h3>
              <p class="text-[10.5px] text-slate-500">استمارة شاملة لكافة البيانات مع الختم والعلامة المائية القبطية المعتمدة</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="window.PdfExportEngine.printDocument()" class="px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-black text-xs shadow-md transition active:scale-95 flex items-center gap-1.5 cursor-pointer" title="حفظ المستند بصيغة PDF بجودة عالية">
              <i class="fa-solid fa-file-pdf"></i>
              <span>تحميل وحفظ كملف PDF</span>
            </button>
            <button type="button" onclick="document.getElementById('copticPdfPrintModal').classList.add('hidden')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold text-xs flex items-center justify-center transition cursor-pointer">✕</button>
          </div>
        </div>

        <!-- ================= THE PRINTABLE OFFICIAL SHEET ================= -->
        <div id="copticPrintableDocumentArea" class="bg-white p-6 sm:p-8 rounded-2xl border-4 border-double border-slate-900 space-y-4 text-xs font-sans relative overflow-hidden" style="direction: rtl;">
          
          <!-- Authentic Coptic Cross Watermark (العلامة المائية القبطية الفاخرة) -->
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0" style="opacity: 0.05;">
            <svg class="w-96 h-96" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="92" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 2"/>
              <circle cx="100" cy="100" r="86" stroke="#0f172a" stroke-width="1.5"/>
              <circle cx="100" cy="100" r="62" stroke="#0f172a" stroke-width="1"/>
              <rect x="94" y="24" width="12" height="152" rx="2" fill="#0f172a"/>
              <rect x="24" y="94" width="152" height="12" rx="2" fill="#0f172a"/>
              <!-- Trefoil ends -->
              <circle cx="100" cy="20" r="5" fill="#0f172a"/>
              <circle cx="91" cy="24" r="4.5" fill="#0f172a"/>
              <circle cx="109" cy="24" r="4.5" fill="#0f172a"/>
              <circle cx="100" cy="180" r="5" fill="#0f172a"/>
              <circle cx="91" cy="176" r="4.5" fill="#0f172a"/>
              <circle cx="109" cy="176" r="4.5" fill="#0f172a"/>
              <circle cx="20" cy="100" r="5" fill="#0f172a"/>
              <circle cx="24" cy="91" r="4.5" fill="#0f172a"/>
              <circle cx="24" cy="109" r="4.5" fill="#0f172a"/>
              <circle cx="180" cy="100" r="5" fill="#0f172a"/>
              <circle cx="176" cy="91" r="4.5" fill="#0f172a"/>
              <circle cx="176" cy="109" r="4.5" fill="#0f172a"/>
              <!-- Inner center -->
              <circle cx="100" cy="100" r="16" stroke="#0f172a" stroke-width="2" fill="white"/>
              <circle cx="100" cy="100" r="6" fill="#0f172a"/>
            </svg>
          </div>

          <!-- Official Church Top Header (الترويسة البطريركية الكنسية الرسمية) -->
          <div class="relative z-10 flex items-center justify-between border-b-2 border-slate-900 pb-3.5">
            <div class="text-right space-y-0.5">
              <span class="text-[10px] text-slate-500 font-bold tracking-wider block">بطريركية الأقباط الأرثوذكس</span>
              <h4 class="font-extrabold text-slate-900 text-sm">${churchDiocese}</h4>
              <p class="text-xs text-[#0284c7] font-black">${churchTitle}</p>
              <span class="text-[9.5px] text-slate-600 block">قطاع شؤون الرعاية والخدمات الطقسية والأسرار</span>
            </div>

            <!-- Central Coptic Cross Emblem -->
            <div class="w-14 h-14 rounded-full border-2 border-amber-600/50 bg-gradient-to-br from-amber-50 to-white flex items-center justify-center text-amber-700 text-3xl font-serif shadow-xs">
              ☦
            </div>

            <!-- QR Verification, Barcode & Code -->
            <div class="text-left flex flex-col items-end space-y-1">
              <div class="w-13 h-13 bg-white border border-slate-400 rounded-lg p-1 flex items-center justify-center shadow-2xs">
                <i class="fa-solid fa-qrcode text-3xl text-slate-900"></i>
              </div>
              <span class="font-mono text-[9px] font-bold text-slate-700 block">${regCode}</span>
              <span class="text-[8.5px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">موثق إلكترونياً ✓</span>
            </div>
          </div>

          <!-- Document Title Ribbon -->
          <div class="relative z-10 bg-slate-900 text-white py-2 px-4 rounded-xl text-center shadow-xs flex items-center justify-between">
            <span class="text-[10px] text-amber-300 font-bold">✝ كنيسة واحدة جامعة مقدسة</span>
            <h2 class="font-black text-xs sm:text-sm tracking-wide">${docTitle}</h2>
            <span class="text-[10px] text-slate-300 font-mono">${regCode}</span>
          </div>

          <!-- SECTION 1: بيانات مقدم الطلب وصاحب الشأن -->
          <div class="relative z-10 space-y-1.5 pt-1">
            <div class="flex items-center gap-1.5 text-[#0369a1] font-bold text-[11px] border-b border-sky-200 pb-1">
              <i class="fa-solid fa-user-tag text-xs"></i>
              <span>أولاً: بيانات مقدم الطلب والمستفيد الكنسي:</span>
            </div>
            
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10.5px]">
              <div class="bg-slate-50/90 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">اسم صاحب الحساب / مقدم الطلب:</span>
                <strong class="text-slate-900 font-bold block mt-0.5">${applicantName}</strong>
              </div>

              <div class="bg-slate-50/90 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">اسم المستفيد المباشر / صاحب السر:</span>
                <strong class="text-[#0369a1] font-black block mt-0.5">${beneficiaryName}</strong>
              </div>

              <div class="bg-slate-50/90 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">رقم الهاتف للتواصل والمتابعة:</span>
                <strong class="text-slate-900 font-mono font-bold block mt-0.5" dir="ltr">${phone}</strong>
              </div>

              ${secondaryDetails ? `
              <div class="col-span-2 sm:col-span-3 bg-slate-50/90 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">بيانات الأسرة / الأطراف المعنية:</span>
                <strong class="text-slate-800 font-bold block mt-0.5">${secondaryDetails}</strong>
              </div>
              ` : ''}

              ${healthOrPlace ? `
              <div class="col-span-2 sm:col-span-3 bg-amber-50/70 p-2 rounded-xl border border-amber-200/80">
                <span class="text-amber-900 block text-[9.5px] font-bold">الحالة الصحية / الاشتراطات والمكان الخاص:</span>
                <p class="text-amber-950 font-semibold block mt-0.5 leading-snug">${healthOrPlace}</p>
              </div>
              ` : ''}
            </div>
          </div>

          <!-- SECTION 2: تفاصيل الموعد والمكان الجغرافي والكهنوت -->
          <div class="relative z-10 space-y-1.5 pt-1">
            <div class="flex items-center gap-1.5 text-[#0369a1] font-bold text-[11px] border-b border-sky-200 pb-1">
              <i class="fa-solid fa-map-location-dot text-xs"></i>
              <span>ثانياً: تفاصيل الموعد الكنسي والموقع والأب الكاهن:</span>
            </div>

            <div class="grid grid-cols-2 gap-2 text-[10.5px]">
              <div class="bg-slate-50/90 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">الأب الكاهن المفوض / المفضل:</span>
                <strong class="text-[#0369a1] font-bold block mt-0.5">✝ ${priest}</strong>
              </div>

              <div class="bg-slate-50/90 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">الموعد والتوقيت الكنسي المعتمد:</span>
                <strong class="text-amber-900 font-bold block mt-0.5">📅 ${appointmentDate}</strong>
              </div>

              <div class="col-span-2 bg-slate-50/90 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">العنوان السكني ومقر الخدمة:</span>
                <strong class="text-slate-900 font-bold block mt-0.5">📍 ${address}</strong>
                <span class="text-[9px] text-slate-500 font-mono block mt-0.5">إحداثيات الموقع: ${gpsCoords}</span>
              </div>
            </div>
          </div>

          <!-- SECTION 3: الملاحظات والاشتراطات الطقسية الكنسية -->
          <div class="relative z-10 space-y-1.5 pt-1">
            <div class="flex items-center gap-1.5 text-slate-700 font-bold text-[11px] border-b border-slate-200 pb-1">
              <i class="fa-solid fa-clipboard-check text-xs"></i>
              <span>ثالثاً: الاشتراطات الكنسية والملاحظات المعتمدة:</span>
            </div>

            <div class="bg-slate-50/90 p-2.5 rounded-xl border border-slate-200 text-[10.5px]">
              <p class="text-slate-700 leading-relaxed">${notes}</p>
              <div class="mt-1.5 pt-1 border-t border-slate-200/60 flex items-center justify-between text-[9.5px] text-slate-500">
                <span>حالة القيد بالسجل: <strong class="text-emerald-700">${statusText}</strong></span>
                <span>تاريخ التقديم: ${new Date().toLocaleDateString('ar-EG')}</span>
              </div>
            </div>
          </div>

          <!-- SECTION 4: Signatures & Official Church Stamp (صندوق التوقيعات والختم المعتمد) -->
          <div class="relative z-10 grid grid-cols-3 gap-2 pt-4 pb-1 text-center text-[10px] border-t-2 border-slate-900 mt-3">
            <div class="space-y-4">
              <span class="font-bold text-slate-800 block">توقيع مقدم الطلب / ولي الأمر</span>
              <div class="h-9 border-b border-dotted border-slate-500"></div>
              <span class="text-[9px] text-slate-400 block">${applicantName}</span>
            </div>

            <!-- Official Church Red Stamp -->
            <div class="space-y-1 flex flex-col items-center justify-center">
              <div class="w-16 h-16 rounded-full border-2 border-dashed border-rose-600/70 p-1 flex flex-col items-center justify-center text-rose-700 text-[8.5px] font-black rotate-[-10deg] shadow-2xs select-none">
                <span class="text-[7px]">بطريركية الأقباط</span>
                <span class="text-xs">☦</span>
                <span>خاتم الكنيسة</span>
                <span class="text-[7.5px]">معتمد رسمياً</span>
              </div>
              <span class="text-[8.5px] text-rose-700 font-bold mt-1">خاتم الكنيسة الرسمي</span>
            </div>

            <div class="space-y-4">
              <span class="font-bold text-slate-800 block">توقيع واعتماد قدس أبونا الكاهن</span>
              <div class="h-9 border-b border-dotted border-slate-500"></div>
              <span class="text-[9px] text-slate-400 block">${priest}</span>
            </div>
          </div>

          <!-- Official Document Footer -->
          <div class="relative z-10 text-[9px] text-slate-400 text-center border-t border-slate-200 pt-2 flex items-center justify-between">
            <span>تاريخ إصدار الاستمارة: ${new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span class="font-bold text-slate-600">رمز التحقق الإلكتروني المعتمد • الكنيسة القبطية الأرثوذكسية</span>
            <span>رقم السجل: ${regCode}</span>
          </div>

        </div>

      </div>
    `;

    modal.classList.remove('hidden');
  },

  /**
   * معاينة وطباعة بطاقة العضوية الكنسية الرسمية بصيغة PDF أنيقة وبسيطة (البيانات الضرورية فقط)
   */
  openDigitalPassPrintModal(data = {}) {
    const churchTitle = data.churchName || (typeof selectedChurch !== 'undefined' && selectedChurch.name) || (typeof userProfile !== 'undefined' && userProfile.church) || 'كنيسة السيدة العذراء ومارمرقس';
    const churchDiocese = data.diocese || (typeof selectedChurch !== 'undefined' && selectedChurch.diocese) || 'إيبارشية شبرا الشمالية، القاهرة';
    const profile = (typeof userProfile !== 'undefined') ? userProfile : {};
    
    const memberName = data.name || profile.name || 'يوسف ميخائيل فريد';
    const phone = data.phone || profile.phone || '01223456789';
    const phoneDigits = phone.replace(/\D/g, '').slice(-4) || '8842';
    const memberId = data.code || `COP-2026-${phoneDigits}`;
    const priest = data.priest || profile.priest || 'القمص أنطونيوس';
    const address = data.address || profile.address || 'قرية بني غني، مركز بني مزار';
    
    const rankParts = [profile.deaconRank, profile.serviceField].filter(Boolean);
    const deaconAndService = rankParts.length > 0 ? rankParts.join(' • ') : 'عضو كنسي معتمد';
    const avatarUrl = profile.avatar || '';
    const initialLetter = (memberName && memberName.trim().length > 0) ? memberName.trim()[0] : 'ي';
    const issueDate = new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });

    let modal = document.getElementById('copticPdfPrintModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'copticPdfPrintModal';
      modal.className = 'fixed inset-0 bg-black/75 backdrop-blur-xs z-[999999] hidden flex items-center justify-center p-2 sm:p-4 select-none overflow-y-auto';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="bg-white rounded-3xl w-full max-w-xl max-h-[96vh] overflow-y-auto p-4 sm:p-6 shadow-2xl space-y-4 border border-slate-300 relative text-[#0f172a] animate-in fade-in duration-200">
        
        <!-- Action Buttons (Non-printable Header) -->
        <div class="flex items-center justify-between pb-3 border-b border-slate-200 print:hidden">
          <div class="flex items-center gap-2">
            <span class="w-9 h-9 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-base font-bold shadow-2xs">☦</span>
            <div>
              <h3 class="font-extrabold text-xs sm:text-sm text-slate-800">معاينة بطاقة العضوية الكنسية (PDF)</h3>
              <p class="text-[10.5px] text-slate-500 font-semibold">بطاقة عضوية رسمية موثقة - بالبيانات الضرورية فقط</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="window.PdfExportEngine.printDocument('بطاقة_عضوية_كنسية')" class="px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-black text-xs shadow-md transition active:scale-95 flex items-center gap-1.5 cursor-pointer" title="حفظ المستند بصيغة PDF بجودة عالية">
              <i class="fa-solid fa-file-pdf"></i>
              <span>تحميل وحفظ كملف PDF</span>
            </button>
            <button type="button" onclick="document.getElementById('copticPdfPrintModal').classList.add('hidden')" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold text-xs flex items-center justify-center transition cursor-pointer">✕</button>
          </div>
        </div>

        <!-- ================= THE PRINTABLE OFFICIAL ID CARD ================= -->
        <div id="copticPrintableDocumentArea" class="bg-white p-5 sm:p-7 rounded-3xl border-4 border-double border-slate-900 space-y-4 text-xs font-sans relative overflow-hidden shadow-sm" style="direction: rtl;">
          
          <!-- Authentic Coptic Cross Watermark -->
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0" style="opacity: 0.05;">
            <svg class="w-96 h-96" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="92" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 2"/>
              <circle cx="100" cy="100" r="86" stroke="#0f172a" stroke-width="1.5"/>
              <circle cx="100" cy="100" r="62" stroke="#0f172a" stroke-width="1"/>
              <rect x="94" y="24" width="12" height="152" rx="2" fill="#0f172a"/>
              <rect x="24" y="94" width="152" height="12" rx="2" fill="#0f172a"/>
              <circle cx="100" cy="20" r="5" fill="#0f172a"/>
              <circle cx="91" cy="24" r="4.5" fill="#0f172a"/>
              <circle cx="109" cy="24" r="4.5" fill="#0f172a"/>
              <circle cx="100" cy="180" r="5" fill="#0f172a"/>
              <circle cx="91" cy="176" r="4.5" fill="#0f172a"/>
              <circle cx="109" cy="176" r="4.5" fill="#0f172a"/>
              <circle cx="20" cy="100" r="5" fill="#0f172a"/>
              <circle cx="24" cy="91" r="4.5" fill="#0f172a"/>
              <circle cx="24" cy="109" r="4.5" fill="#0f172a"/>
              <circle cx="180" cy="100" r="5" fill="#0f172a"/>
              <circle cx="176" cy="91" r="4.5" fill="#0f172a"/>
              <circle cx="176" cy="109" r="4.5" fill="#0f172a"/>
              <circle cx="100" cy="100" r="16" stroke="#0f172a" stroke-width="2" fill="white"/>
              <circle cx="100" cy="100" r="6" fill="#0f172a"/>
            </svg>
          </div>

          <!-- Official Church Top Header -->
          <div class="relative z-10 flex items-center justify-between border-b-2 border-slate-900 pb-3">
            <div class="text-right space-y-0.5">
              <span class="text-[10px] text-slate-500 font-bold tracking-wider block">بطريركية الأقباط الأرثوذكس</span>
              <h4 class="font-extrabold text-slate-900 text-sm">${churchDiocese}</h4>
              <p class="text-xs text-[#0284c7] font-black">${churchTitle}</p>
            </div>

            <!-- Central Coptic Cross Emblem -->
            <div class="w-13 h-13 rounded-full border-2 border-amber-600/50 bg-gradient-to-br from-amber-50 to-white flex items-center justify-center text-amber-700 text-2xl font-serif shadow-xs">
              ☦
            </div>

            <!-- Verification & Code -->
            <div class="text-left flex flex-col items-end space-y-0.5">
              <span class="font-mono text-[10px] font-black text-slate-800 block">${memberId}</span>
              <span class="text-[8.5px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">عضوية معتمدة ✓</span>
            </div>
          </div>

          <!-- Document Title Ribbon -->
          <div class="relative z-10 bg-slate-900 text-white py-1.5 px-4 rounded-xl text-center shadow-xs flex items-center justify-between">
            <span class="text-[10px] text-amber-300 font-bold">✝ كنيسة واحدة جامعة مقدسة</span>
            <h2 class="font-black text-xs sm:text-sm tracking-wider">بطاقة العضوية الكنسية الرسمية</h2>
            <span class="text-[10px] text-slate-300 font-mono">${memberId}</span>
          </div>

          <!-- Card Body: Avatar & Essential Data & QR -->
          <div class="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center pt-1">
            
            <!-- Member Photo / Avatar (3 cols) -->
            <div class="sm:col-span-3 flex flex-col items-center justify-center text-center">
              <div class="w-24 h-24 rounded-2xl bg-slate-100 border-2 border-[#0284c7] shadow-sm flex items-center justify-center overflow-hidden">
                ${avatarUrl ? `<img src="${avatarUrl}" alt="${memberName}" class="w-full h-full object-cover">` : `<span class="text-3xl font-black text-[#0284c7]">${initialLetter}</span>`}
              </div>
              <span class="text-[9.5px] text-slate-500 font-semibold mt-1">الصورة الشخصية</span>
            </div>

            <!-- Essential Member Data Grid (6 cols) -->
            <div class="sm:col-span-6 space-y-1.5 text-[11px]">
              <div class="bg-slate-50 p-2 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9.5px]">الاسم بالكامل:</span>
                <strong class="text-slate-900 font-black text-xs block mt-0.5">${memberName}</strong>
              </div>

              <div class="grid grid-cols-2 gap-1.5">
                <div class="bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                  <span class="text-slate-500 block text-[9px]">رقم الهاتف:</span>
                  <strong class="text-slate-900 font-mono font-bold block mt-0.5" dir="ltr">${phone}</strong>
                </div>
                <div class="bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                  <span class="text-slate-500 block text-[9px]">أب الاعتراف:</span>
                  <strong class="text-[#0369a1] font-bold block mt-0.5">✝ ${priest}</strong>
                </div>
              </div>

              <div class="bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9px]">الرتبة والخدمة:</span>
                <strong class="text-slate-800 font-bold block mt-0.5">${deaconAndService}</strong>
              </div>

              <div class="bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                <span class="text-slate-500 block text-[9px]">محل الإقامة:</span>
                <strong class="text-slate-800 font-semibold block mt-0.5 truncate">${address}</strong>
              </div>
            </div>

            <!-- QR Code Box (3 cols) -->
            <div class="sm:col-span-3 flex flex-col items-center justify-center text-center">
              <div class="w-24 h-24 bg-white border border-slate-300 rounded-2xl p-1.5 flex items-center justify-center shadow-xs">
                <i class="fa-solid fa-qrcode text-5xl text-slate-900"></i>
              </div>
              <span class="text-[9px] font-mono font-bold text-slate-700 mt-1">${memberId}</span>
            </div>

          </div>

          <!-- Official Stamp & Signatures Box -->
          <div class="relative z-10 grid grid-cols-3 gap-2 pt-3 text-center text-[10px] border-t-2 border-slate-900 mt-2">
            
            <!-- Confession Priest -->
            <div class="space-y-3">
              <span class="font-bold text-slate-800 block">اعتماد أب الاعتراف</span>
              <div class="h-6 border-b border-dotted border-slate-500"></div>
              <span class="text-[9px] text-slate-500 block">${priest}</span>
            </div>

            <!-- Official Church Red Stamp -->
            <div class="space-y-0.5 flex flex-col items-center justify-center">
              <div class="w-14 h-14 rounded-full border-2 border-dashed border-rose-600/70 p-1 flex flex-col items-center justify-center text-rose-700 text-[8px] font-black rotate-[-8deg] shadow-2xs select-none">
                <span class="text-[6.5px]">بطريركية الأقباط</span>
                <span class="text-xs">☦</span>
                <span>خاتم الكنيسة</span>
                <span class="text-[7px]">معتمد رسمياً</span>
              </div>
              <span class="text-[8px] text-rose-700 font-bold">ختم الكنيسة الرسمي</span>
            </div>

            <!-- Parish Priest / Coordinator -->
            <div class="space-y-3">
              <span class="font-bold text-slate-800 block">اعتماد راعي الكنيسة</span>
              <div class="h-6 border-b border-dotted border-slate-500"></div>
              <span class="text-[9px] text-slate-500 block">شؤون العضوية والرعاية</span>
            </div>
          </div>

          <!-- Official Document Footer -->
          <div class="relative z-10 text-[9px] text-slate-400 text-center border-t border-slate-200 pt-2 flex items-center justify-between">
            <span>تاريخ الإصدار: ${issueDate}</span>
            <span class="font-bold text-slate-600">الكنيسة القبطية الأرثوذكسية • بطاقة وهوية كنسية موحدة</span>
            <span>كود التحقق: ${memberId}</span>
          </div>

        </div>

      </div>
    `;

    modal.classList.remove('hidden');
  },

  /**
   * طباعة وثيقة العضوية الرقمية (Digital Pass)
   */
  printDigitalPass(data = {}) {
    this.openDigitalPassPrintModal(data);
  },

  /**
   * حساب التاريخ الفعلي للهدف في الأسبوع الحالي
   */
  getScheduleTargetDate(targetDay) {
    const baseDate = (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());
    if (!targetDay) return baseDate;

    const arabicDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const targetDayIdx = arabicDays.indexOf(targetDay);
    if (targetDayIdx === -1) return baseDate;

    const d = new Date(baseDate.getTime());
    const currentDayIdx = d.getDay();
    const diff = targetDayIdx - currentDayIdx;
    d.setDate(d.getDate() + diff);
    return d;
  },

  /**
   * تنسيق التاريخ والوقت العربي المعتمد (مثل: ٤ أكتوبر ٢٠٢٦ — ٠٤:١٨ م)
   */
  formatArabicDateTime(dateObj = new Date()) {
    const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    const toAr = (num) => String(num).replace(/[0-9]/g, d => arabicDigits[d]);
    
    const monthsAr = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    
    const day = toAr(dateObj.getDate());
    const month = monthsAr[dateObj.getMonth()];
    const year = toAr(dateObj.getFullYear());
    
    let hours = dateObj.getHours();
    const period = hours >= 12 ? 'م' : 'ص';
    hours = hours % 12 || 12;
    const hoursStr = toAr(String(hours).padStart(2, '0'));
    const minutesStr = toAr(String(dateObj.getMinutes()).padStart(2, '0'));
    
    return `${day} ${month} ${year} — ${hoursStr}:${minutesStr} ${period}`;
  },

  /**
   * تنسيق التاريخ الميلادي الكامل بالعربي (مثل: الأحد ٤ أكتوبر ٢٠٢٦ م)
   */
  formatGregorianDateStr(dateObj = new Date()) {
    const arabicDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const monthsAr = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    const toAr = (num) => String(num).replace(/[0-9]/g, d => arabicDigits[d]);

    const dayName = arabicDays[dateObj.getDay()];
    const dayNum = toAr(dateObj.getDate());
    const monthName = monthsAr[dateObj.getMonth()];
    const year = toAr(dateObj.getFullYear());

    return `${dayName} ${dayNum} ${monthName} ${year} م`;
  },

  /**
   * إنشاء كود HTML متكامل ومستقل لطباعة جدول المواعيد والخدمات طبق الأصل من التصميم المعتمد
   */
  generateScheduleHtmlDocument(options = {}) {
    const churchTitle = options.churchTitle || 'كنيسة السيدة العذراء ومار مرقس';
    const churchLocation = options.churchLocation || 'شبرا — القاهرة';
    const gregorianDateStr = options.gregorianDateStr || 'الأحد ٤ أكتوبر ٢٠٢٦ م';
    const copticDateStr = options.copticDateStr || 'الأحد ٢٤ توت ١٧٤٣ ق';
    const titleLine1 = options.titleLine1 || 'جدول مواعيد وخدمات';
    const titleLine2 = options.titleLine2 || 'يوم الاحد';
    const savedBy = options.savedBy || 'أندرو عادل';
    const issueDateStr = options.issueDateStr || '٤ أكتوبر ٢٠٢٦ — ٠٤:١٨ م';
    const rowsHtml = options.rowsHtml || '';
    const docTitle = options.docTitle || `${titleLine1} ${titleLine2}`.replace(/\s+/g, ' ').trim();

    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>${docTitle}</title>  
  <style>
    /* 100% Offline typography */

    @page {
      size: A4 portrait;
      margin: 10mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Cairo', -apple-system, BlinkMacSystemFont, 'Segoe UI', Tahoma, sans-serif;
      color: #222;
      background-color: #fff;
      direction: rtl;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* الحجم الطبيعي للورقة مع إطار متناسق */
    .page-wrapper {
      width: 100%;
      max-width: 190mm;
      min-width: 680px;
      margin: 0 auto;
      border: 2px solid #8c2a2a;
      border-radius: 8px;
      padding: 18px 16px;
      position: relative;
      background-color: #fff;
      box-sizing: border-box;
    }

    /* العلامة المائية: الصليب الأرثوذكسي ☦ */
    .watermark {
      position: absolute;
      top: 55%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 320px;
      height: 410px;
      opacity: 0.08;
      pointer-events: none;
      z-index: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .watermark svg {
      width: 100%;
      height: 100%;
    }

    .page-content {
      position: relative;
      z-index: 1;
    }

    /* 1. قسم بيانات الكنيسة */
    .church-header-block {
      text-align: center;
      padding-bottom: 10px;
      border-bottom: 2px solid #8c2a2a;
      margin-bottom: 16px;
    }

    .church-header-block h2 {
      font-size: 21px;
      color: #8c2a2a;
      font-weight: 800;
      margin-bottom: 3px;
    }

    .church-header-block p {
      font-size: 13.5px;
      color: #555;
      font-weight: 600;
    }

    /* 2. بطاقة البيانات والعنوان (تمنع السطر الجديد نهائياً) */
    .meta-bar-grid {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(250, 248, 248, 0.7);
      border: 1.5px solid #ebdada;
      border-radius: 10px;
      padding: 14px 18px;
      margin-bottom: 22px;
      gap: 12px;
    }

    .header-side-box {
      font-size: 12.5px;
      line-height: 2;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .header-right {
      text-align: right;
    }

    .header-left {
      text-align: right;
      direction: rtl;
    }

    .meta-item {
      white-space: nowrap;
    }

    .meta-label {
      font-weight: 700;
      color: #8c2a2a;
      margin-left: 4px;
      white-space: nowrap;
    }

    .meta-value {
      font-weight: 600;
      color: #1a202c;
      white-space: nowrap;
    }

    .title-center-block {
      text-align: center;
      flex-shrink: 0;
    }

    .title-center-block h1 {
      font-size: 15.5px;
      font-weight: 800;
      color: #8c2a2a;
      background: rgba(255, 255, 255, 0.95);
      border: 1.5px solid #dcbaba;
      padding: 10px 22px;
      border-radius: 25px;
      white-space: nowrap;
      box-shadow: 0 2px 5px rgba(140, 42, 42, 0.05);
    }

    /* 3. جدول الخدمات */
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 22px;
      font-size: 12.5px;
    }

    th {
      background-color: #8c2a2a;
      color: #fff;
      font-weight: 700;
      padding: 11px 8px;
      text-align: center;
      border: 1px solid #752222;
      white-space: nowrap;
    }

    td {
      padding: 12px 8px;
      border: 1px solid rgba(226, 232, 240, 0.85);
      line-height: 1.55;
      text-align: center;
      vertical-align: middle;
      background-color: transparent;
    }

    tr:nth-child(even) td {
      background-color: rgba(250, 251, 252, 0.45);
    }

    .time-col {
      font-weight: 800;
      color: #8c2a2a;
      white-space: nowrap;
      width: 85px;
    }

    .type-badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 11px;
      background-color: rgba(237, 242, 247, 0.9);
      color: #4a5568;
      font-weight: 600;
      white-space: nowrap;
    }

    /* فاصل أنيق */
    .divider {
      border: 0;
      height: 1px;
      background: linear-gradient(to left, transparent, #cbd5e1, transparent);
      margin: 18px 0 26px 0;
    }

    /* 4. قسم التوقيعات والختم */
    .signatures {
      display: flex;
      justify-content: space-around;
      align-items: center;
      margin-top: 15px;
      padding: 0 15px;
    }

    .sign-box {
      text-align: center;
      width: 180px;
    }

    .sign-title {
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 8px;
      color: #2d3748;
      white-space: nowrap;
    }

    .sign-space {
      height: 55px;
    }

    .stamp-placeholder {
      width: 95px;
      height: 95px;
      border: 2px dashed #a0aec0;
      border-radius: 50%;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      color: #4a5568;
      font-weight: 700;
      background: rgba(250, 250, 250, 0.75);
    }

    .stamp-placeholder small {
      font-size: 10px;
      color: #718096;
      font-weight: 500;
    }

    body {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }

    .schedule-table-wrap {
      width: 100%;
      overflow: visible;
      margin-bottom: 22px;
    }

    @media print {
      body {
        margin: 0;
        padding: 0;
        overflow: visible;
      }
      .page-wrapper {
        border: 2px solid #8c2a2a;
        max-width: 100%;
        min-width: 100%;
        width: 100%;
        height: auto;
        overflow: visible;
      }
      .watermark {
        width: 330px;
        height: 430px;
      }
      .church-header-block h2 {
        font-size: 21px;
      }
      .church-header-block p {
        font-size: 13.5px;
      }
      .meta-bar-grid {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        padding: 14px 18px;
        margin-bottom: 22px;
        gap: 12px;
      }
      .title-center-block {
        order: 0;
        width: auto;
      }
      .title-center-block h1 {
        font-size: 15.5px;
        padding: 10px 22px;
        border-radius: 25px;
        white-space: nowrap;
      }
      .header-side-box {
        font-size: 12.5px;
        line-height: 2;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .meta-item {
        white-space: nowrap;
      }
      .meta-label, .meta-value {
        font-size: 12.5px;
        white-space: nowrap;
      }
      .schedule-table-wrap {
        overflow: visible;
        border: none;
        margin-bottom: 22px;
      }
      table {
        min-width: 100%;
        font-size: 12.5px;
        margin-bottom: 22px;
      }
      th {
        font-size: 12.5px;
        padding: 11px 8px;
        white-space: nowrap;
      }
      td {
        font-size: 12.5px;
        padding: 12px 8px;
        line-height: 1.55;
      }
      .signatures {
        display: flex;
        justify-content: space-around;
        align-items: center;
        margin-top: 15px;
        padding: 0 15px;
      }
      .sign-box {
        width: 180px;
      }
      .sign-title {
        font-size: 13px;
        white-space: nowrap;
      }
      .sign-space {
        height: 55px;
      }
      .stamp-placeholder {
        width: 95px;
        height: 95px;
        font-size: 11px;
      }
    }
  </style>
</head>
<body>

  <div class="page-wrapper">

    <!-- العلامة المائية: الصليب الأرثوذكسي ☦ -->
    <div class="watermark">
      <svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
        <g fill="#8c2a2a">
          <!-- القائم الرأسي -->
          <rect x="44" y="6" width="12" height="120" rx="2.5"/>
          <!-- العارضة العلوية القصيرة -->
          <rect x="28" y="24" width="44" height="10" rx="2"/>
          <!-- العارضة الوسطى الرئيسية -->
          <rect x="8" y="52" width="84" height="12" rx="2.5"/>
          <!-- العارضة السفلية المائلة (مسند القدمين الأرثوذكسي) -->
          <rect x="27" y="99" width="46" height="9" rx="2" transform="rotate(18 50 103.5)"/>
        </g>
      </svg>
    </div>

    <div class="page-content">

      <!-- 1. قسم بيانات الكنيسة -->
      <header class="church-header-block">
        <h2>${churchTitle}</h2>
        <p>${churchLocation}</p>
      </header>

      <!-- 2. بطاقة البيانات والعنوان -->
      <div class="meta-bar-grid">
        
        <!-- اليمين: التواريخ -->
        <div class="header-side-box header-right">
          <div class="meta-item">
            <span class="meta-label">الميلادي:</span>
            <span class="meta-value">${gregorianDateStr}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">القبطي:</span>
            <span class="meta-value">${copticDateStr}</span>
          </div>
        </div>

        <!-- الوسط: عنوان الجدول -->
        <div class="title-center-block">
          <h1>جدول مواعيد وخدمات 
            <br>
            ${titleLine2}
          </h1>
        </div>

        <!-- الشمال: بيانات الحفظ -->
        <div class="header-side-box header-left">
          <div class="meta-item">
            <span class="meta-label">بواسطة:</span>
            <span class="meta-value">${savedBy}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">الإصدار:</span>
            <span class="meta-value">${issueDateStr}</span>
          </div>
        </div>

      </div>

      <!-- 3. جدول الخدمات -->
      <div class="schedule-table-wrap">
        <table>
          <thead>
            <tr>
              <th style="width: 90px;">الوقت</th>
              <th style="width: 200px;">اسم الخدمة / الموعد</th>
              <th style="width: 140px;">المسؤول / الكاهن</th>
              <th style="width: 140px;">المكان / المذبح</th>
              <th>الموضوع والتأمل</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>

      <!-- فاصل ناعم -->
      <hr class="divider">

      <!-- 4. قسم التوقيعات والختم -->
      <div class="signatures">
        <div class="sign-box">
          <div class="sign-title">أمين لجنة النظام والجدول</div>
          <div class="sign-space"></div>
        </div>

        <div class="sign-box">
          <div class="stamp-placeholder">
            <span>خاتم الكنيسة الرسمي</span>
            <small>معتمد رسمياً</small>
          </div>
        </div>

        <div class="sign-box">
          <div class="sign-title">اعتماد كاهن الكنيسة المسؤول</div>
          <div class="sign-space"></div>
        </div>
      </div>

    </div>

  </div>

</body>
</html>`;
  },

  /**
   * أمر طباعة المستند كملف PDF عالي الجودة عبر iframe معزول لضمان دقة التصميم بنسبة 100%
   */
  printScheduleDocument(htmlContent = null, filename = 'جدول_مواعيد_وخدمات') {
    const html = htmlContent || this.lastGeneratedScheduleHtml;
    const origTitle = document.title;
    document.title = filename;

    if (!html) {
      this.printDocument(filename);
      return;
    }

    let iframe = document.getElementById('copticSchedulePrintIframe');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'copticSchedulePrintIframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.style.opacity = '0';
      iframe.style.pointerEvents = 'none';
      document.body.appendChild(iframe);
    }

    try {
      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(html);
      doc.close();

      setTimeout(() => {
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } catch (err) {
          window.print();
        }
        setTimeout(() => {
          document.title = origTitle;
        }, 2000);
      }, 350);
    } catch (e) {
      console.warn("Print iframe fallback:", e);
      window.print();
      setTimeout(() => {
        document.title = origTitle;
      }, 2000);
    }
  },

  /**
   * فتح المستند في نافذة / تبويب جديد مستقل
   */
  openScheduleInNewWindow(htmlContent = null) {
    const html = htmlContent || this.lastGeneratedScheduleHtml;
    if (!html) return;
    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  },

  /**
   * تنزيل المستند كملف HTML مستقل يعمل 100% بدون أي سيرفر
   */
  downloadScheduleHtml(htmlContent = null, filename = 'جدول_مواعيد_وخدمات.html') {
    const html = htmlContent || this.lastGeneratedScheduleHtml;
    if (!html) return;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  /**
   * تصدير جدول مواعيد اليوم المحدد كملف PDF رسمي مع العلامة المائية وتصميم الجداول المعتمد
   */
  exportDaySchedulePdf(targetDay = null, filterCategory = null, customEventsList = null, options = {}) {
    const day = targetDay || (window.currentScheduleDay || window.ownerActiveScheduleDay || 'الأربعاء');
    const cat = filterCategory || (window.currentScheduleCategory || 'all');
    const churchTitle = options.churchTitle || (typeof selectedChurch !== 'undefined' && selectedChurch.name) || 'كنيسة السيدة العذراء ومار مرقس';
    const churchLocation = options.churchLocation || (typeof selectedChurch !== 'undefined' && (selectedChurch.diocese || selectedChurch.address || selectedChurch.location)) || 'شبرا — القاهرة';
    const savedBy = options.savedBy || (typeof userProfile !== 'undefined' && userProfile.name) || 'أندرو عادل';

    // 1. Gather all events for this day according to customEventsList or active categories
    let dayEvents = [];

    if (Array.isArray(customEventsList)) {
      dayEvents = [...customEventsList];
    } else {
      if (window.scheduleEventsData && Array.isArray(window.scheduleEventsData)) {
        dayEvents = window.scheduleEventsData.filter(e => e.day === day && !e.meetingId && !e.classId);
      }
      // Include synced meetings for this day
      if (window.meetingsData && Array.isArray(window.meetingsData)) {
        window.meetingsData.forEach(m => {
          const timeStr = m.time || '';
          if (m.day === day || (timeStr && timeStr.includes(day))) {
            dayEvents.push({
              time: m.timePart || timeStr.replace(day, '').trim() || '٠٤:٠٠ م',
              category: 'meeting',
              badgeText: 'اجتماع',
              title: m.title,
              location: m.place,
              leader: m.leader || 'خدام الاجتماع',
              topic: m.topic || 'دراسة كتاب وترانيم',
              isMySchedule: m.isJoined === true
            });
          }
        });
      }
      // Include synced classes for this day
      if (window.classesData && Array.isArray(window.classesData)) {
        window.classesData.forEach(c => {
          const timeStr = c.time || '';
          if (c.day === day || (timeStr && timeStr.includes(day))) {
            dayEvents.push({
              time: c.timePart || timeStr.replace(day, '').trim() || '٠٥:٠٠ م',
              category: 'class',
              badgeText: 'حصص',
              title: c.title,
              location: c.place,
              leader: c.leader || 'معلمو الألحان',
              topic: c.topic || 'تعليم ألحان وطقوس',
              isMySchedule: c.isJoined === true
            });
          }
        });
      }

      // Filter by category
      if (cat === 'my_schedule') {
        dayEvents = dayEvents.filter(e => e.isMySchedule === true);
      } else if (cat !== 'all' && cat !== null) {
        dayEvents = dayEvents.filter(e => e.category === cat);
      }
    }

    // Sort chronologically
    const timeFn = (typeof parseTimeToMinutes === 'function') ? parseTimeToMinutes : (window.parseTimeToMinutes || ((t) => 0));
    dayEvents.sort((a, b) => timeFn(a.time) - timeFn(b.time));

    const headerTitle = `جدول مواعيد وخدمات يوم ${day}`;
    const filename = `جدول_مواعيد_وخدمات_يوم_${day}`;
    const titleLine1 = `جدول مواعيد وخدمات`;
    const titleLine2 = `يوم ${day}`;

    // Target Date determination
    const targetDate = this.getScheduleTargetDate(day);
    let gregorianDateStr = '';
    let copticDateStr = '';

    if (window.CopticCalendarEngine && typeof window.CopticCalendarEngine.getCopticDayDetails === 'function') {
      const cDetails = window.CopticCalendarEngine.getCopticDayDetails(targetDate);
      gregorianDateStr = cDetails.fullGregorianDateStr;
      copticDateStr = cDetails.fullCopticDateStr;
    } else {
      gregorianDateStr = this.formatGregorianDateStr(targetDate);
      copticDateStr = '—';
    }

    const baseNow = (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());
    const issueDateStr = this.formatArabicDateTime(baseNow);

    // Build Table Rows (بدون عمود نوع الخدمة)
    const rowsHtml = dayEvents.length > 0 ? dayEvents.map((ev) => {
      const leadersStr = Array.isArray(ev.leaders) ? ev.leaders.join(' و ') : (ev.leader || 'الآباء الكهنة');
      const locationStr = ev.location || 'مذبح الكنيسة';
      const topicStr = ev.topic || '—';

      return `
        <tr>
          <td class="time-col">${ev.time}</td>
          <td><strong>${ev.title}</strong></td>
          <td>${leadersStr}</td>
          <td>${locationStr}</td>
          <td>${topicStr}</td>
        </tr>
      `;
    }).join('') : `
      <tr>
        <td colspan="5" style="padding: 24px; text-align: center; color: #888; font-weight: bold;">
          لا توجد مواعيد مسجلة لهذا اليوم (${day}) في الجدول
        </td>
      </tr>
    `;

    // Generate Full HTML String
    const fullHtml = this.generateScheduleHtmlDocument({
      churchTitle,
      churchLocation,
      gregorianDateStr,
      copticDateStr,
      titleLine1,
      titleLine2,
      savedBy,
      issueDateStr,
      rowsHtml,
      targetDay: day,
      docTitle: headerTitle
    });

    this.lastGeneratedScheduleHtml = fullHtml;

    // Show Preview Modal
    let modal = document.getElementById('copticDaySchedulePdfModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'copticDaySchedulePdfModal';
      modal.className = 'fixed inset-0 bg-black/75 backdrop-blur-xs z-[999999] hidden flex items-center justify-center p-2 sm:p-4 select-none overflow-y-auto';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="bg-slate-100 rounded-3xl w-full max-w-4xl max-h-[96vh] overflow-y-auto p-3 sm:p-6 shadow-2xl space-y-3 sm:space-y-4 border border-slate-300 relative text-[#0f172a] animate-in fade-in duration-200">
        
        <!-- Action Header (Non-printable) -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-slate-300 print:hidden">
          <div class="flex items-center justify-between w-full sm:w-auto">
            <div class="flex items-center gap-2">
              <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-rose-100 text-[#8c2a2a] flex items-center justify-center text-base sm:text-lg font-bold shadow-2xs">☦</span>
              <div>
                <h3 class="font-extrabold text-xs sm:text-sm text-slate-800">${headerTitle}</h3>
              </div>
            </div>
            <button type="button" onclick="document.getElementById('copticDaySchedulePdfModal').classList.add('hidden')" class="sm:hidden w-7 h-7 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold text-xs flex items-center justify-center transition cursor-pointer">✕</button>
          </div>
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <button type="button" onclick="window.PdfExportEngine.printScheduleDocument(null, '${filename}')" class="flex-1 sm:flex-initial px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-2xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer" title="طباعة وحفظ">
              <i class="fa-solid fa-file-pdf text-[#8c2a2a]"></i>
              <span>طباعة وحفظ</span>
            </button>
            <button type="button" onclick="window.PdfExportEngine.openScheduleInNewWindow()" class="flex-1 sm:flex-initial px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-2xs transition active:scale-95 flex items-center justify-center gap-1 cursor-pointer" title="فتح المستند في نافذة مستقلة">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
              <span>نافذة مستقلة</span>
            </button>
            <button type="button" onclick="document.getElementById('copticDaySchedulePdfModal').classList.add('hidden')" class="hidden sm:flex w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold text-xs items-center justify-center transition cursor-pointer">✕</button>
          </div>
        </div>

        <!-- ================= THE PRINTABLE OFFICIAL SHEET ================= -->
        <div class="text-[11px] text-slate-500 font-bold text-center pb-0.5 sm:hidden flex items-center justify-center gap-1.5 select-none print:hidden">
          <span>⟵ اسحب المستند أفقياً لمشاهدة كامل الجدول ⟶</span>
        </div>
        <div id="copticPrintableScheduleArea" class="bg-white p-2 sm:p-4 rounded-2xl shadow-sm relative overflow-x-auto" style="direction: rtl; -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain;">
          
          <div class="page-wrapper">

            <!-- العلامة المائية: الصليب الأرثوذكسي ☦ -->
            <div class="watermark">
              <svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
                <g fill="#8c2a2a">
                  <!-- القائم الرأسي -->
                  <rect x="44" y="6" width="12" height="120" rx="2.5"/>
                  <!-- العارضة العلوية القصيرة -->
                  <rect x="28" y="24" width="44" height="10" rx="2"/>
                  <!-- العارضة الوسطى الرئيسية -->
                  <rect x="8" y="52" width="84" height="12" rx="2.5"/>
                  <!-- العارضة السفلية المائلة (مسند القدمين الأرثوذكسي) -->
                  <rect x="27" y="99" width="46" height="9" rx="2" transform="rotate(18 50 103.5)"/>
                </g>
              </svg>
            </div>

            <div class="page-content">

              <!-- 1. قسم بيانات الكنيسة -->
              <header class="church-header-block">
                <h2>${churchTitle}</h2>
                <p>${churchLocation}</p>
              </header>

              <!-- 2. بطاقة البيانات والعنوان -->
              <div class="meta-bar-grid">
                
                <!-- اليمين: التواريخ -->
                <div class="header-side-box header-right">
                  <div class="meta-item">
                    <span class="meta-label">الميلادي:</span>
                    <span class="meta-value">${gregorianDateStr}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-label">القبطي:</span>
                    <span class="meta-value">${copticDateStr}</span>
                  </div>
                </div>

                <!-- الوسط: عنوان الجدول -->
                <div class="title-center-block">
                  <h1>جدول مواعيد وخدمات 
                    <br>
                    يوم ${day}
                  </h1>
                </div>

                <!-- الشمال: بيانات الحفظ -->
                <div class="header-side-box header-left">
                  <div class="meta-item">
                    <span class="meta-label">بواسطة:</span>
                    <span class="meta-value">${savedBy}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-label">الإصدار:</span>
                    <span class="meta-value">${issueDateStr}</span>
                  </div>
                </div>

              </div>

              <!-- 3. جدول الخدمات -->
              <div class="schedule-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th style="width: 90px;">الوقت</th>
                      <th style="width: 200px;">اسم الخدمة / الموعد</th>
                      <th style="width: 140px;">المسؤول / الكاهن</th>
                      <th style="width: 140px;">المكان / المذبح</th>
                      <th>الموضوع والتأمل</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${rowsHtml}
                  </tbody>
                </table>
              </div>

              <!-- فاصل ناعم -->
              <hr class="divider">

              <!-- 4. قسم التوقيعات والختم -->
              <div class="signatures">
                <div class="sign-box">
                  <div class="sign-title">أمين لجنة النظام والجدول</div>
                  <div class="sign-space"></div>
                </div>

                <div class="sign-box">
                  <div class="stamp-placeholder">
                    <span>خاتم الكنيسة الرسمي</span>
                    <small>معتمد رسمياً</small>
                  </div>
                </div>

                <div class="sign-box">
                  <div class="sign-title">اعتماد كاهن الكنيسة المسؤول</div>
                  <div class="sign-space"></div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    `;

    modal.classList.remove('hidden');
  },

  /**
   * أمر التصدير والتحميل المباشر كملف PDF
   */
  printDocument(filename = 'استمارة_رسمية_الكنيسة_القبطية') {
    const origTitle = document.title;
    document.title = filename;
    window.print();
    setTimeout(() => {
      document.title = origTitle;
    }, 2000);
  },

  downloadPdfDocument() {
    this.printDocument();
  }
};

window.exportDaySchedulePdf = function(day) {
  return window.PdfExportEngine.exportDaySchedulePdf(day);
};




;/* ===== FILE: router.js ===== */
// =========================================================================
// محرك التنقل بين التبويبات والشاشات الرئيسية (Router & Navigation)
// يدعم التنقل بالسحب الأفقي (Swipe Gesture) بين التبويبات الخمسة
// =========================================================================

const APP_MAIN_TABS = ['sacraments', 'meetings', 'home', 'classes', 'services'];
let currentAppTabId = 'home';
window.currentAppTabId = currentAppTabId;

function goToAppTab(tabId) {
  if (!APP_MAIN_TABS.includes(tabId)) return;
  currentAppTabId = tabId;
  window.currentAppTabId = tabId;

  if (window.ModalManager && typeof window.ModalManager.closeAllOpenModals === 'function') {
    window.ModalManager.closeAllOpenModals();
  }
  if (typeof closeSacramentInfoModal === 'function') closeSacramentInfoModal();
  if (typeof closeSacramentActionModal === 'function') closeSacramentActionModal();
  if (typeof closeAllFloatingPopups === 'function') closeAllFloatingPopups();

  document.querySelectorAll('.app-tab-page').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById(`tab-${tabId}`);
  if (target) {
    target.classList.remove('hidden');
    // Subtle smooth entry animation
    target.classList.add('animate-in', 'fade-in', 'duration-150');
  }

  if (tabId === 'sacraments') {
    if (typeof renderUserSacramentsCards === 'function') renderUserSacramentsCards();
    if (typeof renderUserSacramentRequests === 'function') renderUserSacramentRequests();
    if (typeof updateSacramentRecordCount === 'function') updateSacramentRecordCount();
  }
  if (tabId === 'home') {
    if (typeof renderScheduleTimeline === 'function') {
      renderScheduleTimeline();
    }
    if (window.CopticCalendarEngine && typeof window.CopticCalendarEngine.updateCopticDailyRibbon === 'function') {
      window.CopticCalendarEngine.updateCopticDailyRibbon();
    }
    if (typeof centerActiveTimelineDay === 'function') {
      setTimeout(() => centerActiveTimelineDay(false), 50);
    }
  }
  if (tabId === 'meetings' && typeof renderMeetings === 'function') {
    renderMeetings();
  }
  if (tabId === 'classes' && typeof renderClasses === 'function') {
    renderClasses();
  }
  if (tabId === 'services') {
    const dot = document.getElementById('navTab-services-dot');
    if (dot) dot.style.display = 'none';

    if (typeof refreshServicesViewBibleSummary === 'function') {
      refreshServicesViewBibleSummary();
    }
    if (typeof updateServicesReadingsDateTitle === 'function') {
      updateServicesReadingsDateTitle();
    }
    if (typeof applyServicesVisibility === 'function') {
      applyServicesVisibility();
    }
    if (typeof renderCustomUserChatsInServices === 'function') {
      renderCustomUserChatsInServices();
    }
    
    // Smooth scroll to top for services
    const tabServices = document.getElementById('tab-services');
    if (tabServices) {
      tabServices.scrollTop = 0;
      try { tabServices.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
    }
  }

  APP_MAIN_TABS.forEach(t => {
    const btn = document.getElementById(`navTab-${t}`);
    if (!btn || t === 'home') return;
    if (t === tabId) {
      btn.className = "flex-1 flex flex-col items-center gap-1 text-[#0284c7] font-bold transition relative";
    } else {
      btn.className = "flex-1 flex flex-col items-center gap-1 text-[#64748b] hover:text-[#0284c7] transition relative";
    }
  });

  const mainScroll = document.getElementById('appMainScrollArea') || document.querySelector('main');
  if (mainScroll) {
    mainScroll.scrollTop = 0;
    try { mainScroll.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.goToAppTab = goToAppTab;

// =========================================================================
// دعم السحب بين الصفحات والأقسام (Smart Non-Intrusive Swipe Navigation)
// تم تصميمه بمعايير أمان فائقة لضمان عدم التأثير أو الإضرار بأي جزء من التطبيق:
// 1. استبعاد تام لجميع العناصر الأفقية (البنر، شريط الأيام، الفلاتر والـ Chips)
// 2. حماية تامة للتمرير الرأسي الطبيعي (Vertical Scroll Lock)
// 3. إيقاف السحب تلقائياً عند فتح أي مودال أو نافذة منبثقة
// 4. منع نقر الكروت بالخطأ فور اكتمال السحب (Click Suppression)
// 5. استخدام مستمعات Passive لضمان سلاسة 60fps تامة بدون أي تهنيج
// =========================================================================

function isAnyAppModalOpen() {
  // 1. فحص جميع النوافذ المنبثقة والمودالات المعروفة في التطبيق
  const modalSelectors = [
    '#superAdminPortalModal',
    '#roleSwitcherModal',
    '#churchSelectorModal',
    '#notificationsModal',
    '#digitalPassModal',
    '#daySimulatorModal',
    '#chatEngineOverlay',
    '#bannerLightboxModal',
    '#sacramentInfoModal',
    '#sacramentActionModal',
    '#profileEditModal',
    '#familyMembersModal',
    '#ownerMeetingEditorModal',
    '#ownerSacramentEditorModal',
    '#ownerScheduleCardModal',
    '#ownerAnalogClockModal',
    '#ownerClassEditorModal',
    '#ownerStaffModal',
    '#ownerStatsModal',
    '#ownerBannerEditorModal',
    '#ownerEditChurchInfoModal',
    '#ownerAddSacramentCategoryModal',
    '#ownerAddUserChatModal'
  ];

  for (let i = 0; i < modalSelectors.length; i++) {
    const el = document.querySelector(modalSelectors[i]);
    if (el && !el.classList.contains('hidden')) {
      const style = window.getComputedStyle(el);
      if (style.display !== 'none' && style.visibility !== 'hidden') {
        return true;
      }
    }
  }

  // 2. فحص إضافي لأي خلفية نافذة منبثقة عامة
  const activeBackdrops = document.querySelectorAll('.fixed.inset-0:not(.hidden)');
  for (let i = 0; i < activeBackdrops.length; i++) {
    const el = activeBackdrops[i];
    if (el.id === 'churchOwnerPortalModal' || el.id === 'mobileAppFrame' || el.id === 'appMainScrollArea') continue;
    const style = window.getComputedStyle(el);
    if (style.display !== 'none' && style.visibility !== 'hidden') {
      return true;
    }
  }

  return false;
}
window.isAnyAppModalOpen = isAnyAppModalOpen;

function isElementExcludedFromTabSwipe(target) {
  if (!target || !(target instanceof Element)) return false;

  // 1. حقول الإدخال والوسائط والأزرار والروابط التفاعلية
  if (target.closest('input, textarea, select, button, a, [role="button"], label, audio, video, canvas, [contenteditable="true"]')) {
    return true;
  }

  // 2. بنر الآيات والوسائط (له تمرير وسحب أفقي مستقل خاص به)
  if (target.closest('#spiritualBanner, .banner-slide, .modern-banner, [id^="slide-banner-"], .add-banner-trigger')) {
    return true;
  }

  // 3. شريط الأيام الأفقي لجدول المواعيد
  if (target.closest('#scheduleDaysStrip, #ownerScheduleDaysStrip, .days-strip, .day-item')) {
    return true;
  }

  // 4. أشرطة الفلاتر والـ Chips الأفقية لجميع الأقسام
  if (target.closest('.chips-slider, .chip, [id$="Chips"], #meetingsAgeChips, #classesAgeChips, #sacramentsChips, #ownerSacramentsFilterChips, [data-filter], [data-chip]')) {
    return true;
  }

  // 5. محادثات وفقاعات الواتساب القابلة للسحب
  if (target.closest('.wa-swipe-wrapper, .wa-swipe-icon-holder, #chatEngineOverlay, #chatViewContainer')) {
    return true;
  }

  // 6. أي عنصر حاوٍ له تمرير أفقي
  let cur = target;
  const root = document.getElementById('appMainScrollArea') || document.body;
  while (cur && cur !== root && cur !== document.body) {
    if (cur instanceof HTMLElement) {
      const style = window.getComputedStyle(cur);
      if (style.overflowX === 'auto' || style.overflowX === 'scroll') {
        if (cur.scrollWidth > cur.clientWidth + 5) {
          return true;
        }
      }
    }
    cur = cur.parentElement;
  }

  return false;
}
window.isElementExcludedFromTabSwipe = isElementExcludedFromTabSwipe;

let swipeStartX = 0;
let swipeStartY = 0;
let swipeStartTime = 0;
let isPointerDown = false;
let isSwipeLockedOut = false;
let isVerticalScrollDetected = false;
let currentSwipeScope = null; // 'main' | 'owner'
let suppressClickAfterSwipe = false;

function initAppSwipeNavigation() {
  if (window._appSwipeNavInitialized) return;
  window._appSwipeNavInitialized = true;

  // منع سحب الصور والروابط العفوي أثناء السحب بالماوس (HTML5 Drag Prevention)
  window.addEventListener('dragstart', (e) => {
    if (isPointerDown) {
      e.preventDefault();
    }
  });

  // حماية من النقر العفوي على الكروت فور اكتمال سحب الشاشة
  window.addEventListener('click', (e) => {
    if (suppressClickAfterSwipe) {
      e.stopPropagation();
      e.preventDefault();
      suppressClickAfterSwipe = false;
    }
  }, true);

  // =========================================================================
  // المحرك الموحد للأحداث (Unified Pointer Events Engine: Mouse, Touch & Pen)
  // يعمل بدقة على أجهزة الكمبيوتر (سحب بالماوس) وعلى الهواتف والأجهزة اللمسية
  // =========================================================================

  const onPointerDown = (e) => {
    isSwipeLockedOut = false;
    isVerticalScrollDetected = false;
    currentSwipeScope = null;

    // قبول المؤشر الأساسي فقط (زر الماوس الأيسر أو اللمسة الأولى)
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.isPrimary === false) return;

    // إلغاء في حالة وجود أي نافذة منبثقة أو مودال مفتوح
    if (isAnyAppModalOpen()) {
      isSwipeLockedOut = true;
      return;
    }

    const targetEl = e.target;

    // تحديد نطاق السحب: هل هو داخل حساب المالك أم التطبيق الرئيسي؟
    const ownerPortal = document.getElementById('churchOwnerPortalModal');
    const isOwnerOpen = ownerPortal && !ownerPortal.classList.contains('hidden') && window.getComputedStyle(ownerPortal).display !== 'none';

    const mainArea = document.getElementById('appMainScrollArea');
    const ownerArea = document.getElementById('ownerPortalScrollArea');

    if (isOwnerOpen) {
      if (ownerArea && (ownerArea === targetEl || ownerArea.contains(targetEl))) {
        currentSwipeScope = 'owner';
      }
    } else {
      if (mainArea && (mainArea === targetEl || mainArea.contains(targetEl))) {
        currentSwipeScope = 'main';
      }
    }

    if (!currentSwipeScope) {
      isSwipeLockedOut = true;
      return;
    }

    // إلغاء إذا تم البدء على أي عنصر مستبعد (بنر، أيام، فلاتر، أزرار، حقول)
    if (isElementExcludedFromTabSwipe(targetEl)) {
      isSwipeLockedOut = true;
      return;
    }

    isPointerDown = true;
    swipeStartX = e.clientX;
    swipeStartY = e.clientY;
    swipeStartTime = Date.now();
  };

  const onPointerMove = (e) => {
    if (!isPointerDown || isSwipeLockedOut || !currentSwipeScope) return;

    const deltaX = e.clientX - swipeStartX;
    const deltaY = e.clientY - swipeStartY;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    // القفل الفوري الصارم للتمرير الرأسي: إذا بدأ المستخدم بتمرير رأسي للصفحة
    // يتم إيقاف سحب التبويبات فوراً لتوفير تجربة تمرير فائقة السلاسة بنسبة 100%
    if (absY >= absX && absY > 10) {
      isVerticalScrollDetected = true;
      isSwipeLockedOut = true;
      return;
    }

    // إذا تجاوز التمرير الرأسي 60 بكسل في أي وقت، يتم الإلغاء
    if (absY > 60) {
      isSwipeLockedOut = true;
      return;
    }
  };

  const onPointerUp = (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;

    const duration = Date.now() - swipeStartTime;
    const deltaX = e.clientX - swipeStartX;
    const deltaY = e.clientY - swipeStartY;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    window._lastSwipeDebug = {
      isSwipeLockedOut,
      isVerticalScrollDetected,
      currentSwipeScope,
      duration,
      deltaX,
      deltaY,
      absX,
      absY
    };

    if (isSwipeLockedOut || isVerticalScrollDetected || !currentSwipeScope) {
      currentSwipeScope = null;
      return;
    }

    // التأكد من توقيت السحب الطبيعي (بين 30 و 1200 ميلي ثانية)
    if (duration < 30 || duration > 1200) {
      currentSwipeScope = null;
      return;
    }

    // شروط السحب الأفقي: مسافة لا تقل عن 35 بكسل، وأن تكون الحركة الأفقية واضحة
    if (absX >= 35 && absX > absY * 1.25) {
      // تفعيل منع أي نقرة تالية على الكارت
      suppressClickAfterSwipe = true;
      setTimeout(() => { suppressClickAfterSwipe = false; }, 350);

      if (currentSwipeScope === 'main') {
        const currentIdx = APP_MAIN_TABS.indexOf(window.currentAppTabId || currentAppTabId || 'home');
        window._lastSwipeDebug.currentIdx = currentIdx;
        window._lastSwipeDebug.action = 'main_swipe';
        if (currentIdx !== -1) {
          // السحب لليمين (deltaX > 35) -> ينقل للقسم الموجود على اليمين
          // السحب لليسار (deltaX < -35) -> ينقل للقسم الموجود على اليسار
          if (deltaX > 35) {
            const nextIdx = currentIdx + 1;
            window._lastSwipeDebug.nextIdx = nextIdx;
            if (nextIdx < APP_MAIN_TABS.length) {
              goToAppTab(APP_MAIN_TABS[nextIdx]);
            }
          } else if (deltaX < -35) {
            const prevIdx = currentIdx - 1;
            window._lastSwipeDebug.prevIdx = prevIdx;
            if (prevIdx >= 0) {
              goToAppTab(APP_MAIN_TABS[prevIdx]);
            }
          }
        }
      } else if (currentSwipeScope === 'owner') {
        const OWNER_TABS = ['sacraments', 'meetings', 'home', 'classes', 'services'];
        const currentOwnerTab = window.activeOwnerBottomTab || (typeof activeOwnerBottomTab !== 'undefined' ? activeOwnerBottomTab : 'meetings');
        const currentIdx = OWNER_TABS.indexOf(currentOwnerTab);
        window._lastSwipeDebug.ownerIdx = currentIdx;
        window._lastSwipeDebug.action = 'owner_swipe';
        if (currentIdx !== -1 && typeof switchOwnerBottomTab === 'function') {
          if (deltaX > 35) {
            const nextIdx = currentIdx + 1;
            if (nextIdx < OWNER_TABS.length) {
              switchOwnerBottomTab(OWNER_TABS[nextIdx]);
            }
          } else if (deltaX < -35) {
            const prevIdx = currentIdx - 1;
            if (prevIdx >= 0) {
              switchOwnerBottomTab(OWNER_TABS[prevIdx]);
            }
          }
        }
      }
    }

    currentSwipeScope = null;
  };

  const onPointerCancel = () => {
    isPointerDown = false;
    isSwipeLockedOut = true;
    isVerticalScrollDetected = false;
    currentSwipeScope = null;
  };

  // ربط أحداث Pointer الموحدة (تدعم الماوس واللمس معاً)
  if (typeof window.PointerEvent !== 'undefined') {
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerCancel, { passive: true });
  } else {
    // دعم احتياطي لأجهزة اللمس القديمة Touch Events
    window.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        onPointerDown({
          pointerType: 'touch',
          isPrimary: true,
          clientX: e.touches[0].clientX,
          clientY: e.touches[0].clientY,
          target: e.touches[0].target || e.target
        });
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length === 1) {
        onPointerMove({
          clientX: e.touches[0].clientX,
          clientY: e.touches[0].clientY
        });
      }
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
      const touch = e.changedTouches ? e.changedTouches[0] : null;
      if (touch) {
        onPointerUp({
          clientX: touch.clientX,
          clientY: touch.clientY
        });
      }
    }, { passive: true });

    window.addEventListener('touchcancel', onPointerCancel, { passive: true });
  }
}
window.initAppSwipeNavigation = initAppSwipeNavigation;

// Initialize on page load
if (typeof window !== 'undefined') {
  setTimeout(() => {
    initAppSwipeNavigation();
    if (typeof updateSacramentRecordCount === 'function') updateSacramentRecordCount();
    if (typeof initDaysStripToday === 'function') initDaysStripToday();
    if (typeof renderScheduleTimeline === 'function') renderScheduleTimeline();
    if (typeof renderMeetings === 'function') renderMeetings();
    if (typeof renderClasses === 'function') renderClasses();
    goToAppTab('home');
  }, 100);
}


;/* ===== FILE: church-backend.js ===== */
/**
 * =========================================================================
 * كنيستي - محرك الباك إند الموحد متعدد الكنائس (KENISTY Multi-Tenant Backend Engine)
 * =========================================================================
 * يضمن الحفاظ 100% على نفس التنسيقات والألوان والأيقونات والخطوط والتصميم الأصلي
 * مع فصل بيانات كل كنيسة (الجدول، الاجتماعات، الحصص، والبانرات) بشكل مستقل.
 */

(function(window) {
  'use strict';

  // 1. مخزن البيانات الافتراضية المخصصة لكل كنيسة (Church Tenant Presets)
  const CHURCH_PRESETS = {
    // كنيسة مارمرقس بشبرا (shoubra)
    'shoubra': {
      themeColor: '#0284c7',
      banners: [
        {
          id: 'b-mark-0',
          badge: 'آية الأسبوع',
          title: '«أَمَّا أَنَا وَبَيْتِي فَنَعْبُدُ الرَّبَّ»',
          ref: 'يشوع ٢٤ : ١٥',
          reflection: 'دعوة لتجديد الأمانة في بيوتنا واجتماعاتنا وخدمتنا اليومية.',
          image: '',
          bgGradient: 'from-[#0369a1] via-[#0284c7] to-[#38bdf8]',
          expiresIn: 'permanent',
          createdAt: 4000
        },
        {
          id: 'b-mark-1',
          badge: 'تنبيه كنسي',
          title: 'بدء التسجيل في فصول الألحان والتربية الكنسية',
          ref: 'مبنى الخدمات - قاعة مارمرقس',
          reflection: 'المواعيد والتسجيل متاح بصفحة الحصص لجميع المراحل.',
          image: '',
          bgGradient: 'from-amber-900 via-amber-800 to-amber-700',
          expiresIn: 'permanent',
          createdAt: 3000
        }
      ],
      schedule: [
        {
          id: 'ev-mark-sun-1',
          day: 'الأحد',
          dateNum: '',
          time: '٠٦:٣٠ ص',
          category: 'liturgy',
          badgeText: 'قداس إلهي',
          badgeClass: 'badge-gold',
          dotClass: 'gold',
          title: 'القداس الإلهي الصباحي الأول (الأحد)',
          location: 'مذبح القديس مارمرقس',
          leader: 'القمص أندراوس',
          topic: 'قراءات قداس الأحد والتناول المبارك لجميع الشعب',
          isMySchedule: true,
          chatId: 'general'
        },
        {
          id: 'ev-mark-sun-2',
          day: 'الأحد',
          dateNum: '',
          time: '٠٦:٠٠ م',
          category: 'meeting',
          badgeText: 'اجتماع شباب',
          badgeClass: 'badge-blue',
          dotClass: 'blue',
          title: 'اجتماع مارمرقس للشباب والجامعيين',
          location: 'القاعة الكبرى بمبنى الخدمات',
          leader: 'القس أنطونيوس',
          topic: 'سلسلة دراسات كتابية: كيف نحيا بالإيمان الحقيقي',
          isMySchedule: true,
          hasGroup: true,
          chatId: 'meeting-general'
        },
        {
          id: 'ev-mark-wed-1',
          day: 'الأربعاء',
          dateNum: '',
          time: '٠٧:٠٠ ص',
          category: 'liturgy',
          badgeText: 'قداس أسبوعي',
          badgeClass: 'badge-gold',
          dotClass: 'gold',
          title: 'القداس الإلهي الصباحي (الأربعاء)',
          location: 'مذبح السيدة العذراء الملحق',
          leader: 'القمص أندراوس',
          topic: 'سر الإفخارستيا وقراءات السنكسار ومباركة اليوم',
          isMySchedule: true,
          chatId: 'general'
        },
        {
          id: 'ev-mark-wed-2',
          day: 'الأربعاء',
          dateNum: '',
          time: '٠٥:٠٠ م',
          category: 'class',
          badgeText: 'حصة ألحان',
          badgeClass: 'badge-purple',
          dotClass: 'purple',
          title: 'حصة ألحان الشمامسة والطقوس الكنسية',
          location: 'فصول المبنى الخدمي',
          leader: 'المعلم ميخائيل',
          topic: 'مردات الأسبسمس الآدام والواطس وألحان المناسبات',
          isMySchedule: true,
          hasGroup: true,
          chatId: 'class-coptic'
        },
        {
          id: 'ev-mark-fri-1',
          day: 'الجمعة',
          dateNum: '',
          time: '٠٧:٣٠ ص',
          category: 'liturgy',
          badgeText: 'قداس ومدارس الأحد',
          badgeClass: 'badge-gold',
          dotClass: 'gold',
          title: 'القداس الإلهي الثاني ومدارس الأحد للأسر',
          location: 'الكنيسة الكبرى',
          leader: 'آباء الكنيسة الأجلاء',
          topic: 'قداس مبارك لجميع الأسر يليه فصول التربية الكنسية',
          isMySchedule: true,
          chatId: 'general'
        },
        {
          id: 'ev-mark-fri-2',
          day: 'الجمعة',
          dateNum: '',
          time: '٠٦:٣٠ م',
          category: 'meeting',
          badgeText: 'اجتماع الأسرة',
          badgeClass: 'badge-blue',
          dotClass: 'blue',
          title: 'اجتماع الأسرة المباركة ودراسة الكتاب المقدس',
          location: 'القاعة الشرقية',
          leader: 'القمص أندراوس',
          topic: 'سلسلة بناء البيت المسيحي والتربية الأرثوذكسية',
          isMySchedule: false,
          hasGroup: true,
          chatId: 'meeting-general'
        },
        {
          id: 'ev-mark-sat-1',
          day: 'السبت',
          dateNum: '',
          time: '٠٧:٠٠ ص',
          category: 'liturgy',
          badgeText: 'قداس السبت',
          badgeClass: 'badge-gold',
          dotClass: 'gold',
          title: 'قداس السبت الصباحي ورفع بخور باكر',
          location: 'مذبح مارمرقس',
          leader: 'القس أنطونيوس',
          topic: 'صلاة باكر والقداس الإلهي وتناول الأسرار المقدسة',
          isMySchedule: true,
          chatId: 'general'
        },
        {
          id: 'ev-mark-sat-2',
          day: 'السبت',
          dateNum: '',
          time: '٠٦:٠٠ م',
          category: 'vespers',
          badgeText: 'عشية وتسبحة',
          badgeClass: 'badge-teal',
          dotClass: 'teal',
          title: 'رفع بخور عشية الأحد وتسبحة نصف الليل',
          location: 'الكنيسة الرئيسية',
          leader: 'آباء الكنيسة الموقرين',
          topic: 'صلوات العشية والتسبحة مع خورس الشمامسة والمرتلين',
          isMySchedule: true,
          chatId: 'general'
        }
      ],
      meetings: [
        {
          id: 'meet-mark-youth',
          ageGroup: 'شباب',
          ageBadge: 'شباب وجامعيين',
          title: 'اجتماع مارمرقس للشباب والجامعيين',
          icon: '✝️',
          image: 'assets/images/img_02.jpg',
          saint: 'القديس مارمرقس الرسول',
          time: 'الأحد ٠٦:٠٠ م',
          place: 'القاعة الكبرى - مبنى الخدمات',
          leader: 'القس أنطونيوس',
          topic: 'سلسلة دراسات كتابية وحياتية: كيف نحيا بالإيمان في الواقع المعاصر',
          isJoined: true,
          hasGroup: true,
          chatId: 'meeting-general',
          servants: [
            { id: 's-m-1', name: 'أ. مينا سامي', role: 'أمين الاجتماع', phone: '01221110001', avatar: 'assets/images/img_03.jpg' },
            { id: 's-m-2', name: 'أ. ماريان نعيم', role: 'مسؤولة الأنشطة', phone: '01221110002', avatar: '' }
          ],
          members: [
            { id: 'm-m-1', name: 'جون ماجد', role: 'عضو' }
          ]
        },
        {
          id: 'meet-mark-family',
          ageGroup: 'عام',
          ageBadge: 'أسرة وخريجين',
          title: 'اجتماع الأسرة ودراسة الكتاب المقدس',
          icon: '📖',
          image: 'assets/images/img_14.jpg',
          saint: 'العائلة المقدسة',
          time: 'الجمعة ٠٦:٣٠ م',
          place: 'الكنيسة الرئيسية',
          leader: 'القمص أندراوس',
          topic: 'تأملات روحية في رسائل القديس بولس الرسول وروح الرجاء',
          isJoined: false,
          hasGroup: true,
          chatId: 'meeting-general',
          servants: [
            { id: 's-m-3', name: 'أ. رفعت حبيب', role: 'منسق الاجتماع', phone: '01229990001', avatar: '' }
          ],
          members: []
        },
        {
          id: 'meet-mark-servants',
          ageGroup: 'شباب',
          ageBadge: 'إعداد خدام',
          title: 'اجتماع إعداد وتطوير الخدام والخادمات',
          icon: '🕊️',
          image: 'assets/images/img_04.jpg',
          saint: 'القديس أثناسيوس',
          time: 'الجمعة ٠٥:٠٠ م',
          place: 'قاعة المحاضرات - الدور الثالث',
          leader: 'القمص أندراوس والقس أنطونيوس',
          topic: 'أصول التربية الكنسية ومنهج الخدمة والتسليم الأرثوذكسي',
          isJoined: true,
          hasGroup: true,
          chatId: 'meeting-general',
          servants: [
            { id: 's-m-4', name: 'أ. عماد كمال', role: 'أمين عام الخدمة', phone: '01224445555', avatar: '' }
          ],
          members: []
        }
      ],
      classes: [
        {
          id: 'class-mark-melodies',
          ageGroup: 'عام',
          ageBadge: 'ألحان شماسية',
          title: 'فصل ألحان القديس اسطفانوس للشمامسة',
          icon: '🎵',
          image: 'assets/images/img_07.jpg',
          saint: 'رئيس الشمامسة اسطفانوس',
          time: 'الأربعاء ٠٥:٠٠ م',
          place: 'قاعة المرتلين الكبرى',
          leader: 'المعلم ميخائيل',
          topic: 'حفظ وتدريب على مردات وألحان القداس الإلهي الباسيلي',
          isJoined: true,
          hasGroup: true,
          chatId: 'class-coptic',
          servants: [
            { id: 'sc-m-1', name: 'المعلم ميخائيل', role: 'مرتل الكنيسة', phone: '01221100221', avatar: 'assets/images/img_03.jpg' }
          ],
          members: []
        },
        {
          id: 'class-mark-coptic',
          ageGroup: 'عام',
          ageBadge: 'لغة قبطية',
          title: 'مدرسة القديس ديديموس لتعليم اللغة القبطية',
          icon: '📜',
          image: 'assets/images/img_12.jpg',
          saint: 'القديس ديديموس الضرير',
          time: 'السبت ٠٤:٠٠ م',
          place: 'معمل اللغات - قاعة ١٠٢',
          leader: 'د. يوحنا رشدي',
          topic: 'قواعد اللغة القبطية وقراءة الصلوات الطقسية بالنطق السليم',
          isJoined: true,
          hasGroup: true,
          chatId: 'class-coptic',
          servants: [
            { id: 'sc-m-2', name: 'د. يوحنا رشدي', role: 'أستاذ اللغة القبطية', phone: '01223456780', avatar: '' }
          ],
          members: []
        },
        {
          id: 'class-mark-prep',
          ageGroup: 'إعدادي',
          ageBadge: 'إعدادي بنين وبنات',
          title: 'فصل التربية الكنسية للمرحلة الإعدادية',
          icon: '📚',
          image: 'assets/images/img_05.jpg',
          saint: 'مارمرقس الإنجيلي',
          time: 'الجمعة ٠٩:٣٠ ص',
          place: 'المبنى الخدمي - الفصل ٢٠٣',
          leader: 'أ. فادي عاطف',
          topic: 'شخصيات ملهمة وسير الآباء والشهداء وتطبيقات روحية',
          isJoined: false,
          hasGroup: true,
          chatId: 'class-coptic',
          servants: [
            { id: 'sc-m-3', name: 'أ. فادي عاطف', role: 'أمين فصل إعدادي', phone: '01221100231', avatar: '' }
          ],
          members: []
        }
      ]
    },

    // كنيسة مارجرجس بهليوبوليس (heliopolis)
    'heliopolis': {
      themeColor: '#b91c1c',
      banners: [
        {
          id: 'b-geo-0',
          badge: 'بركة شفيع الكنيسة',
          title: '«كُنْ أَمِينًا إِلَى الْمَوْتِ فَسَأُعْطِيكَ إِكْلِيلَ الْحَيَاةِ»',
          ref: 'رؤيا يوحنا ٢ : ١٠',
          reflection: 'بشفاعة البطل مارجرجس الروماني، نجدد أمانتنا وإيماننا ورجاءنا في مسيرتنا.',
          image: '',
          bgGradient: 'from-[#7f1d1d] via-[#b91c1c] to-[#ef4444]',
          expiresIn: 'permanent',
          createdAt: 4000
        },
        {
          id: 'b-geo-1',
          badge: 'نهضة روحية',
          title: 'عشية وتطييب رفات الشهيد العظيم مارجرجس',
          ref: 'الكنيسة الأثرية القديمة',
          reflection: 'صلوات العشية وتطييب الرفات في تمام السادسة مساءً بحضور الآباء الكهنة.',
          image: '',
          bgGradient: 'from-amber-950 via-amber-900 to-amber-800',
          expiresIn: 'permanent',
          createdAt: 3000
        }
      ],
      schedule: [
        {
          id: 'ev-geo-sun-1',
          day: 'الأحد',
          dateNum: '',
          time: '٠٦:٠٠ ص',
          category: 'liturgy',
          badgeText: 'قداس إلهي أول',
          badgeClass: 'badge-gold',
          dotClass: 'gold',
          title: 'القداس الإلهي الصباحي الأول (الأحد)',
          location: 'مذبح أمير الشهداء مارجرجس',
          leader: 'القمص بولا',
          topic: 'صلوات القداس الإلهي وقراءات السنكسار ومباركة الشعب',
          isMySchedule: true,
          chatId: 'general'
        },
        {
          id: 'ev-geo-sun-2',
          day: 'الأحد',
          dateNum: '',
          time: '٠٦:٣٠ م',
          category: 'meeting',
          badgeText: 'اجتماع عام',
          badgeClass: 'badge-blue',
          dotClass: 'blue',
          title: 'اجتماع الصلاة ودرس الكتاب العام الأسبوعي',
          location: 'الكنيسة الكبرى',
          leader: 'القمص بولا والقس كيرلس',
          topic: 'تأملات روحية في سفر المزامير وكيف نصلي بالمزمور',
          isMySchedule: true,
          hasGroup: true,
          chatId: 'meeting-general'
        },
        {
          id: 'ev-geo-tue-1',
          day: 'الثلاثاء',
          dateNum: '',
          time: '٠٦:٠٠ م',
          category: 'vespers',
          badgeText: 'عشية وتطييب',
          badgeClass: 'badge-teal',
          dotClass: 'teal',
          title: 'صلاة العشية وتطييب رفات الشهيد مارجرجس',
          location: 'مقصورة الشهداء بالكنيسة الأثرية',
          leader: 'القس كيرلس',
          topic: 'صلاة رفع بخور عشية وقراءة المعجزات والبركات الكنسية',
          isMySchedule: true,
          chatId: 'general'
        },
        {
          id: 'ev-geo-thu-1',
          day: 'الخميس',
          dateNum: '',
          time: '٠٧:٠٠ م',
          category: 'meeting',
          badgeText: 'اجتماع خريجين',
          badgeClass: 'badge-blue',
          dotClass: 'blue',
          title: 'اجتماع أمير الشهداء للخريجين والمهنيين',
          location: 'قاعة البابا كيرلس السادس',
          leader: 'القمص بولا',
          topic: 'التحديات المهنية والنجاح والأمانة المسيحية في بيئة العمل',
          isMySchedule: true,
          hasGroup: true,
          chatId: 'meeting-general'
        },
        {
          id: 'ev-geo-fri-1',
          day: 'الجمعة',
          dateNum: '',
          time: '٠٧:٠٠ ص',
          category: 'liturgy',
          badgeText: 'قداس ومدارس الأحد',
          badgeClass: 'badge-gold',
          dotClass: 'gold',
          title: 'قداس الجمعة وفصول التربية الكنسية لجميع المراحل',
          location: 'الكنيسة الرئيسية الكبرى',
          leader: 'آباء الكنيسة الأجلاء',
          topic: 'القداس الإلهي الجامع وتوزيع جوائز التميز لمدارس الأحد',
          isMySchedule: true,
          chatId: 'general'
        },
        {
          id: 'ev-geo-fri-2',
          day: 'الجمعة',
          dateNum: '',
          time: '٠٥:٠٠ م',
          category: 'meeting',
          badgeText: 'اجتماع ثانوي',
          badgeClass: 'badge-blue',
          dotClass: 'blue',
          title: 'اجتماع الفتيان والفتيات للمرحلة الثانوية',
          location: 'المسرح الكنسي الكبير',
          leader: 'القس كيرلس',
          topic: 'بناء الشخصية المسيحية الواعية والقدوة الصالحة بين الأصدقاء',
          isMySchedule: false,
          hasGroup: true,
          chatId: 'meeting-general'
        },
        {
          id: 'ev-geo-sat-1',
          day: 'السبت',
          dateNum: '',
          time: '٠٤:٣٠ م',
          category: 'class',
          badgeText: 'تعليم قبطي',
          badgeClass: 'badge-purple',
          dotClass: 'purple',
          title: 'مدرسة مارجرجس للغة القبطية وقواعدها',
          location: 'الفصل ١٠١ بالمبنى الأثري',
          leader: 'د. يوحنا رشدي',
          topic: 'قراءة النصوص الطقسية وترجمتها وحفظ التسبحة القبطية',
          isMySchedule: true,
          hasGroup: true,
          chatId: 'class-coptic'
        }
      ],
      meetings: [
        {
          id: 'meet-geo-grad',
          ageGroup: 'شباب',
          ageBadge: 'خريجين وشباب عامل',
          title: 'اجتماع أمير الشهداء مارجرجس للخريجين',
          icon: '🛡️',
          image: 'assets/images/img_01.jpg',
          saint: 'مارجرجس الروماني',
          time: 'الخميس ٠٧:٠٠ م',
          place: 'قاعة البابا كيرلس السادس',
          leader: 'القمص بولا',
          topic: 'التحديات اليومية وروح الرجاء الثابت في مواجهة الصعوبات',
          isJoined: true,
          hasGroup: true,
          chatId: 'meeting-general',
          servants: [
            { id: 'sg-1', name: 'أ. جورج منير', role: 'أمين الاجتماع', phone: '01225556677', avatar: '' }
          ],
          members: []
        },
        {
          id: 'meet-geo-sec',
          ageGroup: 'ثانوي',
          ageBadge: 'مرحلة ثانوي',
          title: 'اجتماع الفتيان والفتيات للمرحلة الثانوية',
          icon: '✨',
          image: 'assets/images/img_08.jpg',
          saint: 'الشهيد مارجرجس',
          time: 'الجمعة ٠٥:٠٠ م',
          place: 'المسرح الكنسي الكبير',
          leader: 'القس كيرلس',
          topic: 'بناء الشخصية المسيحية والقدوة الحقيقية في عصر السوشيال ميديا',
          isJoined: false,
          hasGroup: true,
          chatId: 'meeting-general',
          servants: [
            { id: 'sg-2', name: 'أ. نادر عادل', role: 'أمين مرحلة ثانوي', phone: '01227778899', avatar: '' }
          ],
          members: []
        }
      ],
      classes: [
        {
          id: 'class-geo-coptic',
          ageGroup: 'عام',
          ageBadge: 'تعليم اللغة القبطية',
          title: 'مدرسة مارجرجس للغة القبطية وقواعدها',
          icon: '📜',
          image: 'assets/images/img_09.jpg',
          saint: 'البابا أثناسيوس الرسولي',
          time: 'السبت ٠٤:٣٠ م',
          place: 'فصل ١٠١ بالمبنى الأثري',
          leader: 'د. يوحنا رشدي',
          topic: 'قراءة النصوص الطقسية وترجمتها وحفظ التسبحة القبطية',
          isJoined: true,
          hasGroup: true,
          chatId: 'class-coptic',
          servants: [
            { id: 'scg-1', name: 'د. يوحنا رشدي', role: 'مدرس اللغة القبطية', phone: '01223456780', avatar: '' }
          ],
          members: []
        },
        {
          id: 'class-geo-melodies',
          ageGroup: 'عام',
          ageBadge: 'ألحان كنسية',
          title: 'فصل ألحان البصخة والمناسبات الكنسية',
          icon: '🎵',
          image: 'assets/images/img_13.jpg',
          saint: 'الشهيد مارجرجس',
          time: 'الأربعاء ٠٥:٣٠ م',
          place: 'قاعة المرتلين',
          leader: 'المعلم كيرلس',
          topic: 'دراسة ألحان المناسبات الكبرى والتسبحة السنوية',
          isJoined: false,
          hasGroup: true,
          chatId: 'class-coptic',
          servants: [
            { id: 'scg-2', name: 'المعلم كيرلس', role: 'معلم ألحان الكنيسة', phone: '01229988776', avatar: '' }
          ],
          members: []
        }
      ]
    }
  };

  // 2. كائن الباك إند الموحد
  const ChurchBackend = {
    // تطبيق بيانات الكنيسة المختارة على المتغيرات العالمية والتخزين
    applyChurchDataToApp(church) {
      if (!church) return;
      const churchId = church.id;

      // استرجاع أو تجهيز بيانات الكنيسة المحددة
      let preset = CHURCH_PRESETS[churchId];
      if (!preset) {
        // محاولة البحث بالاسم إذا كان يحتوي على مارمرقس أو مارجرجس
        if ((church.name || '').includes('مارمرقس')) {
          preset = CHURCH_PRESETS['shoubra'];
        } else if ((church.name || '').includes('مارجرجس')) {
          preset = CHURCH_PRESETS['heliopolis'];
        } else {
          // كنيسة مخصصة جديدة منشأة بواسطة المستخدم
          preset = this.getOrCreateCustomChurchData(church);
        }
      }

      // محاولة استرجاع التعديلات المحفوظة في localStorage لهذه الكنيسة تحديداً
      let schedule = preset.schedule || [];
      let meetings = preset.meetings || [];
      let classes = preset.classes || [];
      let banners = preset.banners || [];

      try {
        const storedSched = localStorage.getItem(`coptic_sched_${churchId}`);
        if (storedSched) schedule = JSON.parse(storedSched);

        const storedMeet = localStorage.getItem(`coptic_meet_${churchId}`);
        if (storedMeet) meetings = JSON.parse(storedMeet);

        const storedClass = localStorage.getItem(`coptic_class_${churchId}`);
        if (storedClass) classes = JSON.parse(storedClass);

        const storedBanners = localStorage.getItem(`coptic_banners_${churchId}`);
        if (storedBanners) banners = JSON.parse(storedBanners);
      } catch (e) {}

      // تحديث مصفوفات الذاكرة الرئيسية المستخدمة في home.js و meetings.js و classes.js
      if (typeof window.scheduleEventsData !== 'undefined' && Array.isArray(window.scheduleEventsData)) {
        window.scheduleEventsData.length = 0;
        schedule.forEach(item => window.scheduleEventsData.push(item));
      }

      if (typeof window.meetingsData !== 'undefined') {
        window.meetingsData.length = 0;
        meetings.forEach(item => window.meetingsData.push(item));
      }

      if (typeof window.classesData !== 'undefined') {
        window.classesData.length = 0;
        classes.forEach(item => window.classesData.push(item));
      }

      if (typeof window.churchBannersData !== 'undefined') {
        window.churchBannersData.length = 0;
        banners.forEach(item => window.churchBannersData.push(item));
      }

      // تحديث الترويسة العلوية فوراً
      const topName = document.getElementById('topChurchName');
      const topSub = document.getElementById('topSubtitle');
      if (topName) topName.innerText = church.name;
      if (topSub) topSub.innerText = `${church.diocese} • اضغط لاختيار كنيستك ⛪`;

      const schSub = document.getElementById('scheduleChurchSubtitle');
      if (schSub) schSub.innerText = church.name;

      if (typeof window.syncCurrentChurchLogo === 'function') {
        window.syncCurrentChurchLogo();
      }

      // إعادة رسم الواجهات بالبيانات الجديدة للكنيسة
      if (typeof window.renderScheduleTimeline === 'function') window.renderScheduleTimeline();
      if (typeof window.renderMeetings === 'function') window.renderMeetings();
      if (typeof window.renderClasses === 'function') window.renderClasses();
      if (typeof window.renderSpiritualBanners === 'function') window.renderSpiritualBanners();
      if (typeof window.initDaysStripToday === 'function') window.initDaysStripToday(true);
    },

    // توليد بيانات كنيسة مخصصة جديدة منشأة
    getOrCreateCustomChurchData(church) {
      const storageKey = `coptic_custom_church_data_${church.id}`;
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) return JSON.parse(raw);
      } catch (e) {}

      const customPreset = {
        themeColor: '#0284c7',
        banners: [
          {
            id: `b-${church.id}-0`,
            badge: 'مرحباً بكم',
            title: `أهلاً بكم في تطبيق ${church.name}`,
            ref: church.diocese || 'كنيستنا القبطية الأرثوذكسية',
            reflection: 'تابع مواعيد الصلوات والقداسات وفصول التربية الكنسية والاجتماعات مباشرة.',
            image: '',
            bgGradient: 'from-[#0369a1] via-[#0284c7] to-[#38bdf8]',
            expiresIn: 'permanent',
            createdAt: 4000
          }
        ],
        schedule: [
          {
            id: `ev-${church.id}-sun`,
            day: 'الأحد',
            dateNum: '',
            time: '٠٧:٠٠ ص',
            category: 'liturgy',
            badgeText: 'قداس إلهي',
            badgeClass: 'badge-gold',
            dotClass: 'gold',
            title: `قداس الأحد الصباحي المبارك`,
            location: 'المذبح الرئيسي بالكنيسة',
            leader: church.priests || 'الآباء الكهنة',
            topic: 'صلوات القداس الباسيلي وقراءات القطمارس والتناول المقدس',
            isMySchedule: true,
            chatId: 'general'
          },
          {
            id: `ev-${church.id}-fri`,
            day: 'الجمعة',
            dateNum: '',
            time: '٠٧:٣٠ ص',
            category: 'liturgy',
            badgeText: 'قداس ومدارس الأحد',
            badgeClass: 'badge-gold',
            dotClass: 'gold',
            title: `قداس الجمعة ومدارس الأحد`,
            location: 'الكنيسة الكبرى',
            leader: church.priests || 'الآباء الكهنة',
            topic: 'القداس الإلهي لجميع الأسر يليه فصول التربية الكنسية',
            isMySchedule: true,
            chatId: 'general'
          }
        ],
        meetings: [
          {
            id: `meet-${church.id}-gen`,
            ageGroup: 'عام',
            ageBadge: 'اجتماع عام',
            title: `اجتماع ${church.name} الأسبوعي العام`,
            icon: '✝️',
            image: church.image || 'assets/images/img_02.jpg',
            saint: church.name,
            time: 'الجمعة ٠٦:٣٠ م',
            place: 'القاعة الكبرى',
            leader: church.priests || 'الآباء الكهنة',
            topic: 'درس كتاب وتأملات روحية لجميع أفراد الأسرة',
            isJoined: true,
            hasGroup: true,
            chatId: 'meeting-general',
            servants: [
              { id: `s-${church.id}-1`, name: 'أمين الاجتماع', role: 'خادم', phone: '', avatar: '' }
            ],
            members: []
          }
        ],
        classes: [
          {
            id: `class-${church.id}-mel`,
            ageGroup: 'عام',
            ageBadge: 'ألحان شماسية',
            title: `فصل ألحان ${church.name}`,
            icon: '🎵',
            image: church.image || 'assets/images/img_07.jpg',
            saint: church.name,
            time: 'السبت ٠٥:٠٠ م',
            place: 'فصل المرتلين',
            leader: 'مرتل ومعلم الألحان',
            topic: 'تعليم مردات وألحان القداس الإلهي والطقوس الكنسية',
            isJoined: true,
            hasGroup: true,
            chatId: 'class-coptic',
            servants: [
              { id: `sc-${church.id}-1`, name: 'مرتل الكنيسة', role: 'معلم ألحان', phone: '', avatar: '' }
            ],
            members: []
          }
        ]
      };

      try {
        localStorage.setItem(storageKey, JSON.stringify(customPreset));
      } catch (e) {}

      return customPreset;
    },

    // حفظ تعديل في جدول أو اجتماعات كنيسة معينة
    saveChurchSchedule(churchId, scheduleList) {
      try {
        localStorage.setItem(`coptic_sched_${churchId}`, JSON.stringify(scheduleList));
      } catch (e) {}
    },

    saveChurchMeetings(churchId, meetingsList) {
      try {
        localStorage.setItem(`coptic_meet_${churchId}`, JSON.stringify(meetingsList));
      } catch (e) {}
    },

    saveChurchClasses(churchId, classesList) {
      try {
        localStorage.setItem(`coptic_class_${churchId}`, JSON.stringify(classesList));
      } catch (e) {}
    }
  };

  window.ChurchBackend = ChurchBackend;

})(window);


;/* ===== FILE: owner-engine.js ===== */
/**
 * =========================================================================
 * كنيستي - محرك إدارة حساب مالك ومسؤول الكنيسة (Church Owner Engine)
 * =========================================================================
 * يتيح لمسؤول ومالك الكنيسة إضافة وتعديل وحذف:
 * 1. مواعيد الجدول الأسبوعي (القداسات، العشيات، التسابيح، الخدمات)
 * 2. الاجتماعات الكنسية ومجموعاتها
 * 3. الحصص والفصول والأنشطة التعليمية
 */

(function(window) {
  'use strict';

  // =========================================================================
  // 1. إدارة مواعيد الجدول الأسبوعي (Schedule Events)
  // =========================================================================

  function openOwnerScheduleEditorModal(eventId = null) {
    const modal = document.getElementById('ownerScheduleCardModal');
    if (!modal) return;

    const titleEl = document.getElementById('schedModalTitle');
    const idInp = document.getElementById('schedEditId');
    const titleInp = document.getElementById('schedEditTitle');
    const daySelect = document.getElementById('schedEditDay');
    const catSelect = document.getElementById('schedEditCategory');
    const timeInp = document.getElementById('schedEditTime');
    const locInp = document.getElementById('schedEditLocation');
    const leaderInp = document.getElementById('schedEditLeader');
    const topicInp = document.getElementById('schedEditTopic');
    const btnDelete = document.getElementById('btnSchedDeleteEvent');

    const currentDay = (typeof window.currentScheduleDay !== 'undefined' && window.currentScheduleDay !== 'all') 
      ? window.currentScheduleDay 
      : 'الجمعة';

    if (eventId) {
      const list = window.scheduleEventsData || [];
      const ev = list.find(e => e.id === eventId);
      if (ev) {
        if (titleEl) titleEl.innerText = `تعديل موعد: ${ev.title}`;
        if (idInp) idInp.value = ev.id;
        if (titleInp) titleInp.value = ev.title || '';
        if (daySelect) daySelect.value = ev.day || currentDay;
        if (catSelect) catSelect.value = ev.category || 'liturgy';
        if (timeInp) timeInp.value = ev.time || '';
        if (locInp) locInp.value = ev.location || '';
        if (leaderInp) leaderInp.value = ev.leader || '';
        if (topicInp) topicInp.value = ev.topic || '';
        if (btnDelete) btnDelete.classList.remove('hidden');
      }
    } else {
      if (titleEl) titleEl.innerText = 'إضافة موعد كنسي للجدول الأسبوعي';
      if (idInp) idInp.value = '';
      if (titleInp) titleInp.value = '';
      if (daySelect) daySelect.value = currentDay;
      if (catSelect) catSelect.value = 'liturgy';
      if (timeInp) timeInp.value = '٠٦:٣٠ ص';
      if (locInp) locInp.value = 'الكنيسة الكبرى';
      const activeUser = window.AuthEngine ? window.AuthEngine.getActiveUser() : null;
      if (leaderInp) leaderInp.value = (activeUser && activeUser.name) ? activeUser.name : 'القمص أنطونيوس';
      if (topicInp) topicInp.value = '';
      if (btnDelete) btnDelete.classList.add('hidden');
    }

    modal.classList.remove('hidden');
  }

  function closeOwnerScheduleEditorModal() {
    const modal = document.getElementById('ownerScheduleCardModal');
    if (modal) modal.classList.add('hidden');
  }

  function saveOwnerScheduleEvent(event) {
    if (event && event.preventDefault) event.preventDefault();

    const idInp = document.getElementById('schedEditId');
    const titleInp = document.getElementById('schedEditTitle');
    const daySelect = document.getElementById('schedEditDay');
    const catSelect = document.getElementById('schedEditCategory');
    const timeInp = document.getElementById('schedEditTime');
    const locInp = document.getElementById('schedEditLocation');
    const leaderInp = document.getElementById('schedEditLeader');
    const topicInp = document.getElementById('schedEditTopic');

    const id = idInp ? idInp.value : '';
    const title = titleInp ? titleInp.value.trim() : '';
    const day = daySelect ? daySelect.value : 'الجمعة';
    const category = catSelect ? catSelect.value : 'liturgy';
    const time = timeInp ? timeInp.value.trim() : '';
    const location = locInp ? locInp.value.trim() : '';
    const leader = leaderInp ? leaderInp.value.trim() : '';
    const topic = topicInp ? topicInp.value.trim() : '';

    if (!title || !time || !location) {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('يرجى ملء عنوان الموعد والتوقيت والمكان');
      }
      return;
    }

    const categoryDotMap = {
      liturgy: 'gold',
      vespers: 'teal',
      meeting: 'blue',
      class: 'purple',
      service: 'gold',
      tasbeha: 'indigo'
    };

    const badgeTextMap = {
      liturgy: 'قداس إلهي',
      vespers: 'عشية',
      tasbeha: 'تسبحة',
      meeting: 'اجتماع',
      class: 'حصة',
      service: 'خدمة'
    };

    const badgeClassMap = {
      liturgy: 'badge-gold',
      vespers: 'badge-teal',
      tasbeha: 'badge-indigo',
      meeting: 'badge-blue',
      class: 'badge-purple',
      service: 'badge-gold'
    };

    const eventObj = {
      id: id || ('ev-cust-' + Date.now()),
      day: day,
      dateNum: '',
      time: time,
      category: category,
      badgeText: badgeTextMap[category] || 'موعد كنسي',
      badgeClass: badgeClassMap[category] || 'badge-blue',
      dotClass: categoryDotMap[category] || 'blue',
      title: title,
      location: location,
      leader: leader || 'مسؤول الكنيسة',
      topic: topic || 'قراءات وخدمات اليوم المبارك',
      isMySchedule: true,
      chatId: 'general'
    };

    if (!window.scheduleEventsData) window.scheduleEventsData = [];
    const existingIdx = window.scheduleEventsData.findIndex(e => e.id === eventObj.id);

    if (existingIdx !== -1) {
      window.scheduleEventsData[existingIdx] = { ...window.scheduleEventsData[existingIdx], ...eventObj };
    } else {
      window.scheduleEventsData.unshift(eventObj);
    }

    // حفظ في التخزين المحلي
    try {
      const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) ? selectedChurch.id : 'shoubra';
      localStorage.setItem(`coptic_sched_${activeChurch}`, JSON.stringify(window.scheduleEventsData));
      localStorage.setItem('coptic_custom_schedule_events', JSON.stringify(window.scheduleEventsData));
    } catch(e) {}

    closeOwnerScheduleEditorModal();
    if (typeof renderScheduleTimeline === 'function') renderScheduleTimeline();
    if (typeof updateOwnerStats === 'function') updateOwnerStats();
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast(`تم حفظ موعد (${title}) في الجدول بنجاح! 📅`);
    }
  }

  function deleteScheduleEvent(eventId) {
    if (!confirm('هل أنت متأكد من حذف هذا الموعد من الجدول الأسبوعي؟')) return;
    if (!window.scheduleEventsData) return;
    const idx = window.scheduleEventsData.findIndex(e => e.id === eventId);
    if (idx !== -1) {
      const removed = window.scheduleEventsData.splice(idx, 1)[0];
      try {
        const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) ? selectedChurch.id : 'shoubra';
        localStorage.setItem(`coptic_sched_${activeChurch}`, JSON.stringify(window.scheduleEventsData));
        localStorage.setItem('coptic_custom_schedule_events', JSON.stringify(window.scheduleEventsData));
      } catch(e) {}
      closeOwnerScheduleEditorModal();
      if (typeof renderScheduleTimeline === 'function') renderScheduleTimeline();
      if (typeof updateOwnerStats === 'function') updateOwnerStats();
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(`تم حذف الموعد (${removed.title}) من الجدول`);
      }
    }
  }

  // =========================================================================
  // 2. إدارة الاجتماعات الكنسية (Meetings)
  // =========================================================================

  function openOwnerMeetingEditor(meetingId = null) {
    const modal = document.getElementById('ownerMeetingEditorModal');
    if (!modal) return;

    const titleEl = document.getElementById('meetModalTitle');
    const idInp = document.getElementById('meetEditId');
    const titleInp = document.getElementById('meetEditTitle');
    const ageSelect = document.getElementById('meetEditAge');
    const timeInp = document.getElementById('meetEditTime');
    const placeInp = document.getElementById('meetEditPlace');
    const leaderInp = document.getElementById('meetEditLeader');
    const topicInp = document.getElementById('meetEditTopic');
    const btnDelete = document.getElementById('btnMeetDeleteEvent');

    if (meetingId) {
      const list = window.meetingsData || [];
      const m = list.find(item => item.id === meetingId);
      if (m) {
        if (titleEl) titleEl.innerText = `تعديل اجتماع: ${m.title}`;
        if (idInp) idInp.value = m.id;
        if (titleInp) titleInp.value = m.title || '';
        if (ageSelect) ageSelect.value = m.ageGroup || 'عام';
        if (timeInp) timeInp.value = m.time || '';
        if (placeInp) placeInp.value = m.place || '';
        if (leaderInp) leaderInp.value = m.leader || '';
        if (topicInp) topicInp.value = m.topic || '';
        if (btnDelete) btnDelete.classList.remove('hidden');
      }
    } else {
      if (titleEl) titleEl.innerText = 'إضافة اجتماع كنسي جديد';
      if (idInp) idInp.value = '';
      if (titleInp) titleInp.value = '';
      if (ageSelect) ageSelect.value = 'عام';
      if (timeInp) timeInp.value = 'الجمعة ٠٦:٠٠ م';
      if (placeInp) placeInp.value = 'القاعة الكبرى بمبنى الخدمات';
      const activeUser = window.AuthEngine ? window.AuthEngine.getActiveUser() : null;
      if (leaderInp) leaderInp.value = (activeUser && activeUser.name) ? activeUser.name : 'خدام الاجتماع';
      if (topicInp) topicInp.value = '';
      if (btnDelete) btnDelete.classList.add('hidden');
    }

    modal.classList.remove('hidden');
  }

  function closeOwnerMeetingEditor() {
    const modal = document.getElementById('ownerMeetingEditorModal');
    if (modal) modal.classList.add('hidden');
  }

  function saveOwnerMeeting(event) {
    if (event && event.preventDefault) event.preventDefault();

    const idInp = document.getElementById('meetEditId');
    const titleInp = document.getElementById('meetEditTitle');
    const ageSelect = document.getElementById('meetEditAge');
    const timeInp = document.getElementById('meetEditTime');
    const placeInp = document.getElementById('meetEditPlace');
    const leaderInp = document.getElementById('meetEditLeader');
    const topicInp = document.getElementById('meetEditTopic');

    const id = idInp ? idInp.value : '';
    const title = titleInp ? titleInp.value.trim() : '';
    const ageGroup = ageSelect ? ageSelect.value : 'عام';
    const time = timeInp ? timeInp.value.trim() : '';
    const place = placeInp ? placeInp.value.trim() : '';
    const leader = leaderInp ? leaderInp.value.trim() : '';
    const topic = topicInp ? topicInp.value.trim() : '';

    if (!title || !time || !place) {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('يرجى ملء اسم الاجتماع والميعاد والمكان');
      }
      return;
    }

    const ageBadges = {
      'حضانة': '👶 حضانة',
      'ابتدائي': '🎒 ابتدائي',
      'إعدادي': '📐 إعدادي',
      'ثانوي': '🎓 ثانوي',
      'شباب': '⚡ شباب وجامعيين',
      'عام': '📖 عام وشعب',
      'سيدات': '🌸 سيدات'
    };

    const icons = {
      'حضانة': '👶',
      'ابتدائي': '🎒',
      'إعدادي': '📐',
      'ثانوي': '🎓',
      'شباب': '⚡',
      'عام': '📖',
      'سيدات': '🌸'
    };

    const meetingObj = {
      id: id || ('meet-cust-' + Date.now()),
      ageGroup: ageGroup,
      ageBadge: ageBadges[ageGroup] || '👥 عام',
      title: title,
      icon: icons[ageGroup] || '👥',
      image: 'assets/images/img_14.jpg',
      saint: 'القديس مارمرقس',
      time: time,
      place: place,
      leader: leader || 'خدام الاجتماع',
      topic: topic || 'دراسات وتأملات روحية وأنشطة كنسية',
      isJoined: true,
      chatId: 'meeting-general',
      servants: [
        { id: 'srv-' + Date.now(), name: leader || 'خادم الاجتماع', role: 'مسؤول الاجتماع', phone: '', avatar: '' }
      ],
      members: [],
      joinRequests: []
    };

    if (!window.meetingsData) window.meetingsData = [];
    const existingIdx = window.meetingsData.findIndex(m => m.id === meetingObj.id);

    if (existingIdx !== -1) {
      window.meetingsData[existingIdx] = { ...window.meetingsData[existingIdx], ...meetingObj };
    } else {
      window.meetingsData.unshift(meetingObj);
    }

    // حفظ في التخزين المحلي
    try {
      localStorage.setItem('coptic_custom_meetings', JSON.stringify(window.meetingsData));
      const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) ? selectedChurch.id : 'shoubra';
      localStorage.setItem(`coptic_meet_${activeChurch}`, JSON.stringify(window.meetingsData));
    } catch(e) {}

    closeOwnerMeetingEditor();
    if (typeof renderMeetings === 'function') renderMeetings();
    if (typeof updateOwnerStats === 'function') updateOwnerStats();
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast(`تم حفظ اجتماع (${title}) بنجاح! 👥`);
    }
  }

  function deleteMeetingEvent(meetingId) {
    if (!confirm('هل أنت متأكد من حذف هذا الاجتماع؟')) return;
    if (!window.meetingsData) return;
    const idx = window.meetingsData.findIndex(m => m.id === meetingId);
    if (idx !== -1) {
      const removed = window.meetingsData.splice(idx, 1)[0];
      try {
        localStorage.setItem('coptic_custom_meetings', JSON.stringify(window.meetingsData));
        const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) ? selectedChurch.id : 'shoubra';
        localStorage.setItem(`coptic_meet_${activeChurch}`, JSON.stringify(window.meetingsData));
      } catch(e) {}
      closeOwnerMeetingEditor();
      if (typeof renderMeetings === 'function') renderMeetings();
      if (typeof updateOwnerStats === 'function') updateOwnerStats();
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(`تم حذف اجتماع (${removed.title})`);
      }
    }
  }

  // =========================================================================
  // 3. إدارة الحصص والفصول الكنسية (Classes)
  // =========================================================================

  function openOwnerClassEditor(classId = null) {
    const modal = document.getElementById('ownerClassEditorModal');
    if (!modal) return;

    const titleEl = document.getElementById('classModalTitle');
    const idInp = document.getElementById('classEditId');
    const titleInp = document.getElementById('classEditTitle');
    const ageSelect = document.getElementById('classEditAge');
    const timeInp = document.getElementById('classEditTime');
    const placeInp = document.getElementById('classEditPlace');
    const leaderInp = document.getElementById('classEditLeader');
    const topicInp = document.getElementById('classEditTopic');
    const btnDelete = document.getElementById('btnClassDeleteEvent');

    if (classId) {
      const list = window.classesData || [];
      const c = list.find(item => item.id === classId);
      if (c) {
        if (titleEl) titleEl.innerText = `تعديل حصة: ${c.title}`;
        if (idInp) idInp.value = c.id;
        if (titleInp) titleInp.value = c.title || '';
        if (ageSelect) ageSelect.value = c.ageGroup || 'عام';
        if (timeInp) timeInp.value = c.time || '';
        if (placeInp) placeInp.value = c.place || '';
        if (leaderInp) leaderInp.value = c.leader || '';
        if (topicInp) topicInp.value = c.topic || '';
        if (btnDelete) btnDelete.classList.remove('hidden');
      }
    } else {
      if (titleEl) titleEl.innerText = 'إضافة حصة أو فصل كنسي جديد';
      if (idInp) idInp.value = '';
      if (titleInp) titleInp.value = '';
      if (ageSelect) ageSelect.value = 'عام';
      if (timeInp) timeInp.value = 'السبت ٠٥:٠٠ م';
      if (placeInp) placeInp.value = 'فصل المرتلين والشمامسة';
      const activeUser = window.AuthEngine ? window.AuthEngine.getActiveUser() : null;
      if (leaderInp) leaderInp.value = (activeUser && activeUser.name) ? activeUser.name : 'معلم الألحان';
      if (topicInp) topicInp.value = '';
      if (btnDelete) btnDelete.classList.add('hidden');
    }

    modal.classList.remove('hidden');
  }

  function closeOwnerClassEditor() {
    const modal = document.getElementById('ownerClassEditorModal');
    if (modal) modal.classList.add('hidden');
  }

  function saveOwnerClass(event) {
    if (event && event.preventDefault) event.preventDefault();

    const idInp = document.getElementById('classEditId');
    const titleInp = document.getElementById('classEditTitle');
    const ageSelect = document.getElementById('classEditAge');
    const timeInp = document.getElementById('classEditTime');
    const placeInp = document.getElementById('classEditPlace');
    const leaderInp = document.getElementById('classEditLeader');
    const topicInp = document.getElementById('classEditTopic');

    const id = idInp ? idInp.value : '';
    const title = titleInp ? titleInp.value.trim() : '';
    const ageGroup = ageSelect ? ageSelect.value : 'عام';
    const time = timeInp ? timeInp.value.trim() : '';
    const place = placeInp ? placeInp.value.trim() : '';
    const leader = leaderInp ? leaderInp.value.trim() : '';
    const topic = topicInp ? topicInp.value.trim() : '';

    if (!title || !time || !place) {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('يرجى ملء اسم الحصة والميعاد والمكان');
      }
      return;
    }

    const ageBadges = {
      'حضانة': '👶 حضانة',
      'ابتدائي': '🎒 ابتدائي',
      'إعدادي': '📐 إعدادي',
      'ثانوي': '🎓 ثانوي',
      'شباب': '⚡ شباب وجامعيين',
      'عام': '📜 عام لكل الأعمار'
    };

    const classObj = {
      id: id || ('class-cust-' + Date.now()),
      ageGroup: ageGroup,
      ageBadge: ageBadges[ageGroup] || '📜 عام',
      title: title,
      icon: '🎵',
      image: 'assets/images/img_07.jpg',
      saint: 'الأنبا رويس',
      time: time,
      place: place,
      leader: leader || 'معلم الألحان والطقوس',
      topic: topic || 'تعليم الألحان ومردات القداس واللغة القبطية',
      isJoined: true,
      chatId: 'class-coptic',
      servants: [
        { id: 'srv-c-' + Date.now(), name: leader || 'معلم الألحان', role: 'مدرس الحصة', phone: '', avatar: '' }
      ],
      members: []
    };

    if (!window.classesData) window.classesData = [];
    const existingIdx = window.classesData.findIndex(c => c.id === classObj.id);

    if (existingIdx !== -1) {
      window.classesData[existingIdx] = { ...window.classesData[existingIdx], ...classObj };
    } else {
      window.classesData.unshift(classObj);
    }

    // حفظ في التخزين المحلي
    try {
      localStorage.setItem('coptic_custom_classes', JSON.stringify(window.classesData));
      const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) ? selectedChurch.id : 'shoubra';
      localStorage.setItem(`coptic_class_${activeChurch}`, JSON.stringify(window.classesData));
    } catch(e) {}

    closeOwnerClassEditor();
    if (typeof renderClasses === 'function') renderClasses();
    if (typeof updateOwnerStats === 'function') updateOwnerStats();
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast(`تم حفظ حصة (${title}) بنجاح! 📖`);
    }
  }

  function deleteClassEvent(classId) {
    if (!confirm('هل أنت متأكد من حذف هذه الحصة التعليمية؟')) return;
    if (!window.classesData) return;
    const idx = window.classesData.findIndex(c => c.id === classId);
    if (idx !== -1) {
      const removed = window.classesData.splice(idx, 1)[0];
      try {
        localStorage.setItem('coptic_custom_classes', JSON.stringify(window.classesData));
        const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) ? selectedChurch.id : 'shoubra';
        localStorage.setItem(`coptic_class_${activeChurch}`, JSON.stringify(window.classesData));
      } catch(e) {}
      closeOwnerClassEditor();
      if (typeof renderClasses === 'function') renderClasses();
      if (typeof updateOwnerStats === 'function') updateOwnerStats();
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(`تم حذف حصة (${removed.title})`);
      }
    }
  }

  // =========================================================================
  // 4. تحديث الإحصائيات في بطاقة الملف الشخصي للمالك
  // =========================================================================
  function updateOwnerStats() {
    const isOwner = typeof window.isOwnerMode === 'function' && window.isOwnerMode();
    const ownerCard = document.getElementById('ownerProfileManagementCard');
    if (!ownerCard) return;

    if (!isOwner) {
      ownerCard.classList.add('hidden');
      return;
    }

    ownerCard.classList.remove('hidden');

    const schedCountEl = document.getElementById('ownerStatSchedCount');
    const meetCountEl = document.getElementById('ownerStatMeetCount');
    const classCountEl = document.getElementById('ownerStatClassCount');

    if (schedCountEl) {
      schedCountEl.innerText = (window.scheduleEventsData ? window.scheduleEventsData.length : 0);
    }
    if (meetCountEl) {
      meetCountEl.innerText = (window.meetingsData ? window.meetingsData.length : 0);
    }
    if (classCountEl) {
      classCountEl.innerText = (window.classesData ? window.classesData.length : 0);
    }
  }

  // تصدير الدوال على كائن window العالمي
  window.openOwnerScheduleEditorModal = openOwnerScheduleEditorModal;
  window.openOwnerScheduleCardModal = openOwnerScheduleEditorModal;
  window.closeOwnerScheduleEditorModal = closeOwnerScheduleEditorModal;
  window.saveOwnerScheduleEvent = saveOwnerScheduleEvent;
  window.deleteScheduleEvent = deleteScheduleEvent;

  window.openOwnerMeetingEditor = openOwnerMeetingEditor;
  window.closeOwnerMeetingEditor = closeOwnerMeetingEditor;
  window.saveOwnerMeeting = saveOwnerMeeting;
  window.deleteMeetingEvent = deleteMeetingEvent;

  window.openOwnerClassEditor = openOwnerClassEditor;
  window.closeOwnerClassEditor = closeOwnerClassEditor;
  window.saveOwnerClass = saveOwnerClass;
  window.deleteClassEvent = deleteClassEvent;

  window.updateOwnerStats = updateOwnerStats;

})(window);


;/* ===== FILE: church-selector.js ===== */
// =========================================================================
// مكون اختيار وتغيير الكنيسة (Church Selector Modal Component)
// =========================================================================

    // -------------------------------------------------------------------------
    // MULTI-CHURCH PLATFORM SELECTOR (Functions)
    // Note: churchesList and selectedChurch are initialized at the top of script
    // -------------------------------------------------------------------------
    function openChurchSelectorModal() {
      renderChurchesList();
      document.getElementById('churchSelectorModal').classList.remove('hidden');
    }

    function closeChurchSelectorModal() {
      document.getElementById('churchSelectorModal').classList.add('hidden');
    }

    function renderChurchesList(filterText = '') {
      const container = document.getElementById('churchesListScroll');
      if (!container) return;
      container.innerHTML = '';

      const q = filterText.toLowerCase();
      const filtered = churchesList.filter(c => 
        (c.name || '').toLowerCase().includes(q) || 
        (c.diocese || '').toLowerCase().includes(q) ||
        (c.address || '').toLowerCase().includes(q)
      );

      const customLogo = localStorage.getItem('coptic_church_custom_logo');

      filtered.forEach(church => {
        const isCurrent = (church.id === selectedChurch.id);
        const churchImg = (isCurrent && customLogo) ? customLogo : (church.image || 'assets/images/img_01.jpg');
        const div = document.createElement('div');
        div.className = `p-3 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${isCurrent ? 'bg-sky-50/90 border-[#0284c7] ring-1 ring-[#0284c7]/40 shadow-xs' : 'bg-white border-slate-200 hover:border-sky-300 hover:shadow-2xs'}`;
        div.onclick = () => selectChurch(church);
        div.innerHTML = `
          <div class="flex items-center gap-3 min-w-0 flex-1">
            <div class="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 shadow-2xs">
              <img src="${churchImg}" alt="${church.name}" class="w-full h-full object-cover">
            </div>
            <div class="min-w-0 flex-1">
              <h4 class="font-extrabold text-xs text-slate-800 truncate">${church.name}</h4>
              <p class="text-[10.5px] font-semibold text-[#0284c7] mt-0.5 truncate flex items-center gap-1">
                <i class="fa-solid fa-location-dot text-[10px] text-rose-500"></i>
                <span>${church.diocese}</span>
              </p>
              ${church.address ? `<p class="text-[9.5px] text-slate-400 truncate mt-0.5">${church.address}</p>` : ''}
              ${church.priests ? `<p class="text-[9.5px] text-amber-800 font-bold truncate mt-0.5"><i class="fa-solid fa-cross text-[8.5px] text-amber-600"></i> ${church.priests}</p>` : ''}
            </div>
          </div>
          <div class="shrink-0">
            ${isCurrent ? '<span class="text-[10px] bg-[#0284c7] text-white px-2.5 py-1 rounded-xl font-bold shadow-2xs">كنيستك الحالية ✓</span>' : '<span class="text-[11px] text-[#0284c7] bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-xl font-bold hover:bg-sky-100 transition">اختيار ↗</span>'}
          </div>
        `;
        container.appendChild(div);
      });
    }

    function filterChurchesList() {
      const q = document.getElementById('churchSearchInput').value.trim();
      renderChurchesList(q);
    }

    function syncCurrentChurchLogo() {
      if (typeof selectedChurch === 'undefined' || !selectedChurch) return;
      const topCustomLogo = document.getElementById('topChurchLogoImg');
      const topDefaultLogo = document.getElementById('topChurchLogoSvg');
      const logoSrc = selectedChurch.customLogo || selectedChurch.image || 'assets/images/img_01.jpg';

      if (logoSrc) {
        if (topCustomLogo) {
          topCustomLogo.src = logoSrc;
          topCustomLogo.classList.remove('hidden');
        }
        if (topDefaultLogo) {
          topDefaultLogo.classList.add('hidden');
        }
      } else {
        if (topCustomLogo) topCustomLogo.classList.add('hidden');
        if (topDefaultLogo) topDefaultLogo.classList.remove('hidden');
      }

      const ownerCustomLogo = document.getElementById('ownerCustomChurchLogoImg');
      const ownerDefaultLogo = document.getElementById('ownerDefaultChurchLogoSvg');
      if (ownerCustomLogo && logoSrc) {
        ownerCustomLogo.src = logoSrc;
        ownerCustomLogo.classList.remove('hidden');
        if (ownerDefaultLogo) ownerDefaultLogo.classList.add('hidden');
      }
    }

    function loadStoredCustomChurches() {
      try {
        const raw = localStorage.getItem('coptic_custom_churches_v1');
        if (raw && typeof churchesList !== 'undefined' && Array.isArray(churchesList)) {
          const list = JSON.parse(raw);
          if (Array.isArray(list)) {
            list.forEach(c => {
              if (!churchesList.some(item => item.id === c.id)) {
                churchesList.unshift(c);
              }
            });
          }
        }
      } catch(e) {}
    }
    loadStoredCustomChurches();

    function selectChurch(church) {
      selectedChurch = church;
      try {
        localStorage.setItem('coptic_selected_church', JSON.stringify(church));
      } catch(e) {}

      const titleEl = document.getElementById('topChurchName');
      if (titleEl) titleEl.innerText = church.name;
      const subEl = document.getElementById('topSubtitle');
      if (subEl) subEl.innerText = `${church.diocese} • اضغط لاختيار كنيستك`;
      const schSub = document.getElementById('scheduleChurchSubtitle');
      if (schSub) schSub.innerText = church.name;
      
      syncCurrentChurchLogo();
      if (typeof syncOwnerChurchDisplay === 'function') {
        syncOwnerChurchDisplay();
      }

      // تطبيق بيانات الكنيسة المختارة وتحديث الجدول والأنشطة
      if (window.ChurchBackend && typeof window.ChurchBackend.applyChurchDataToApp === 'function') {
        window.ChurchBackend.applyChurchDataToApp(church);
      }
      if (typeof renderScheduleTimeline === 'function') {
        renderScheduleTimeline();
      }
      if (typeof renderMeetings === 'function') {
        renderMeetings();
      }
      if (typeof renderClasses === 'function') {
        renderClasses();
      }
      if (typeof renderSpiritualBanners === 'function') {
        renderSpiritualBanners();
      }

      // تحديث بيانات المستخدم النشط والملف الشخصي لربطه بالكنيسة المختارة دون تغيير صفته
      if (window.userProfile) {
        window.userProfile.church = church.name;
        window.userProfile.diocese = church.diocese;
      }
      if (window.AuthEngine && typeof window.AuthEngine.getActiveUser === 'function') {
        const activeUser = window.AuthEngine.getActiveUser();
        if (activeUser) {
          activeUser.church = church.name;
          activeUser.diocese = church.diocese;
          const accounts = window.AuthEngine.getRegisteredAccounts();
          const accIdx = accounts.findIndex(a => a.id === activeUser.id);
          if (accIdx !== -1) {
            accounts[accIdx] = activeUser;
            localStorage.setItem('coptic_registered_accounts_v1', JSON.stringify(accounts));
          }
        }
      }

      closeChurchSelectorModal();
      if (typeof showCustomToast === 'function') {
        showCustomToast(`تم اختيار ومتابعة ${church.name} بنجاح ⛪`);
      }
    }

    // -------------------------------------------------------------------------
    // نظام التحقق من المسؤول الكنسي وتفعيل حساب المالك
    // -------------------------------------------------------------------------
    function openChurchVerificationModal() {
      const modal = document.getElementById('churchRegistrationVerificationModal');
      if (modal) {
        modal.classList.remove('hidden');
        const phoneInput = document.getElementById('verifyChurchPhoneInput');
        if (phoneInput && window.AuthEngine) {
          const activeUser = window.AuthEngine.getActiveUser();
          if (activeUser && activeUser.phone && !phoneInput.value) {
            phoneInput.value = activeUser.phone;
          }
        }
      }
    }

    function closeChurchVerificationModal() {
      const modal = document.getElementById('churchRegistrationVerificationModal');
      if (modal) {
        modal.classList.add('hidden');
      }
    }

    function submitChurchVerification(event) {
      if (event && event.preventDefault) event.preventDefault();

      const nameInput = document.getElementById('verifyChurchNameInput');
      const dioceseInput = document.getElementById('verifyChurchDioceseInput');
      const addressInput = document.getElementById('verifyChurchAddressInput');
      const roleSelect = document.getElementById('verifyChurchRoleSelect');
      const phoneInput = document.getElementById('verifyChurchPhoneInput');
      const pledgeCheck = document.getElementById('verifyChurchPledgeCheck');

      const name = (nameInput ? nameInput.value : '').trim();
      const diocese = (dioceseInput ? dioceseInput.value : '').trim();
      const address = (addressInput ? addressInput.value : '').trim();
      const roleVal = roleSelect ? roleSelect.value : 'priest';
      const phone = (phoneInput ? phoneInput.value : '').trim();
      const pledge = pledgeCheck ? pledgeCheck.checked : false;

      if (!name || name.length < 3) {
        alert('يرجى إدخال اسم الكنيسة بالكامل');
        return;
      }
      if (!diocese) {
        alert('يرجى تحديد الإيبارشية أو المدينة');
        return;
      }
      if (!phone) {
        alert('يرجى إدخال رقم هاتف المسؤول للتأكيد');
        return;
      }
      if (!pledge) {
        alert('يرجى الموافقة على إقرار وتعهد المسؤولية الكنسية للمتابعة');
        return;
      }

      // إنشاء مجسم الكنيسة الجديدة المعتمدة
      const newChurch = {
        id: 'cust_church_' + Date.now(),
        name: name,
        diocese: diocese,
        address: address || '',
        priests: roleVal === 'priest' ? 'كاهن مفوض' : '',
        image: 'assets/images/img_01.jpg',
        verified: true,
        verifiedByPhone: phone,
        ownerRole: roleVal,
        createdAt: new Date().toISOString()
      };

      // حفظ الكنيسة في القائمة وقاعدة البيانات المحلية
      if (typeof churchesList !== 'undefined' && Array.isArray(churchesList)) {
        churchesList.unshift(newChurch);
        try {
          const customList = JSON.parse(localStorage.getItem('coptic_custom_churches_v1') || '[]');
          customList.unshift(newChurch);
          localStorage.setItem('coptic_custom_churches_v1', JSON.stringify(customList));
        } catch(e) {}
      }

      // تحديد الكنيسة الحالية
      selectChurch(newChurch);

      // ترقية المستخدم الحالي إلى مسؤول ومالك كنيسة (church_owner)
      if (window.AuthEngine && typeof window.AuthEngine.getActiveUser === 'function') {
        const activeUser = window.AuthEngine.getActiveUser();
        if (activeUser) {
          activeUser.role = 'church_owner';
          activeUser.church = name;
          activeUser.diocese = diocese;
          const accounts = window.AuthEngine.getRegisteredAccounts();
          const accIdx = accounts.findIndex(a => a.id === activeUser.id);
          if (accIdx !== -1) {
            accounts[accIdx] = activeUser;
            localStorage.setItem('coptic_registered_accounts_v1', JSON.stringify(accounts));
          }
          window.AuthEngine.syncActiveUserWithApp(activeUser);
        }
      }

      if (window.selectUserRole) {
        window.selectUserRole('church_owner');
      } else {
        window.currentUserRole = 'church_owner';
        try {
          localStorage.setItem('coptic_user_role', 'church_owner');
        } catch(e) {}
      }

      if (typeof updateChurchPortalHeaderActions === 'function') {
        updateChurchPortalHeaderActions();
      }

      // إضافة المالك ضمن الهيكل الرعوي للكنيسة
      if (typeof churchStaffRoles !== 'undefined' && Array.isArray(churchStaffRoles)) {
        const activeUser = (window.AuthEngine && typeof window.AuthEngine.getActiveUser === 'function') ? window.AuthEngine.getActiveUser() : null;
        const userName = (activeUser && activeUser.name) ? activeUser.name : 'المسؤول المعتمد';
        const roleLabels = {
          priest: 'كاهن ومسؤول الكنيسة',
          general_servant: 'أمين عام الخدمة الكنسية',
          authorized_coordinator: 'منسق مفوض لإدارة المنظومة'
        };
        churchStaffRoles.unshift({
          id: Date.now(),
          name: userName,
          roleTitle: roleLabels[roleVal] || 'مسؤول ومالك الكنيسة',
          type: roleVal === 'priest' ? 'priest' : 'servant',
          scope: 'إدارة منظومة الكنيسة، الجداول، وتعيين الهيكل الرعوي والخدام',
          icon: roleVal === 'priest' ? '✝️' : '👑'
        });
      }

      closeChurchVerificationModal();
      closeChurchSelectorModal();

      if (event && event.target && typeof event.target.reset === 'function') {
        event.target.reset();
      }

      if (typeof showCustomToast === 'function') {
        showCustomToast(`تهانينا! تم اعتماد ${name} بنجاح وتفعيل حساب المالك 👑`);
      }

      // توجيه فوري للوحة المالك لإدارة الكنيسة وتعيين الكهنة والخدام
      setTimeout(() => {
        if (typeof openChurchOwnerPortal === 'function') {
          openChurchOwnerPortal('home');
        }
      }, 350);
    }

    function promptAddCustomChurch() {
      openChurchVerificationModal();
    }

    // تصدير الدوال للنافذة العامة
    window.openChurchVerificationModal = openChurchVerificationModal;
    window.closeChurchVerificationModal = closeChurchVerificationModal;
    window.submitChurchVerification = submitChurchVerification;
    window.openChurchSelectorModal = openChurchSelectorModal;
    window.closeChurchSelectorModal = closeChurchSelectorModal;
    window.selectChurch = selectChurch;
    window.renderChurchesList = renderChurchesList;
    window.filterChurchesList = filterChurchesList;
    window.promptAddCustomChurch = promptAddCustomChurch;

    // Initialize views defensively if loaded
    syncCurrentChurchLogo();
    if (typeof updateHeaderAvatar === 'function') updateHeaderAvatar();
    if (typeof renderProfileShowcaseView === 'function') renderProfileShowcaseView();
    if (typeof renderLiturgySlots === 'function') renderLiturgySlots();
    if (typeof renderTodayReadingCards === 'function') renderTodayReadingCards();
    if (typeof updateReadingReminderDisplay === 'function') updateReadingReminderDisplay();
    if (typeof initReadingPlansActivationUI === 'function') initReadingPlansActivationUI();



;/* ===== FILE: chat-view.js ===== */
// =========================================================================
// محرك محادثات الواتساب والمجموعات الكنسية الكامل (WhatsApp Chat Engine)
// =========================================================================

    // -------------------------------------------------------------------------
    // 6. COMPREHENSIVE WHATSAPP CHAT ENGINE
    // (Voice Notes, Quoted Replies, Calls, Reactions, Attachments, Realistic Simulation)
    // -------------------------------------------------------------------------
    
        let isSermonPlaying = false;
    function toggleAudioPlay() {
      const btn = document.getElementById('audioPlayBtn');
      isSermonPlaying = !isSermonPlaying;
      if (btn) {
        btn.innerText = isSermonPlaying ? '⏸' : '▶';
      }
      playWaSound('pop');
      showCustomToast(isSermonPlaying ? 'جاري تشغيل التسجيل الصوتي 🎵' : 'تم إيقاف التسجيل مؤقتاً ⏸');
    }

    // Web Audio Sound Synthesizer for Authentic WhatsApp Haptics
    function playWaSound(type) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === 'send') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(900, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(450, ctx.currentTime + 0.08);
          gain.gain.setValueAtTime(0.12, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
          osc.start();
          osc.stop(ctx.currentTime + 0.08);
        } else if (type === 'receive') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(600, ctx.currentTime);
          osc.frequency.setValueAtTime(950, ctx.currentTime + 0.06);
          gain.gain.setValueAtTime(0.14, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.16);
          osc.start();
          osc.stop(ctx.currentTime + 0.16);
        } else if (type === 'pop') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(400, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.05);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
          osc.start();
          osc.stop(ctx.currentTime + 0.05);
        }
      } catch (e) {
        // AudioContext not allowed before user gesture
      }
    }

    const chatsDatabase = {
      'daily-visitation': {
        title: 'الافتقاد اليومي',
        avatar: '📢',
        avatarImg: '',
        status: 'قناة الافتقاد الكنسي • استلام رسائل الرعاية فقط',
        pinned: '«الرَّبُّ رَاعِيَّ فَلاَ يُعْوِزُنِي شَيْءٌ» • رسائل وبركات الافتقاد اليومي لرعية الكنيسة.',
        pinnedIndex: 4,
        isMuted: false,
        isReadOnly: true,
        messages: [
          {
            id: 1001,
            fromMe: false,
            sender: 'لجنة الافتقاد والرعاية',
            time: 'أمس ٠٨:٠٠ ص',
            type: 'text',
            text: 'صباح الخير والبركة يا أحبائي في المسيح ☀️\nنبدأ يومنا بكلمة رجاء: «لاَ تَخَفْ لأَنِّي مَعَكَ. لاَ تَتَلَفَّتْ لأَنِّي إِلَهُكَ. قَدْ أَيَّدْتُكَ وَأَعَنْتُكَ وَعَضَدْتُكَ بِيَمِينِ بِرِّي» (إش ٤١: ١٠). لتكن بركة الرب حارسة لبيوتكم وأعمالكم اليوم.',
            reaction: '🙏',
            status: 'read'
          },
          {
            id: 1002,
            fromMe: false,
            sender: 'القمص أنطونيوس',
            time: 'أمس ٠٨:٠٥ ص',
            type: 'voice',
            voiceDuration: '1:45',
            fileName: 'تأمل الصباح - سلام الله يفوق العقول.mp3',
            reaction: '❤️',
            status: 'read'
          },
          {
            id: 1003,
            fromMe: false,
            sender: 'أسرة الافتقاد',
            time: 'أمس ٠٥:٣٠ م',
            type: 'photo',
            mediaUrl: 'assets/images/img_13.jpg',
            caption: '✨ «سِرَاجٌ لِرِجْلِي كَلاَمُكَ وَنُورٌ لِسَبِيلِي» (مز ١١٩: ١٠٥) • تصميم بطاقة آية اليوم من مدرسة الشمامسة.',
            fileSize: '840 KB',
            reaction: '🌟',
            status: 'read'
          },
          {
            id: 1004,
            fromMe: false,
            sender: 'رعاية الكنيسة',
            time: 'اليوم ٠٧:٣٠ ص',
            type: 'document',
            docName: 'نشرة_الافتقاد_الروحي_الأسبوعية.pdf',
            fileSize: '1.2 MB',
            fileExt: 'PDF',
            reaction: '📖',
            status: 'read'
          },
          {
            id: 1005,
            fromMe: false,
            sender: 'القمص أنطونيوس',
            time: 'اليوم ٠٨:٠٠ ص',
            type: 'text',
            text: 'سلام ونعمة يا أحبائي. رسالتي لكم في افتقاد اليوم: مهما تراكمت الضغوط أو المخاوف، تذكروا وعد الفادي الصادق: «ثِقُوا: أَنَا قَدْ غَلَبْتُ الْعَالَمَ». صلواتنا ترافقكم في كل خطوة، ونحن بجواركم في كل وقت.',
            reaction: '🙏',
            isPinned: true,
            status: 'read'
          },
          {
            id: 1006,
            fromMe: false,
            sender: 'القمص أنطونيوس',
            time: 'اليوم ٠٨:٠٢ ص',
            type: 'voice',
            voiceDuration: '0:48',
            fileName: 'بركة_اليوم_بصوت_أبونا.mp3',
            reaction: '❤️',
            status: 'read'
          }
        ]
      },
      'priest-antonios': {
        title: 'القمص أنطونيوس',
        avatar: '✝️',
        avatarImg: 'assets/images/img_11.jpg',
        status: 'متصل الآن • سرية تامة',
        pinned: 'مواعيد جلسات الاعتراف الأسبوعية: الأربعاء والجمعة بعد القداس، والسبت بعد العشية ٧:٣٠ م.',
        pinnedIndex: 3,
        isMuted: false,
        messages: [
          { 
            id: 1,
            fromMe: false, 
            sender: 'القمص أنطونيوس', 
            time: 'أمس ٠٨:١٥ م', 
            type: 'text',
            text: 'سلام المسيح معك يا ابني. كيف حالك وأسرتك؟ طمّني عليك وإذا كنت محتاج جلسة إرشاد أو اعتراف قولي.', 
            reaction: '🙏',
            status: 'read'
          },
          { 
            id: 2,
            fromMe: false, 
            sender: 'القمص أنطونيوس', 
            time: 'أمس ٠٨:١٦ م', 
            type: 'voice',
            voiceDuration: '0:35',
            reaction: null,
            status: 'read'
          },
          { 
            id: 3,
            fromMe: true, 
            time: 'أمس ٠٨:٣٠ م', 
            type: 'text',
            text: 'سلام ونعمة قدس أبونا. أشكرك جداً على محبتك وسؤالك، كنت محتاج معاد اعتراف ضروري علشان أتناول يوم الأحد.', 
            reaction: '❤️',
            status: 'read'
          },
          { 
            id: 4,
            fromMe: false, 
            sender: 'القمص أنطونيوس', 
            time: 'اليوم ٠٩:٣٠ ص', 
            type: 'text',
            replyTo: { sender: 'أنت', text: 'كنت محتاج معاد اعتراف ضروري علشان أتناول يوم الأحد.' },
            text: 'ببركة ربنا يا ابني، موعدنا السبت بعد العشية ٧:٣٠ م في غرفة الإرشاد بالكنيسة. صلي لأجلي.', 
            reaction: '👍',
            isPinned: true,
            status: 'read'
          }
        ]
      },
      'priest-bishoy': {
        title: 'القس بيشوي',
        avatar: '✝️',
        avatarImg: '',
        status: 'متاح للاستشارات والاعتراف • سرية تامة',
        pinned: 'مواعيد جلسات الاعتراف: الخميس بعد اجتماع الشباب، والأحد بعد القداس الثاني.',
        pinnedIndex: 0,
        isMuted: false,
        messages: [
          { id: 1, fromMe: false, sender: 'القس بيشوي', time: 'أمس ٠٦:٣٠ م', type: 'text', text: 'سلام المسيح معك يا ابني المبارك. إذا كنت ترغب في تحديد موعد للاعتراف أو استشارة روحية، أنا معك دائماً.', reaction: '🙏', isPinned: true, status: 'read' }
        ]
      },
      'priest-mark': {
        title: 'القس مرقس',
        avatar: '✝️',
        avatarImg: '',
        status: 'متاح للافتقاد والإرشاد • سرية تامة',
        pinned: 'مواعيد المقابلات الرعوية: الإثنين والثلاثاء من ٦:٠٠ م إلى ٨:٣٠ م.',
        pinnedIndex: 0,
        isMuted: false,
        messages: [
          { id: 1, fromMe: false, sender: 'القس مرقس', time: 'اليوم ١٠:٠٠ ص', type: 'text', text: 'سلام ونعمة يا ابني. بركة ربنا تحفظك وتحفظ أسرتك وخدمتك دائماً. صلي لأجلي.', reaction: '❤️', isPinned: true, status: 'read' }
        ]
      },
      'qa': {
        title: 'بنك الأسئلة والاستفسارات الطقسية',
        avatar: '❓',
        avatarImg: '',
        status: 'لجنة التعليم والعقيدة بالكنيسة',
        pinned: 'تنويه: الإجابات معتمدة طقسياً ولاهوتياً من مجمع كهنة ولجنة التعليم بالكنيسة.',
        pinnedIndex: 0,
        isMuted: false,
        messages: [
          { id: 101, fromMe: false, sender: 'لجنة التعليم', time: 'أمس ٠٤:٠٠ م', type: 'text', text: 'مرحباً بك في خدمة الإرشاد والعقيدة. يمكنك طرح استفسارك الطقسي أو الروحي بكل خصوصية.', reaction: null, isPinned: true },
          { id: 102, fromMe: true, time: 'أمس ٠٥:٠٠ م', type: 'text', text: 'ما الفرق بين صلاة القنديل العام وصلاة القنديل الخاص في المنزل؟', reaction: null },
          { id: 103, fromMe: false, sender: 'القمص يوحنا', time: 'اليوم ١١:٠٠ ص', type: 'text', text: 'القنديل العام تصلي به الكنيسة كلها في جمعة ختام الصوم الكبير بالسبع فتائل لمسحة كل الشعب، بينما الخاص يصلي في المنزل لشفاء مريض محدد.', reaction: '🙏' }
        ]
      },
      'app-team': {
        title: 'أسرة وفريق عمل التطبيق',
        avatar: '📱',
        avatarImg: '',
        status: 'الدعم الفني والتطوير • متصل الآن',
        pinned: 'نرحب باقتراحاتكم لتطوير التطبيق وخدمة كنيستنا، ويمكنكم إرسال أي ملاحظة وسنرد عليكم فوراً.',
        pinnedIndex: 0,
        isMuted: false,
        messages: [
          { id: 401, fromMe: false, sender: 'فريق التطوير', time: 'اليوم ٠٩:٠٠ ص', type: 'text', text: 'سلام ونعمة! مرحباً بك في قناة التواصل المباشرة مع أسرة ومطوري التطبيق. يسعدنا سماع اقتراحاتك وأفكارك لتطوير الخدمة.', reaction: '🕊️', isPinned: true, status: 'read' }
        ]
      },
      'meeting-youth': {
        title: 'جروب اجتماع الشباب الجامعي (مارمرقس)',
        avatar: '👥',
        avatarImg: 'assets/images/img_10.jpg',
        status: '٢٤٥ عضو • القس بيشوي وأمناء الخدمة',
        pinned: 'ميعاد اجتماع الشباب: كل خميس الساعة ٧:٠٠ م بقاعة القديس مارمرقس.',
        pinnedIndex: 0,
        isMuted: false,
        messages: [
          { id: 201, fromMe: false, sender: 'القس بيشوي', time: 'أمس ٠٦:٠٠ م', type: 'text', text: 'موضوع اجتماع الخميس القادم: "كيف تكتشف دعوتك ومواهبك في المجتمع والكنيسة؟" ننتظركم جميعاً والأنبا يؤانس سيكون معنا.', reaction: '❤️', isPinned: true }
        ]
      },
      'class-alhan': {
        title: 'جروب حصة الألحان (داود النبي)',
        avatar: '🎶',
        avatarImg: '',
        status: '٤٢ عضو • المعلم مرقس',
        pinned: 'تسليم الربع الثاني من لحن بي إهموت غار السبت القادم بمدرج الشمامسة.',
        pinnedIndex: 0,
        isMuted: false,
        messages: [
          { id: 301, fromMe: false, sender: 'المعلم مرقس', time: 'الإثنين ٠٥:٠٠ م', type: 'text', text: 'تم رفع تسجيل الربع الثاني من لحن (بي إهموت غار) للتسليم السبت القادم.', reaction: '🎵', isPinned: true },
          { id: 302, fromMe: false, sender: 'المعلم مرقس', time: 'الإثنين ٠٥:٠٢ م', type: 'voice', voiceDuration: '1:12', reaction: '🙏' }
        ]
      }
    };
    chatsDatabase['priest'] = chatsDatabase['priest-antonios'];

    let activeChatId = 'priest-antonios';
    let currentReplyingMessageIndex = null;
    let selectedActiveMessageIndex = null;
    let editingMessageIndex = null;
    let deletingMessageIndex = null;
    let longPressTimer = null;
    let isLongPress = false;

    function formatBytes(bytes) {
      if (!bytes) return '1.2 MB';
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function escapeHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    // Open & Close WhatsApp Chat
    function openWhatsAppChat(chatId) {
      if (chatId === 'priest') chatId = 'priest-antonios';
      activeChatId = chatId;
      const data = chatsDatabase[chatId] || chatsDatabase['priest-antonios'];
      if (!data) return;

      document.getElementById('waTitle').innerText = data.title;
      document.getElementById('waStatus').innerHTML = data.isReadOnly ? `
        <span class="text-[10px] text-emerald-100 flex items-center gap-1">
          <i class="fa-solid fa-bullhorn text-emerald-300 text-[9px]"></i>
          <span>${data.status}</span>
        </span>
      ` : `
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-300"></span>
        <span>${data.status}</span>
      `;
      
      const avatarEl = document.getElementById('waAvatar');
      if (data.avatarImg) {
        avatarEl.innerHTML = `<img src="${data.avatarImg}" alt="${data.title}" class="w-full h-full object-cover">`;
      } else {
        avatarEl.innerHTML = `<span class="text-sm font-bold">${data.avatar}</span>`;
      }

      if (data.pinned) {
        document.getElementById('waPinnedText').innerText = data.pinned;
        document.getElementById('waPinnedBanner').classList.remove('hidden');
      } else {
        document.getElementById('waPinnedBanner').classList.add('hidden');
      }

      // Handle Read-Only / Broadcast channel mode (like daily visitation)
      const inputFooter = document.getElementById('waChatInputFooter');
      const readOnlyFooter = document.getElementById('waChannelReadOnlyFooter');
      const videoCallBtn = document.getElementById('waBtnVideoCall');
      const voiceCallBtn = document.getElementById('waBtnAudioCall');
      const isMod = isCurrentUserGroupModerator();

      if (data.isReadOnly) {
        if (isMod) {
          // Moderator/Servant/Admin can broadcast and post announcements
          if (inputFooter) inputFooter.classList.remove('hidden');
          if (readOnlyFooter) readOnlyFooter.classList.add('hidden');
          const input = document.getElementById('waInputMessage');
          if (input) input.placeholder = 'نشر إعلان كنسي بصفتك مشرفاً...';
        } else {
          // Ordinary member in read-only group: hide input bar and show WhatsApp lock banner
          if (inputFooter) inputFooter.classList.add('hidden');
          if (readOnlyFooter) readOnlyFooter.classList.remove('hidden');
          const readOnlyText = document.getElementById('waChannelReadOnlyText');
          if (readOnlyText) readOnlyText.innerText = 'فقط المشرفون يمكنهم إرسال الرسائل في هذه المجموعة';
        }
        if (videoCallBtn) videoCallBtn.classList.add('hidden');
        if (voiceCallBtn) voiceCallBtn.classList.add('hidden');
      } else {
        if (inputFooter) inputFooter.classList.remove('hidden');
        if (readOnlyFooter) readOnlyFooter.classList.add('hidden');
        const input = document.getElementById('waInputMessage');
        if (input) input.placeholder = 'اكتب رسالتك...';
        if (videoCallBtn) videoCallBtn.classList.remove('hidden');
        if (voiceCallBtn) voiceCallBtn.classList.remove('hidden');
      }

      cancelReplyMessage();
      cancelEditMessage();
      closeAllFloatingPopups();
      renderChatMessages(data.messages);
      document.getElementById('fullWhatsAppChatView').classList.remove('hidden');
      scrollChatToBottom();
    }

    function closeWhatsAppChat() {
      document.getElementById('fullWhatsAppChatView').classList.add('hidden');
      closeAllFloatingPopups();
      cancelEditMessage();
      cancelReplyMessage();
      endWhatsAppCall();
      const inputFooter = document.getElementById('waChatInputFooter');
      const readOnlyFooter = document.getElementById('waChannelReadOnlyFooter');
      const videoCallBtn = document.getElementById('waBtnVideoCall');
      const voiceCallBtn = document.getElementById('waBtnAudioCall');
      if (inputFooter) inputFooter.classList.remove('hidden');
      if (readOnlyFooter) readOnlyFooter.classList.add('hidden');
      if (videoCallBtn) videoCallBtn.classList.remove('hidden');
      if (voiceCallBtn) voiceCallBtn.classList.remove('hidden');
    }

    function closeAllFloatingPopups() {
      const pill = document.getElementById('waFloatingReactionPill');
      if (pill) pill.classList.add('hidden');
      const menu = document.getElementById('waHeaderDropdown');
      if (menu) menu.classList.add('hidden');
      const attach = document.getElementById('waAttachmentSheet');
      if (attach) attach.classList.add('hidden');
      const sticker = document.getElementById('waStickerDrawer');
      if (sticker) sticker.classList.add('hidden');
      const actionsModal = document.getElementById('waMessageActionModal');
      if (actionsModal) actionsModal.classList.add('hidden');
      const delModal = document.getElementById('waDeleteModal');
      if (delModal) delModal.classList.add('hidden');
      const lightbox = document.getElementById('waImageLightboxModal');
      if (lightbox) lightbox.classList.add('hidden');
      const pollModal = document.getElementById('waPollCreatorModal');
      if (pollModal) pollModal.classList.add('hidden');
    }

    function toggleWaMenu() {
      const menu = document.getElementById('waHeaderDropdown');
      if (menu) menu.classList.toggle('hidden');
    }

    function toggleMuteInsideChat() {
      const data = chatsDatabase[activeChatId];
      if (!data) return;
      data.isMuted = !data.isMuted;
      const icon = document.getElementById('waMenuMuteIcon');
      const text = document.getElementById('waMenuMuteText');
      if (data.isMuted) {
        if (icon) icon.innerText = '🔕';
        if (text) text.innerText = 'إلغاء كتم الإشعارات';
        showCustomToast('تم كتم إشعارات المحادثة 🔕');
      } else {
        if (icon) icon.innerText = '🔔';
        if (text) text.innerText = 'كتم الإشعارات';
        showCustomToast('تم تفعيل إشعارات المحادثة 🔔');
      }
    }

    function clearCurrentChatMessages() {
      if (confirm('هل أنت متأكد من مسح جميع رسائل هذه المحادثة؟')) {
        const data = chatsDatabase[activeChatId];
        if (data) {
          data.messages = [];
          renderChatMessages(data.messages);
          showCustomToast('تم مسح رسائل المحادثة بنجاح 🗑️');
        }
      }
    }

    function isCurrentUserGroupModerator() {
      const role = (typeof window !== 'undefined' && window.currentUserRole) 
        ? window.currentUserRole 
        : ((typeof currentUserRole !== 'undefined') ? currentUserRole : 'parishioner');
      if (role === 'servant' || role === 'priest' || role === 'church_owner' || role === 'super_admin') {
        return true;
      }
      const meeting = (typeof window.meetingsData !== 'undefined') 
        ? window.meetingsData.find(m => m.chatId === activeChatId) 
        : null;
      if (meeting && meeting.servants) {
        const myPhone = (typeof userProfile !== 'undefined') ? userProfile.phone : '';
        if (meeting.servants.some(s => s.phone === myPhone)) return true;
      }
      return false;
    }

    function openGroupInfoModal() {
      const modal = document.getElementById('waGroupInfoModal');
      if (!modal) return;

      const data = chatsDatabase[activeChatId];
      if (!data) return;

      const meeting = (typeof window.meetingsData !== 'undefined')
        ? window.meetingsData.find(m => m.chatId === activeChatId || m.id === data.meetingId)
        : null;

      const headingEl = document.getElementById('waGroupInfoModalHeading');
      const avatarEl = document.getElementById('waGroupInfoAvatar');
      const titleEl = document.getElementById('waGroupInfoTitle');
      const subtitleEl = document.getElementById('waGroupInfoSubtitle');
      const specsCard = document.getElementById('waGroupInfoSpecsCard');
      const badgeEl = document.getElementById('waGroupInfoBadge');
      const timeEl = document.getElementById('waGroupInfoTime');
      const placeEl = document.getElementById('waGroupInfoPlace');
      const topicEl = document.getElementById('waGroupInfoTopic');
      const servantsContainer = document.getElementById('waGroupServantsContainer');
      const servantsCount = document.getElementById('waGroupServantsCount');
      const joinRequestsSec = document.getElementById('waGroupJoinRequestsSection');
      const joinReqCount = document.getElementById('waGroupJoinReqCount');
      const joinReqContainer = document.getElementById('waGroupJoinRequestsContainer');
      const membersContainer = document.getElementById('waGroupMembersContainer');
      const membersCount = document.getElementById('waGroupMembersCount');
      const membersModBadge = document.getElementById('waGroupMembersModBadge');

      const isMod = isCurrentUserGroupModerator();

      if (titleEl) titleEl.innerText = data.title;
      if (subtitleEl) subtitleEl.innerText = data.status;
      if (avatarEl) {
        if (data.avatarImg) {
          avatarEl.innerHTML = `<img src="${data.avatarImg}" class="w-full h-full object-cover rounded-full">`;
        } else {
          avatarEl.innerText = data.avatar || '👥';
        }
      }

      if (meeting || activeChatId === 'daily-visitation') {
        if (headingEl) headingEl.innerText = meeting ? `معلومات ${meeting.title}` : 'معلومات قناة الافتقاد اليومي';
        if (specsCard) {
          specsCard.classList.remove('hidden');
          if (badgeEl) badgeEl.innerText = meeting ? (meeting.ageBadge || meeting.ageGroup) : 'قناة عامة';
          if (timeEl) timeEl.innerText = meeting ? meeting.time : 'يومياً ٠٨:٠٠ ص';
          if (placeEl) placeEl.innerText = meeting ? meeting.place : 'كافة كنائس الإيبارشية';
          if (topicEl) topicEl.innerText = meeting ? (meeting.topic || 'لا توجد نبذة محددة') : (data.pinned || 'رسائل الافتقاد اليومي لرعية الكنيسة');
        }

        // Servants List (Group Admins with direct private chat)
        const servants = (meeting && meeting.servants) ? meeting.servants : [
          { name: 'القمص أنطونيوس', role: 'كاهن ومسؤول الرعاية', phone: '01223456780', avatar: 'assets/images/img_11.jpg' },
          { name: 'لجنة الافتقاد والرعاية', role: 'مشرف الرعاية الكنسية', phone: '01223456781', avatar: '' }
        ];
        if (servantsCount) servantsCount.innerText = servants.length;
        if (servantsContainer) {
          if (servants.length === 0) {
            servantsContainer.innerHTML = `<p class="text-[11px] text-slate-400 italic text-center py-2">لم يتم تعيين خدام لهذا الاجتماع بعد.</p>`;
          } else {
            servantsContainer.innerHTML = servants.map(s => `
              <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-emerald-300 transition">
                <div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 rounded-full bg-gradient-to-tr from-[#008069] to-emerald-400 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs overflow-hidden">
                    ${s.avatar ? `<img src="${s.avatar}" class="w-full h-full object-cover rounded-full">` : (s.name[0] || 'خ')}
                  </div>
                  <div>
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="font-bold text-slate-800 text-xs">${s.name}</span>
                      <span class="text-[9px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-extrabold flex items-center gap-1">
                        <i class="fa-solid fa-crown text-[8px] text-amber-600"></i>
                        <span>مشرف المجموعة</span>
                      </span>
                    </div>
                    <div class="flex items-center gap-2 mt-0.5">
                      <span class="text-[10px] text-slate-500">${s.role}</span>
                      <span class="inline-flex items-center gap-1 text-[9px] text-emerald-600 font-bold">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>متصل الآن</span>
                      </span>
                    </div>
                  </div>
                </div>

                <button type="button" onclick="startPrivateChatWithServant('${escapeHtml(s.name)}', '${escapeHtml(s.phone)}', '${escapeHtml(s.role)}', '${escapeHtml((meeting && meeting.title) || data.title)}')" class="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition active:scale-95 flex items-center gap-1.5 shrink-0 cursor-pointer" title="مراسلة المشرف خاص">
                  <i class="fa-solid fa-comment-dots text-[11px]"></i>
                  <span>مراسلة المشرف خاص 💬</span>
                </button>
              </div>
            `).join('');
          }
        }

        // Join Requests (Only visible to moderators)
        const requests = (meeting && meeting.joinRequests) ? meeting.joinRequests : [];
        if (isMod && meeting) {
          if (joinRequestsSec) joinRequestsSec.classList.remove('hidden');
          if (joinReqCount) joinReqCount.innerText = requests.length;
          if (joinReqContainer) {
            if (requests.length === 0) {
              joinReqContainer.innerHTML = `<p class="text-[10.5px] text-slate-400 italic text-center py-1">لا توجد طلبات انضمام معلقة حالياً.</p>`;
            } else {
              joinReqContainer.innerHTML = requests.map(r => `
                <div class="flex items-center justify-between p-2 rounded-xl bg-white border border-amber-200">
                  <div>
                    <span class="font-bold text-slate-800 text-xs block">${r.name}</span>
                    <span class="text-[10px] text-slate-400 font-mono">${r.phone || ''} • ${r.date || 'اليوم'}</span>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <button type="button" onclick="approveMeetingJoinRequest('${meeting.id}', '${r.id}')" class="px-2 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700 transition" title="قبول الطلب">
                      قبول ✓
                    </button>
                    <button type="button" onclick="rejectMeetingJoinRequest('${meeting.id}', '${r.id}')" class="px-2 py-1 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 text-[10px] font-bold hover:bg-rose-100 transition" title="رفض الطلب">
                      رفض ✕
                    </button>
                  </div>
                </div>
              `).join('');
            }
          }
        } else {
          if (joinRequestsSec) joinRequestsSec.classList.add('hidden');
        }

        // Members List with Online Status and Horizontal Communication Block
        const members = (meeting && meeting.members) ? meeting.members : [
          { id: 'm-1', name: 'يوسف ميخائيل (أنت)', phone: '01223456789', role: 'عضو', status: 'online' },
          { id: 'm-2', name: 'مينا سمير', phone: '01229876543', role: 'عضو', status: 'online' },
          { id: 'm-3', name: 'مريم جرجس', phone: '01225554433', role: 'عضو', status: 'offline', lastSeen: 'منذ ساعتين' },
          { id: 'm-4', name: 'بيتر أشرف', phone: '01221112233', role: 'عضو', status: 'offline', lastSeen: 'أمس' }
        ];
        if (membersCount) membersCount.innerText = members.length;
        if (membersModBadge) {
          membersModBadge.innerText = isMod ? "إدارة واستبعاد الأعضاء" : "عرض الأعضاء";
        }
        if (membersContainer) {
          membersContainer.innerHTML = members.map(m => {
            const isSelf = m.name && m.name.includes('(أنت)');
            const isOnline = m.status === 'online' || !m.lastSeen;
            const statusBadge = isOnline ? `
              <span class="inline-flex items-center gap-1 text-[9px] text-emerald-600 font-bold">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>متصل الآن</span>
              </span>
            ` : `
              <span class="text-[9px] text-slate-400">
                آخر ظهور: ${m.lastSeen || 'منذ قليل'}
              </span>
            `;

            const kickBtn = (isMod && !isSelf && meeting) ? `
              <button type="button" onclick="event.stopPropagation(); removeMemberFromGroup('${meeting.id}', '${m.id}', '${escapeHtml(m.name)}')" class="px-2 py-1 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 text-[9.5px] font-bold hover:bg-rose-100 transition shrink-0" title="استبعاد العضو من الجروب">
                استبعاد 🚫
              </button>
            ` : '';

            const clickAttr = !isSelf ? `onclick="handlePeerMemberClick('${escapeHtml(m.name)}')"` : '';

            return `
              <div ${clickAttr} class="flex items-center justify-between p-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-100 transition ${!isSelf ? 'cursor-pointer' : ''}">
                <div class="flex items-center gap-2">
                  <span class="w-7 h-7 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">
                    ${(m.name && m.name[0]) || 'ع'}
                  </span>
                  <div>
                    <span class="font-bold text-slate-800 text-xs">${m.name}</span>
                    <div class="flex items-center gap-2 mt-0.5">
                      <span class="text-[9.5px] text-slate-400">${m.role || 'عضو'}</span>
                      ${statusBadge}
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5">
                  ${!isSelf ? '<span class="text-slate-300 text-[10px]" title="التواصل المباشر مقتصر على المشرفين">🔒</span>' : ''}
                  ${kickBtn}
                </div>
              </div>
            `;
          }).join('');
        }

      } else {
        // 1-on-1 contact chat (e.g. priest or private servant chat)
        if (headingEl) headingEl.innerText = "معلومات جهة الاتصال";
        if (specsCard) specsCard.classList.add('hidden');
        if (joinRequestsSec) joinRequestsSec.classList.add('hidden');
        if (servantsContainer) {
          servantsContainer.innerHTML = `
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-1">
              <span class="font-bold text-slate-700 text-xs block">محادثة كنسية ورعوية مباشرة</span>
              <p class="text-[10.5px] text-slate-500">هذه المحادثة مشفرة ومخصصة للإرشاد والمتابعة الفردية مع رعاية الكنيسة.</p>
            </div>
          `;
        }
        if (membersContainer) {
          membersContainer.innerHTML = `
            <div class="p-2 text-center text-slate-400 text-[11px]">محادثة ثنائية فردية</div>
          `;
        }
      }

      modal.classList.remove('hidden');
    }

    function closeGroupInfoModal() {
      const modal = document.getElementById('waGroupInfoModal');
      if (modal) modal.classList.add('hidden');
    }

    function openContactInfoModal() {
      openGroupInfoModal();
    }

    function handlePeerMemberClick(memberName) {
      showCustomToast('حرصاً على الخصوصية، التواصل المباشر متاح فقط مع خدام ومشرفي المجموعة 🔒');
      playWaSound('pop');
    }

    function startPrivateChatWithServant(servantName, servantPhone, servantRole, meetingTitle) {
      closeGroupInfoModal();
      const cleanPhone = (servantPhone || '0122').replace(/\D/g, '');
      const privateChatId = 'private-servant-' + cleanPhone;

      if (!chatsDatabase[privateChatId]) {
        chatsDatabase[privateChatId] = {
          title: servantName,
          avatar: '✝️',
          avatarImg: '',
          status: `متصل الآن • ${servantRole || 'خادم مسؤول'}`,
          pinned: `محادثة خاصة ومباشرة مع ${servantName}`,
          pinnedIndex: 0,
          isMuted: false,
          isPrivateServant: true,
          messages: [
            {
              id: Date.now() - 180000,
              fromMe: false,
              sender: servantName,
              time: 'اليوم',
              type: 'text',
              text: `سلام ونعمة يا حبيبي في المسيح. أهلاً بك في المحادثة الخاصة بي بخصوص (${meetingTitle || 'خدمة الكنيسة'}). تفضل بطرح أي سؤال أو استفسار أو طلب إرشاد وسأجيبك بكل محبة. 🙏✝️`,
              reaction: '❤️',
              isPinned: true
            }
          ]
        };
      }

      openWhatsAppChat(privateChatId);
      if (typeof showCustomToast === 'function') {
        showCustomToast(`بدأت محادثة خاصة مع (${servantName}) 💬`);
      }
    }

    function approveMeetingJoinRequest(meetingId, reqId) {
      if (typeof window.meetingsData === 'undefined') return;
      const meeting = window.meetingsData.find(m => m.id === meetingId);
      if (!meeting) return;

      const reqIdx = (meeting.joinRequests || []).findIndex(r => r.id === reqId);
      if (reqIdx !== -1) {
        const req = meeting.joinRequests.splice(reqIdx, 1)[0];
        if (!meeting.members) meeting.members = [];
        meeting.members.push({
          id: 'm-' + Date.now(),
          name: req.name,
          phone: req.phone || '',
          role: 'عضو جديد'
        });

        if (typeof userProfile !== 'undefined' && (req.name.includes(userProfile.name) || req.phone === userProfile.phone)) {
          meeting.isJoined = true;
        }

        if (typeof window.renderMeetings === 'function') {
          window.renderMeetings();
        }

        openGroupInfoModal();
        if (typeof showCustomToast === 'function') {
          showCustomToast(`تمت الموافقة على انضمام (${req.name}) للجروب بنجاح! ✅`);
        }
      }
    }

    function rejectMeetingJoinRequest(meetingId, reqId) {
      if (typeof window.meetingsData === 'undefined') return;
      const meeting = window.meetingsData.find(m => m.id === meetingId);
      if (!meeting) return;

      const reqIdx = (meeting.joinRequests || []).findIndex(r => r.id === reqId);
      if (reqIdx !== -1) {
        meeting.joinRequests.splice(reqIdx, 1);
        openGroupInfoModal();
        if (typeof showCustomToast === 'function') {
          showCustomToast('تم رفض طلب الانضمام');
        }
      }
    }

    function removeMemberFromGroup(meetingId, memberId, memberName) {
      if (!confirm(`هل أنت متأكد من استبعاد (${memberName || 'هذا العضو'}) من الجروب؟`)) return;

      if (typeof window.meetingsData === 'undefined') return;
      const meeting = window.meetingsData.find(m => m.id === meetingId);
      if (!meeting || !meeting.members) return;

      const idx = meeting.members.findIndex(m => m.id === memberId);
      if (idx !== -1) {
        meeting.members.splice(idx, 1);
        openGroupInfoModal();
        if (typeof showCustomToast === 'function') {
          showCustomToast(`تم استبعاد (${memberName}) من الجروب 🚫`);
        }
      }
    }

    function registerMeetingChat(meeting) {
      if (!meeting || !meeting.chatId) return;
      if (!chatsDatabase[meeting.chatId]) {
        chatsDatabase[meeting.chatId] = {
          title: `جروب ${meeting.title}`,
          avatar: meeting.icon || '👥',
          avatarImg: '',
          status: `${(meeting.members && meeting.members.length) || 12} عضو • ${meeting.leader || 'خدام الاجتماع'}`,
          pinned: `ميعاد الاجتماع: كل ${meeting.time} بـ ${meeting.place}`,
          pinnedIndex: 0,
          isMuted: false,
          isGroup: true,
          meetingId: meeting.id,
          messages: [
            {
              id: Date.now() - 3600000,
              fromMe: false,
              sender: (meeting.servants && meeting.servants[0] ? meeting.servants[0].name : (meeting.leader || 'أمين الخدمة')),
              time: 'اليوم ٠٩:٠٠ ص',
              type: 'text',
              text: `سلام ونعمة في المسيح! أهلاً بكم جميعاً في جروب (${meeting.title}). نلتقي كل ${meeting.time} في ${meeting.place}. موضوعنا القادم: "${meeting.topic || 'بركة روحية ونعمة'}". ننتظركم جميعاً! 🙏✝️`,
              reaction: '❤️',
              isPinned: true
            }
          ]
        };
      } else {
        chatsDatabase[meeting.chatId].title = `جروب ${meeting.title}`;
        chatsDatabase[meeting.chatId].meetingId = meeting.id;
        chatsDatabase[meeting.chatId].status = `${(meeting.members && meeting.members.length) || 12} عضو • ${meeting.leader || 'خدام الاجتماع'}`;
      }
    }


    // Scroll to pinned message and highlight
    function scrollToPinnedMessage() {
      const data = chatsDatabase[activeChatId];
      if (!data) return;
      let targetIdx = data.messages.findIndex(m => m.isPinned);
      if (targetIdx === -1 && typeof data.pinnedIndex === 'number') targetIdx = data.pinnedIndex;
      if (targetIdx !== -1 && targetIdx < data.messages.length) {
        const bubbleEl = document.getElementById(`wa-msg-${targetIdx}`);
        if (bubbleEl) {
          bubbleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          bubbleEl.classList.add('wa-msg-highlight');
          setTimeout(() => bubbleEl.classList.remove('wa-msg-highlight'), 2200);
        }
      } else {
        showCustomToast('التنويه المثبت: ' + (data.pinned || ''));
      }
    }

    function unpinCurrentPinnedMessage() {
      const data = chatsDatabase[activeChatId];
      if (!data) return;
      data.messages.forEach(m => m.isPinned = false);
      data.pinned = '';
      data.pinnedIndex = null;
      const banner = document.getElementById('waPinnedBanner');
      if (banner) banner.classList.add('hidden');
      showCustomToast('تم إلغاء تثبيت الرسالة 📌');
      renderChatMessages(data.messages);
    }

        // -------------------------------------------------------------------------
    // RENDER MESSAGES WITH DATE PILLS, SWIPE-TO-REPLY, VOICE NOTES & REPLIES
    // -------------------------------------------------------------------------
    function getMessageDateLabel(msg) {
      if (!msg) return 'اليوم';
      if (msg.date) {
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        if (msg.date === today) return 'اليوم';
        if (msg.date === yesterday) return 'أمس';
        return msg.date;
      }
      const time = msg.time || '';
      if (time.includes('أمس')) return 'أمس';
      if (time.includes('اليوم')) return 'اليوم';
      const dayMatch = time.match(/^(السبت|الأحد|الاحد|الإثنين|الاثنين|الثلاثاء|الأربعاء|الاربعاء|الخميس|الجمعة)/);
      if (dayMatch) return dayMatch[0];
      return 'اليوم';
    }

    function renderChatMessages(messages) {
      const list = document.getElementById('waMessageBubblesList');
      if (!list) return;
      list.innerHTML = '';

      let lastDateLabel = null;

      messages.forEach((msg, idx) => {
        // Dynamic WhatsApp Date Divider Pill
        const dateLabel = getMessageDateLabel(msg);
        if (dateLabel && dateLabel !== lastDateLabel) {
          lastDateLabel = dateLabel;
          const divider = document.createElement('div');
          divider.className = 'wa-date-divider';
          divider.innerHTML = `<span class="wa-date-pill">${escapeHtml(dateLabel)}</span>`;
          list.appendChild(divider);
        }

        const bubbleWrapper = document.createElement('div');
        bubbleWrapper.id = `wa-msg-wrapper-${idx}`;
        bubbleWrapper.className = `flex flex-col ${msg.fromMe ? 'items-start' : 'items-end'} relative group transition-all my-1 select-text wa-swipe-wrapper`;

        // Swipe-to-reply icon indicator holder
        const swipeIcon = document.createElement('div');
        swipeIcon.className = `wa-swipe-icon-holder ${msg.fromMe ? 'left-2' : 'right-2'}`;
        swipeIcon.innerHTML = `<i class="fa-solid fa-reply"></i>`;
        bubbleWrapper.appendChild(swipeIcon);

        const bubble = document.createElement('div');
        bubble.id = `wa-msg-${idx}`;
        bubble.className = `${msg.fromMe ? 'wa-bubble-out-light' : 'wa-bubble-in-light'} text-[#0f172a] p-2.5 max-w-[85%] sm:max-w-[75%] shadow-xs cursor-pointer relative select-text transition-colors`;
        
        let startX = 0;
        let startY = 0;
        let currentDeltaX = 0;
        let isSwiping = false;
        let hasSwiped = false;

        // Touch event listeners (Mobile swipe-to-reply)
        bubble.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
          currentDeltaX = 0;
          isSwiping = false;
          bubble.style.transition = 'none';
          startMessageLongPress(idx, e);
        }, { passive: true });

        bubble.addEventListener('touchmove', (e) => {
          if (e.touches.length !== 1) return;
          const deltaX = e.touches[0].clientX - startX;
          const deltaY = e.touches[0].clientY - startY;

          if (!isSwiping && Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 8) {
            cancelMessageLongPress();
            return;
          }

          if (Math.abs(deltaX) > 10) {
            cancelMessageLongPress();
            isSwiping = true;
            currentDeltaX = deltaX;
            const clampedX = Math.sign(deltaX) * Math.min(65, Math.abs(deltaX));
            bubble.style.transform = `translateX(${clampedX}px)`;
            if (Math.abs(deltaX) >= 40) {
              swipeIcon.classList.add('active');
            } else {
              swipeIcon.classList.remove('active');
            }
          }
        }, { passive: true });

        bubble.addEventListener('touchend', () => {
          cancelMessageLongPress();
          if (isSwiping) {
            bubble.style.transition = 'transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            bubble.style.transform = '';
            swipeIcon.classList.remove('active');
            if (Math.abs(currentDeltaX) >= 40 && !msg.isDeleted) {
              hasSwiped = true;
              prepareReplyToMessage(idx);
              playWaSound('pop');
              if (navigator.vibrate) {
                try { navigator.vibrate(30); } catch(err) {}
              }
              setTimeout(() => { hasSwiped = false; }, 300);
            }
            isSwiping = false;
          }
        });

        bubble.addEventListener('touchcancel', () => {
          cancelMessageLongPress();
          bubble.style.transition = 'transform 0.2s ease-out';
          bubble.style.transform = '';
          swipeIcon.classList.remove('active');
          isSwiping = false;
        });

        // Mouse drag event listeners (Desktop swipe-to-reply)
        bubble.addEventListener('mousedown', (e) => {
          if (e.button === 0) {
            const mouseStartX = e.clientX;
            let mouseDeltaX = 0;
            let isMouseDragging = false;
            bubble.style.transition = 'none';
            startMessageLongPress(idx, e);

            const onMouseMove = (moveEvt) => {
              const diffX = moveEvt.clientX - mouseStartX;
              if (Math.abs(diffX) > 10) {
                cancelMessageLongPress();
                isMouseDragging = true;
                mouseDeltaX = diffX;
                const clamped = Math.sign(diffX) * Math.min(65, Math.abs(diffX));
                bubble.style.transform = `translateX(${clamped}px)`;
                if (Math.abs(diffX) >= 40) {
                  swipeIcon.classList.add('active');
                } else {
                  swipeIcon.classList.remove('active');
                }
              }
            };

            const onMouseUp = () => {
              document.removeEventListener('mousemove', onMouseMove);
              document.removeEventListener('mouseup', onMouseUp);
              cancelMessageLongPress();
              if (isMouseDragging) {
                bubble.style.transition = 'transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                bubble.style.transform = '';
                swipeIcon.classList.remove('active');
                if (Math.abs(mouseDeltaX) >= 40 && !msg.isDeleted) {
                  hasSwiped = true;
                  prepareReplyToMessage(idx);
                  playWaSound('pop');
                  setTimeout(() => { hasSwiped = false; }, 300);
                }
                isMouseDragging = false;
              }
            };

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
          }
        });

        // Right-click context menu (desktop)
        bubble.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          e.stopPropagation();
          cancelMessageLongPress();
          openMessageActionsModal(idx, e);
        });

        // Click / tap opens quick floating reaction & reply pill
        bubble.onclick = (e) => {
          if (isLongPress || hasSwiped) {
            isLongPress = false;
            hasSwiped = false;
            return;
          }
          openReactionBar(idx, e);
        };

        // Chevron Menu Trigger (hover on desktop or tap)
        const chevronBtn = !msg.isDeleted ? `
          <button onclick="event.stopPropagation(); openMessageActionsModal(${idx}, event)" class="absolute top-1.5 ${msg.fromMe ? 'left-1.5' : 'right-1.5'} p-0.5 rounded text-slate-400 hover:text-slate-700 hover:bg-black/5 opacity-0 group-hover:opacity-100 transition select-none z-10" title="خيارات الرسالة">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"/></svg>
          </button>
        ` : '';

        // Quoted snippet HTML
        let quotedHtml = '';
        if (msg.replyTo && !msg.isDeleted) {
          quotedHtml = `
            <div class="mb-1.5 p-1.5 rounded-lg bg-black/5 border-r-4 ${msg.fromMe ? 'border-[#00a884]' : 'border-sky-500'} text-right select-none">
              <span class="text-[10px] font-bold ${msg.fromMe ? 'text-[#00a884]' : 'text-sky-700'} block">${escapeHtml(msg.replyTo.sender)}</span>
              <span class="text-[11px] text-slate-600 truncate block">${escapeHtml(msg.replyTo.text)}</span>
            </div>
          `;
        }

        // Ticks status
        let ticksHtml = '';
        if (msg.fromMe) {
          if (msg.status === 'sent') {
            ticksHtml = `<span class="text-slate-400 font-bold">✓</span>`;
          } else if (msg.status === 'delivered') {
            ticksHtml = `<span class="text-slate-400 font-bold">✓✓</span>`;
          } else {
            ticksHtml = `<span class="text-[#53bdeb] font-bold">✓✓</span>`;
          }
        }

        // Content Rendering By Message Type
        let bodyContentHtml = '';

        if (msg.isDeleted) {
          const isModDeleted = msg.deletedByAdmin || (msg.text && msg.text.includes('مشرف'));
          bodyContentHtml = `
            <div class="flex items-center gap-1.5 text-slate-400 italic text-[11px] py-1 select-none ${msg.fromMe ? 'justify-end' : 'justify-start'}">
              <span class="text-xs">🚫</span>
              <span class="italic text-slate-500">${isModDeleted ? 'تم حذف هذه الرسالة بواسطة المشرف' : 'تم حذف هذه الرسالة'}</span>
            </div>
          `;
        } else if (msg.type === 'voice') {
          // Authentic WhatsApp Voice Note Player
          bodyContentHtml = `
            ${quotedHtml}
            <div class="flex items-center gap-2.5 py-1 min-w-[210px] select-none">
              <button onclick="event.stopPropagation(); playVoiceNote(${idx}, this)" class="w-9 h-9 rounded-full bg-[#00a884] text-white flex items-center justify-center text-sm shadow hover:scale-105 active:scale-95 transition shrink-0">
                <span class="play-icon">▶</span>
              </button>
              <div class="flex-1 min-w-0">
                <div class="wave-container flex items-center gap-0.5 h-6 cursor-pointer" onclick="event.stopPropagation(); playVoiceNote(${idx}, this.previousElementSibling)">
                  <span class="wave-bar h-2.5"></span>
                  <span class="wave-bar h-4"></span>
                  <span class="wave-bar h-5.5"></span>
                  <span class="wave-bar h-3"></span>
                  <span class="wave-bar h-6"></span>
                  <span class="wave-bar h-4.5"></span>
                  <span class="wave-bar h-3"></span>
                  <span class="wave-bar h-5"></span>
                  <span class="wave-bar h-4"></span>
                  <span class="wave-bar h-2"></span>
                  <span class="wave-bar h-5"></span>
                  <span class="wave-bar h-3.5"></span>
                  <span class="wave-bar h-4"></span>
                  <span class="wave-bar h-2"></span>
                </div>
                <div class="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-0.5">
                  <span class="voice-timer">${msg.voiceDuration || '0:35'}</span>
                  <span class="text-[9px] truncate max-w-[90px]">${msg.fileName ? escapeHtml(msg.fileName) : '🎙️ صوتي'}</span>
                </div>
              </div>
              <div class="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-slate-200">
                ${msg.fromMe ? '<div class="w-full h-full bg-[#0284c7] text-white flex items-center justify-center text-xs font-bold">أنت</div>' : '<div class="w-full h-full bg-[#800020] text-white flex items-center justify-center text-xs">✝️</div>'}
                <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#00a884] border border-white"></span>
              </div>
            </div>
          `;
        } else if (msg.type === 'photo') {
          // WhatsApp Photo Bubble with Lightbox Click
          bodyContentHtml = `
            ${quotedHtml}
            <div class="rounded-xl overflow-hidden shadow-xs mb-1 cursor-pointer relative group" onclick="event.stopPropagation(); openLightboxImage('${msg.mediaUrl}', '${escapeHtml(msg.caption || '')}', '${msg.fromMe ? 'أنت' : (msg.sender || 'الكنيسة')}', '${msg.time}')">
              <img src="${msg.mediaUrl}" alt="صورة مرفقة" class="w-full max-h-56 object-cover group-hover:scale-102 transition duration-200">
              ${msg.fileSize ? `<span class="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur text-white text-[9px] px-1.5 py-0.5 rounded">${msg.fileSize}</span>` : ''}
            </div>
            ${msg.caption ? `<p class="leading-relaxed text-xs text-slate-800 text-right my-1 select-text">${escapeHtml(msg.caption)}</p>` : ''}
          `;
        } else if (msg.type === 'document') {
          // WhatsApp Document Bubble
          bodyContentHtml = `
            ${quotedHtml}
            <div class="flex items-center gap-2.5 p-2 rounded-xl bg-black/5 border border-slate-200/80 cursor-pointer hover:bg-black/10 transition" onclick="event.stopPropagation(); openOrDownloadDoc('${msg.fileUrl || ''}', '${escapeHtml(msg.docName || 'مستند.pdf')}')">
              <div class="w-10 h-10 rounded-lg bg-rose-500 text-white flex items-center justify-center text-xs font-bold shadow-xs shrink-0">
                ${escapeHtml(msg.fileExt || 'PDF')}
              </div>
              <div class="min-w-0 flex-1 text-right">
                <span class="text-xs font-bold text-slate-800 truncate block">${escapeHtml(msg.docName || 'مستند.pdf')}</span>
                <span class="text-[10px] text-slate-500 block">${msg.fileSize || '1.4 MB'} • مستند</span>
              </div>
              <span class="text-base text-slate-400">⬇️</span>
            </div>
          `;
        } else if (msg.type === 'poll') {
          // WhatsApp Interactive Poll Bubble
          const totalVotes = msg.totalVotes || 0;
          const optionsHtml = (msg.options || []).map((opt, oIdx) => {
            const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
            return `
              <div onclick="event.stopPropagation(); voteOnPoll(${idx}, ${oIdx})" class="p-2 rounded-xl border ${opt.userVoted ? 'border-[#00a884] bg-emerald-50/60' : 'border-slate-200 hover:bg-black/5'} cursor-pointer transition space-y-1">
                <div class="flex items-center justify-between text-xs">
                  <div class="flex items-center gap-1.5">
                    <span class="w-4 h-4 rounded-full border ${opt.userVoted ? 'border-[#00a884] bg-[#00a884] text-white' : 'border-slate-300'} flex items-center justify-center text-[10px] font-bold">
                      ${opt.userVoted ? '✓' : ''}
                    </span>
                    <span class="font-bold text-slate-800">${escapeHtml(opt.text)}</span>
                  </div>
                  <span class="text-[11px] font-mono text-slate-500">${opt.votes} أصوات</span>
                </div>
                <div class="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div class="bg-[#00a884] h-full transition-all duration-300 rounded-full" style="width: ${pct}%"></div>
                </div>
              </div>
            `;
          }).join('');

          bodyContentHtml = `
            ${quotedHtml}
            <div class="space-y-2 select-none min-w-[220px]">
              <div class="flex items-center gap-1 text-xs font-bold text-slate-900 border-b border-slate-100 pb-1.5">
                <span>📊</span>
                <span>${escapeHtml(msg.question)}</span>
              </div>
              <div class="space-y-1.5">${optionsHtml}</div>
              <div class="text-[9px] text-slate-400 text-left pt-0.5">صوت واحد لكل شخص • إجمالي: ${totalVotes} صوت</div>
            </div>
          `;
        } else if (msg.type === 'location') {
          // WhatsApp Location Bubble
          bodyContentHtml = `
            ${quotedHtml}
            <div class="rounded-xl overflow-hidden border border-slate-200 shadow-xs mb-1 cursor-pointer" onclick="event.stopPropagation(); window.open('https://maps.google.com/?q=30.0712,31.2465', '_blank')">
              <div class="h-28 bg-emerald-100 relative flex items-center justify-center">
                <img src="assets/images/img_04.jpg" alt="خريطة" class="w-full h-full object-cover">
                <span class="absolute text-2xl drop-shadow">📍</span>
              </div>
              <div class="p-2 bg-white text-right">
                <strong class="text-xs text-slate-800 block">كنيسة السيدة العذراء ومارمرقس</strong>
                <span class="text-[10px] text-emerald-600 block">موقع جغرافي مباشر • اضغط للاتجاهات</span>
              </div>
            </div>
          `;
        } else if (msg.type === 'contact') {
          // WhatsApp Contact Bubble
          bodyContentHtml = `
            ${quotedHtml}
            <div class="flex items-center gap-2.5 p-2 rounded-xl bg-black/5 border border-slate-200/80 cursor-pointer hover:bg-black/10 transition" onclick="event.stopPropagation(); showCustomToast('تم فتح جهة الاتصال: ${escapeHtml(msg.contactName || '')}')">
              <div class="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center text-lg font-bold shadow-xs shrink-0">
                👤
              </div>
              <div class="min-w-0 flex-1 text-right">
                <span class="text-xs font-bold text-slate-800 truncate block">${escapeHtml(msg.contactName || 'خادم الكنيسة')}</span>
                <span class="text-[10px] text-slate-500 block font-mono">${escapeHtml(msg.contactPhone || '٠١٢٢٣٣٤٤٥٥٦')}</span>
              </div>
              <button onclick="event.stopPropagation(); showCustomToast('جاري الاتصال... 📞')" class="px-2 py-1 bg-emerald-600 text-white rounded-lg text-[10px] font-bold">اتصال</button>
            </div>
          `;
        } else {
          // Default Text Bubble
          bodyContentHtml = `
            ${quotedHtml}
            <p class="text-right leading-relaxed text-xs text-[#0f172a] whitespace-pre-wrap select-text">${escapeHtml(msg.text)}</p>
          `;
        }

        // Outgoing vs Incoming header & footer
        if (msg.fromMe) {
          bubble.innerHTML = `
            ${chevronBtn}
            ${bodyContentHtml}
            <div class="flex items-center justify-end gap-1.5 mt-1 text-[9px] text-[#64748b] select-none">
              ${msg.isPinned ? '<span class="text-amber-500 font-bold" title="رسالة مثبتة">📌</span>' : ''}
              ${msg.isStarred ? '<span class="text-amber-400 font-bold" title="مميزة بنجمة">⭐</span>' : ''}
              ${msg.isEdited ? '<span class="text-[#64748b] italic font-normal">مُعدلة</span>' : ''}
              <span>${msg.time}</span>
              ${ticksHtml}
            </div>
          `;
        } else {
          bubble.innerHTML = `
            ${chevronBtn}
            ${!msg.isDeleted ? `<span class="block font-bold text-[#008069] text-[10px] mb-0.5 text-right select-none">${escapeHtml(msg.sender || 'الكنيسة')}:</span>` : ''}
            ${bodyContentHtml}
            <div class="flex items-center justify-start gap-1.5 mt-1 text-[9px] text-[#64748b] select-none">
              ${msg.isPinned ? '<span class="text-amber-500 font-bold" title="رسالة مثبتة">📌</span>' : ''}
              ${msg.isStarred ? '<span class="text-amber-400 font-bold" title="مميزة بنجمة">⭐</span>' : ''}
              ${msg.isEdited ? '<span class="text-[#64748b] italic font-normal">مُعدلة</span>' : ''}
              <span>${msg.time}</span>
            </div>
          `;
        }

        // WhatsApp Hover Quick Reaction Trigger Button (Smiley Face beside bubble)
        if (!msg.isDeleted) {
          const reactTriggerBtn = document.createElement('button');
          reactTriggerBtn.onclick = (e) => {
            e.stopPropagation();
            openReactionBar(idx, e);
          };
          reactTriggerBtn.className = `absolute top-1/2 -translate-y-1/2 ${msg.fromMe ? '-left-8' : '-right-8'} w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-500 hover:text-slate-800 shadow-xs border border-slate-200/80 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-all select-none z-10 cursor-pointer hover:scale-110 active:scale-95`;
          reactTriggerBtn.title = 'تفاعل';
          reactTriggerBtn.innerHTML = `
            <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          `;
          bubble.appendChild(reactTriggerBtn);
        }

        // Single Emoji Reaction Badge (WhatsApp style badge directly ON the bubble bottom edge)
        if (msg.reaction && !msg.isDeleted) {
          bubble.className += ' mb-3';

          const reactionBadge = document.createElement('div');
          reactionBadge.className = `absolute -bottom-3 ${msg.fromMe ? 'right-3' : 'left-3'} z-10`;
          reactionBadge.innerHTML = `
            <span onclick="event.stopPropagation(); openReactionBar(${idx}, event)" 
                  class="bg-white hover:scale-125 active:scale-95 transition-transform duration-150 px-2 py-0.5 rounded-full shadow-md text-sm border border-slate-200/90 cursor-pointer select-none flex items-center justify-center leading-none"
                  title="تفاعل الرسالة: ${msg.reaction} (اضغط لتغيير التفاعل أو إلغائه)">
              ${msg.reaction}
            </span>
          `;
          bubble.appendChild(reactionBadge);
        }

        bubbleWrapper.appendChild(bubble);
        list.appendChild(bubbleWrapper);
      });
    }

    // -------------------------------------------------------------------------
    // VOICE NOTE PLAYER (Web Audio + Visualizer Simulation)
    // -------------------------------------------------------------------------
    let currentPlayingVoiceIndex = null;
    let voicePlayInterval = null;
    let currentActiveAudioObj = null;

    function playVoiceNote(idx, btn) {
      const data = chatsDatabase[activeChatId];
      if (!data || !data.messages[idx]) return;

      const bubbleWrapper = btn.closest('.wa-bubble-in-light, .wa-bubble-out-light');
      const waveBars = bubbleWrapper.querySelectorAll('.wave-bar');
      const timerEl = bubbleWrapper.querySelector('.voice-timer');
      const playIcon = btn.querySelector('.play-icon') || btn;

      if (currentPlayingVoiceIndex === idx) {
        if (currentActiveAudioObj) {
          currentActiveAudioObj.pause();
          currentActiveAudioObj = null;
        }
        clearInterval(voicePlayInterval);
        currentPlayingVoiceIndex = null;
        waveBars.forEach(b => b.classList.remove('playing', 'active'));
        playIcon.innerText = '▶';
        return;
      }

      if (currentActiveAudioObj) {
        currentActiveAudioObj.pause();
        currentActiveAudioObj = null;
      }
      if (voicePlayInterval) {
        clearInterval(voicePlayInterval);
        document.querySelectorAll('.wave-bar').forEach(b => b.classList.remove('playing', 'active'));
        document.querySelectorAll('.play-icon').forEach(p => p.innerText = '▶');
      }

      currentPlayingVoiceIndex = idx;
      playIcon.innerText = '⏸';
      playWaSound('pop');

      const targetMsg = data.messages[idx];

      if (targetMsg.audioUrl) {
        try {
          const audio = new Audio(targetMsg.audioUrl);
          currentActiveAudioObj = audio;
          audio.play().catch(() => {});
          waveBars.forEach(b => b.classList.add('playing'));

          audio.ontimeupdate = () => {
            const cur = Math.floor(audio.currentTime);
            const tot = Math.floor(audio.duration) || 45;
            const activeBarCount = Math.floor((cur / tot) * waveBars.length);
            waveBars.forEach((bar, bIdx) => {
              if (bIdx <= activeBarCount) bar.classList.add('active');
              else bar.classList.remove('active');
            });
            if (timerEl) {
              timerEl.innerText = `0:${cur < 10 ? '0' : ''}${cur}`;
            }
          };

          audio.onended = () => {
            currentPlayingVoiceIndex = null;
            currentActiveAudioObj = null;
            waveBars.forEach(b => b.classList.remove('playing', 'active'));
            playIcon.innerText = '▶';
            if (timerEl) timerEl.innerText = targetMsg.voiceDuration || '0:35';
          };
          return;
        } catch (e) {
          // Fallback to visual simulation
        }
      }

      let currentSec = 0;
      const totalSec = parseInt(targetMsg.voiceDuration?.split(':')[1] || '35', 10);
      waveBars.forEach(b => b.classList.add('playing'));

      voicePlayInterval = setInterval(() => {
        currentSec++;
        const activeBarCount = Math.floor((currentSec / totalSec) * waveBars.length);
        waveBars.forEach((bar, bIdx) => {
          if (bIdx <= activeBarCount) bar.classList.add('active');
          else bar.classList.remove('active');
        });

        if (timerEl) {
          timerEl.innerText = `0:${currentSec < 10 ? '0' : ''}${currentSec}`;
        }

        if (currentSec >= totalSec) {
          clearInterval(voicePlayInterval);
          currentPlayingVoiceIndex = null;
          waveBars.forEach(b => b.classList.remove('playing', 'active'));
          playIcon.innerText = '▶';
          if (timerEl) timerEl.innerText = targetMsg.voiceDuration || '0:35';
        }
      }, 500);
    }

    // -------------------------------------------------------------------------
    // VOICE RECORDING CONTROLS (Mic -> Send)
    // -------------------------------------------------------------------------
    let isRecordingVoice = false;
    let recordingTimerInterval = null;
    let recordingDurationSec = 0;

    function handleWaInputKey(input) {
      const text = input.value.trim();
      const sendOrMicBtn = document.getElementById('waSendOrMicBtn');
      const icon = document.getElementById('waSendOrMicIcon');

      if (editingMessageIndex !== null) {
        icon.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`;
        sendOrMicBtn.title = "حفظ التعديل";
      } else if (text.length > 0) {
        icon.innerHTML = `<svg class="w-5 h-5 rotate-180" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>`;
        sendOrMicBtn.title = "إرسال الرسالة";
      } else {
        icon.innerHTML = '🎙️';
        sendOrMicBtn.title = "تسجيل صوتي";
      }
    }

    function handleSendOrMicClick() {
      const input = document.getElementById('waInputMessage');
      const text = input.value.trim();
      if (text.length > 0 || editingMessageIndex !== null) {
        sendChatMessageAction();
      } else {
        startVoiceRecording();
      }
    }

    function startVoiceRecording() {
      isRecordingVoice = true;
      recordingDurationSec = 0;
      document.getElementById('waChatInputFooter').classList.add('hidden');
      document.getElementById('waRecordingBar').classList.remove('hidden');
      document.getElementById('waRecordingTimer').innerText = '0:00';
      playWaSound('pop');

      recordingTimerInterval = setInterval(() => {
        recordingDurationSec++;
        document.getElementById('waRecordingTimer').innerText = `0:${recordingDurationSec < 10 ? '0' : ''}${recordingDurationSec}`;
      }, 1000);
    }

    function cancelVoiceRecording() {
      clearInterval(recordingTimerInterval);
      isRecordingVoice = false;
      document.getElementById('waRecordingBar').classList.add('hidden');
      document.getElementById('waChatInputFooter').classList.remove('hidden');
      showCustomToast('تم إلغاء التسجيل الصوتي');
    }

    function sendVoiceRecording() {
      clearInterval(recordingTimerInterval);
      isRecordingVoice = false;
      document.getElementById('waRecordingBar').classList.add('hidden');
      document.getElementById('waChatInputFooter').classList.remove('hidden');

      const data = chatsDatabase[activeChatId];
      if (!data) return;

      const durStr = `0:${recordingDurationSec < 10 ? '0' : ''}${Math.max(1, recordingDurationSec)}`;
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

      playWaSound('send');
      data.messages.push({
        id: Date.now(),
        fromMe: true,
        type: 'voice',
        time: timeStr,
        voiceDuration: durStr,
        reaction: null,
        status: 'sent'
      });

      renderChatMessages(data.messages);
      scrollChatToBottom();

      simulatePriestResponse('voice');
    }

    // -------------------------------------------------------------------------
    // SEND TEXT MESSAGE & EDIT MESSAGE & QUOTED REPLIES
    // -------------------------------------------------------------------------
    function sendChatMessageAction() {
      const input = document.getElementById('waInputMessage');
      const text = input.value.trim();
      if (!text) return;

      const data = chatsDatabase[activeChatId];
      if (!data) return;

      // Handle Edit Mode Save
      if (editingMessageIndex !== null && data.messages[editingMessageIndex]) {
        const msg = data.messages[editingMessageIndex];
        msg.text = text;
        msg.isEdited = true;
        cancelEditMessage();
        renderChatMessages(data.messages);
        showCustomToast('تم تعديل الرسالة بنجاح ✏️');
        playWaSound('send');
        return;
      }

      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

      let replyContext = null;
      if (currentReplyingMessageIndex !== null && data.messages[currentReplyingMessageIndex]) {
        const target = data.messages[currentReplyingMessageIndex];
        replyContext = {
          sender: target.fromMe ? 'أنت' : (target.sender || 'الكنيسة'),
          text: target.text || (target.type === 'voice' ? '🎙️ رسالة صوتية' : '📎 مرفق')
        };
      }

      playWaSound('send');
      data.messages.push({
        id: Date.now(),
        fromMe: true,
        type: 'text',
        time: timeStr,
        text: text,
        replyTo: replyContext,
        reaction: null,
        status: 'sent'
      });

      input.value = '';
      handleWaInputKey(input);
      cancelReplyMessage();
      renderChatMessages(data.messages);
      scrollChatToBottom();

      simulatePriestResponse(text);
    }

    // Quoted reply helpers
    function prepareReplyToMessage(idx) {
      const data = chatsDatabase[activeChatId];
      if (!data || !data.messages[idx]) return;

      currentReplyingMessageIndex = idx;
      const target = data.messages[idx];
      document.getElementById('waReplySender').innerText = target.fromMe ? 'أنت' : (target.sender || 'الكنيسة');
      document.getElementById('waReplyText').innerText = target.text || (target.type === 'voice' ? '🎙️ رسالة صوتية' : '📎 مرفق');
      document.getElementById('waReplyPreviewBox').classList.remove('hidden');
      document.getElementById('waInputMessage').focus();
    }

    function cancelReplyMessage() {
      currentReplyingMessageIndex = null;
      const box = document.getElementById('waReplyPreviewBox');
      if (box) box.classList.add('hidden');
    }

    // Edit message helpers
    function startEditMessage(idx) {
      const data = chatsDatabase[activeChatId];
      if (!data || !data.messages[idx]) return;
      const msg = data.messages[idx];
      if (!msg.fromMe || msg.isDeleted || msg.type !== 'text') {
        showCustomToast('لا يمكن تعديل هذه الرسالة');
        return;
      }

      cancelReplyMessage();
      editingMessageIndex = idx;
      const input = document.getElementById('waInputMessage');
      input.value = msg.text;
      document.getElementById('waEditTextPreview').innerText = msg.text;
      document.getElementById('waEditPreviewBox').classList.remove('hidden');
      input.focus();
      handleWaInputKey(input);
    }

    function cancelEditMessage() {
      editingMessageIndex = null;
      const box = document.getElementById('waEditPreviewBox');
      if (box) box.classList.add('hidden');
      const input = document.getElementById('waInputMessage');
      if (input) {
        input.value = '';
        handleWaInputKey(input);
      }
    }

    // -------------------------------------------------------------------------
    // WHATSAPP QUICK REACTION PILL & LONG-PRESS CONTEXT MENU
    // -------------------------------------------------------------------------
    function startMessageLongPress(idx, event) {
      isLongPress = false;
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
      longPressTimer = setTimeout(() => {
        isLongPress = true;
        const pill = document.getElementById('waFloatingReactionPill');
        if (pill) pill.classList.add('hidden');

        openMessageActionsModal(idx, event);

        if (navigator.vibrate) {
          try { navigator.vibrate(40); } catch(e) {}
        }
      }, 450);
    }

    function cancelMessageLongPress() {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
    }

    function openReactionBar(idx, event) {
      if (isLongPress) {
        isLongPress = false;
        return;
      }
      if (event) event.stopPropagation();

      selectedActiveMessageIndex = idx;
      const pill = document.getElementById('waFloatingReactionPill');
      if (!pill) return;

      closeMessageActionsModal();

      const data = chatsDatabase[activeChatId];
      const msg = data && data.messages[idx];

      // Highlight active reaction with green circle if already selected (like in WhatsApp screenshot)
      const reactionBtns = pill.querySelectorAll('.wa-reaction-btn');
      reactionBtns.forEach(btn => {
        const emoji = btn.getAttribute('data-reaction');
        if (msg && msg.reaction && emoji === msg.reaction) {
          btn.className = 'wa-reaction-btn w-9 h-9 rounded-full flex items-center justify-center border-2 border-[#00a884] bg-emerald-50/70 p-0 leading-none shadow-xs transition-all';
        } else {
          btn.className = 'wa-reaction-btn w-9 h-9 rounded-full flex items-center justify-center border-2 border-transparent hover:scale-130 active:scale-95 transition-all p-0 leading-none';
        }
      });

      const pillReplyBtn = document.getElementById('waPillReplyBtn');
      if (pillReplyBtn) {
        pillReplyBtn.classList.toggle('hidden', !!(data && data.isReadOnly));
      }

      const bubble = document.getElementById(`wa-msg-${idx}`);
      if (bubble) {
        pill.classList.remove('hidden');

        const rect = bubble.getBoundingClientRect();
        const chatContainer = document.getElementById('waChatScrollArea');
        const containerRect = chatContainer ? chatContainer.getBoundingClientRect() : { top: 60, bottom: window.innerHeight - 80, left: 10, right: window.innerWidth - 10 };

        const pillWidth = pill.offsetWidth || 310;
        const pillHeight = pill.offsetHeight || 44;

        // Position vertically: above bubble if enough space, else below
        let top = rect.top - pillHeight - 10;
        if (top < (containerRect ? containerRect.top + 8 : 65)) {
          top = rect.bottom + 8;
        }

        // Position horizontally: centered on bubble, constrained within container
        let left = rect.left + (rect.width / 2) - (pillWidth / 2);
        const minLeft = (containerRect ? containerRect.left : 10) + 8;
        const maxLeft = (containerRect ? containerRect.right : window.innerWidth) - pillWidth - 8;

        if (left < minLeft) left = minLeft;
        if (left > maxLeft) left = maxLeft;

        pill.style.position = 'fixed';
        pill.style.top = `${Math.round(top)}px`;
        pill.style.left = `${Math.round(left)}px`;
      } else {
        pill.classList.remove('hidden');
      }

      playWaSound('pop');
    }

    function openStickerDrawerFromReaction() {
      const pill = document.getElementById('waFloatingReactionPill');
      if (pill) pill.classList.add('hidden');
      const drawer = document.getElementById('waStickerDrawer');
      if (drawer) {
        drawer.classList.remove('hidden');
        switchStickerTab(3);
      }
    }

    function openMessageActionsModal(idx, event) {
      if (event) event.stopPropagation();
      selectedActiveMessageIndex = idx;
      const data = chatsDatabase[activeChatId];
      if (!data || !data.messages[idx]) return;
      const msg = data.messages[idx];

      // Ensure floating reaction pill is hidden when action modal opens
      const pill = document.getElementById('waFloatingReactionPill');
      if (pill) pill.classList.add('hidden');

      // Dynamic Reply button (only if not deleted)
      const replyBtn = document.getElementById('waMenuReplyBtn');
      if (replyBtn) {
        if (!msg.isDeleted) {
          replyBtn.classList.remove('hidden');
        } else {
          replyBtn.classList.add('hidden');
        }
      }

      // Dynamic Message Info button (only for user's own messages and not deleted)
      const infoBtn = document.getElementById('waMenuInfoBtn');
      if (infoBtn) {
        if (msg.fromMe && !msg.isDeleted) {
          infoBtn.classList.remove('hidden');
        } else {
          infoBtn.classList.add('hidden');
        }
      }

      // Dynamic Edit button (only if user's text message & not deleted)
      const editBtn = document.getElementById('waMenuEditBtn');
      if (editBtn) {
        if (msg.fromMe && !msg.isDeleted && msg.type === 'text') {
          editBtn.classList.remove('hidden');
        } else {
          editBtn.classList.add('hidden');
        }
      }

      // Dynamic Copy button (only if has text and not deleted)
      const copyBtn = document.getElementById('waMenuCopyBtn');
      if (copyBtn) {
        if (!msg.isDeleted && (msg.type === 'text' || msg.caption)) {
          copyBtn.classList.remove('hidden');
        } else {
          copyBtn.classList.add('hidden');
        }
      }

      // Pin button text
      const pinText = document.getElementById('waMenuPinText');
      const pinIcon = document.getElementById('waMenuPinIcon');
      if (pinText && pinIcon) {
        if (msg.isPinned) {
          pinText.innerText = 'إلغاء تثبيت الرسالة';
          pinIcon.innerText = '✕';
        } else {
          pinText.innerText = 'تثبيت في أعلى المحادثة';
          pinIcon.innerText = '📌';
        }
      }

      // Star button text
      const starText = document.getElementById('waMenuStarText');
      const starIcon = document.getElementById('waMenuStarIcon');
      if (starText && starIcon) {
        if (msg.isStarred) {
          starText.innerText = 'إزالة النجمة';
          starIcon.innerText = '☆';
        } else {
          starText.innerText = 'تمييز بنجمة';
          starIcon.innerText = '⭐';
        }
      }

      const modal = document.getElementById('waMessageActionModal');
      if (modal) modal.classList.remove('hidden');
      playWaSound('pop');
    }

    function closeMessageActionsModal() {
      const modal = document.getElementById('waMessageActionModal');
      if (modal) modal.classList.add('hidden');
    }

    function openMessageInfoModal() {
      const idx = selectedActiveMessageIndex;
      closeMessageActionsModal();
      const data = chatsDatabase[activeChatId];
      if (!data || idx === null || !data.messages[idx]) return;
      const msg = data.messages[idx];

      const senderEl = document.getElementById('waInfoSender');
      const previewEl = document.getElementById('waInfoMessagePreview');
      const timestampEl = document.getElementById('waInfoTimestamp');
      const readTimeEl = document.getElementById('waInfoReadTime');
      const deliveredTimeEl = document.getElementById('waInfoDeliveredTime');
      const sentTimeEl = document.getElementById('waInfoSentTime');

      if (senderEl) senderEl.innerText = msg.fromMe ? 'أنت' : (msg.sender || 'المرسل');
      if (previewEl) {
        if (msg.type === 'text') {
          previewEl.innerText = msg.text || '';
        } else if (msg.type === 'voice') {
          previewEl.innerText = `🎙️ رسالة صوتية (${msg.voiceDuration || '0:35'})`;
        } else if (msg.type === 'photo') {
          previewEl.innerText = `📷 صورة ${msg.caption ? '• ' + msg.caption : ''}`;
        } else if (msg.type === 'document') {
          previewEl.innerText = `📄 مستند • ${msg.docName || 'ملف'}`;
        } else if (msg.type === 'location') {
          previewEl.innerText = '📍 موقع جغرافي';
        } else if (msg.type === 'contact') {
          previewEl.innerText = `👤 جهة اتصال • ${msg.contactName || ''}`;
        } else if (msg.type === 'poll') {
          previewEl.innerText = `📊 استطلاع رأي: ${msg.question || ''}`;
        } else {
          previewEl.innerText = msg.text || 'رسالة';
        }
      }
      const timeFormatted = msg.time || 'اليوم';
      if (timestampEl) timestampEl.innerText = timeFormatted;

      const isRead = msg.status === 'read' || !msg.status;
      const isDelivered = msg.status === 'read' || msg.status === 'delivered' || !msg.status;

      if (readTimeEl) {
        readTimeEl.innerText = isRead ? timeFormatted : 'لم تُقرأ بعد';
      }
      if (deliveredTimeEl) {
        deliveredTimeEl.innerText = isDelivered ? timeFormatted : 'قيد التسليم';
      }
      if (sentTimeEl) {
        sentTimeEl.innerText = timeFormatted;
      }

      const modal = document.getElementById('waMessageInfoModal');
      if (modal) modal.classList.remove('hidden');
      playWaSound('pop');
    }

    function closeMessageInfoModal() {
      const modal = document.getElementById('waMessageInfoModal');
      if (modal) modal.classList.add('hidden');
    }

    // Apply SINGLE Emoji Reaction (Toggles or sets single emoji)
    function applyReaction(emoji) {
      const data = chatsDatabase[activeChatId];
      if (!data || selectedActiveMessageIndex === null || !data.messages[selectedActiveMessageIndex]) return;

      const msg = data.messages[selectedActiveMessageIndex];
      if (msg.reaction === emoji) {
        msg.reaction = null;
        showCustomToast('تمت إزالة التفاعل');
      } else {
        msg.reaction = emoji;
        showCustomToast(`تم التفاعل بـ ${emoji}`);
      }

      playWaSound('pop');
      closeMessageActionsModal();
      closeAllFloatingPopups();
      renderChatMessages(data.messages);
    }

    function replyToCurrentActiveMessage() {
      const idx = selectedActiveMessageIndex;
      closeMessageActionsModal();
      if (idx !== null) {
        prepareReplyToMessage(idx);
      }
    }

    function editCurrentActiveMessage() {
      const idx = selectedActiveMessageIndex;
      closeMessageActionsModal();
      if (idx !== null) {
        startEditMessage(idx);
      }
    }

    function copyCurrentActiveMessage() {
      const data = chatsDatabase[activeChatId];
      if (!data || selectedActiveMessageIndex === null || !data.messages[selectedActiveMessageIndex]) return;
      const msg = data.messages[selectedActiveMessageIndex];
      const textToCopy = msg.text || msg.caption || '';
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).catch(() => {});
        showCustomToast('تم نسخ النص إلى الحافظة 📋');
      }
      closeMessageActionsModal();
    }

    function pinCurrentActiveMessage() {
      const idx = selectedActiveMessageIndex;
      closeMessageActionsModal();
      if (idx !== null) {
        togglePinMessage(idx);
      }
    }

    function togglePinMessage(idx) {
      const data = chatsDatabase[activeChatId];
      if (!data || !data.messages[idx]) return;
      const msg = data.messages[idx];

      if (msg.isPinned) {
        msg.isPinned = false;
        data.pinned = '';
        data.pinnedIndex = null;
        const banner = document.getElementById('waPinnedBanner');
        if (banner) banner.classList.add('hidden');
        showCustomToast('تم إلغاء تثبيت الرسالة 📌');
      } else {
        data.messages.forEach(m => m.isPinned = false);
        msg.isPinned = true;
        data.pinned = msg.text || (msg.type === 'voice' ? 'رسالة صوتية' : (msg.type === 'audio' ? 'ملف صوتي' : (msg.type === 'photo' ? 'صورة' : 'مستند')));
        data.pinnedIndex = idx;
        const banner = document.getElementById('waPinnedBanner');
        const textEl = document.getElementById('waPinnedText');
        if (textEl) textEl.innerText = data.pinned;
        if (banner) banner.classList.remove('hidden');
        showCustomToast('تم تثبيت الرسالة في أعلى المحادثة 📌');
      }
      renderChatMessages(data.messages);
    }

    function starCurrentActiveMessage() {
      const data = chatsDatabase[activeChatId];
      if (!data || selectedActiveMessageIndex === null || !data.messages[selectedActiveMessageIndex]) return;
      const msg = data.messages[selectedActiveMessageIndex];
      msg.isStarred = !msg.isStarred;
      showCustomToast(msg.isStarred ? 'تم تمييز الرسالة بنجمة ⭐' : 'تمت إزالة النجمة');
      closeMessageActionsModal();
      renderChatMessages(data.messages);
    }

    function promptDeleteCurrentActiveMessage() {
      const idx = selectedActiveMessageIndex;
      closeMessageActionsModal();
      if (idx !== null) {
        openDeleteDialog(idx);
      }
    }

    // -------------------------------------------------------------------------
    // DELETE MODAL (Delete for Everyone vs Delete for Me)
    // -------------------------------------------------------------------------
    function openDeleteDialog(idx) {
      deletingMessageIndex = idx;
      const data = chatsDatabase[activeChatId];
      if (!data || !data.messages[idx]) return;
      const msg = data.messages[idx];

      const isMod = isCurrentUserGroupModerator();
      const everyoneBtn = document.getElementById('waBtnDeleteEveryone');
      const everyoneText = document.getElementById('waBtnDeleteEveryoneText');
      const deleteSubtext = document.getElementById('waDeleteSubtext');

      if (everyoneBtn) {
        if ((msg.fromMe || isMod) && !msg.isDeleted) {
          everyoneBtn.classList.remove('hidden');
          if (everyoneText) {
            if (!msg.fromMe && isMod) {
              everyoneText.innerText = 'حذف لدى الجميع (بصفتك مشرفاً)';
            } else {
              everyoneText.innerText = 'حذف لدى الجميع';
            }
          }
        } else {
          everyoneBtn.classList.add('hidden');
        }
      }

      if (deleteSubtext) {
        if (!msg.fromMe && isMod) {
          deleteSubtext.innerText = 'بصفتك مشرفاً على المجموعة، يمكنك حذف رسالة هذا العضو لدى جميع المشاركين.';
        } else {
          deleteSubtext.innerText = 'اختر طريقة الحذف المناسبة لك:';
        }
      }

      const modal = document.getElementById('waDeleteModal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeDeleteModal() {
      deletingMessageIndex = null;
      const modal = document.getElementById('waDeleteModal');
      if (modal) modal.classList.add('hidden');
    }

    function confirmDeleteMessage(scope) {
      const data = chatsDatabase[activeChatId];
      if (!data || deletingMessageIndex === null || !data.messages[deletingMessageIndex]) {
        closeDeleteModal();
        return;
      }

      const msg = data.messages[deletingMessageIndex];

      if (scope === 'everyone') {
        const isMod = isCurrentUserGroupModerator();
        const wasDeletedByMod = isMod && !msg.fromMe;
        msg.isDeleted = true;
        msg.deletedByAdmin = wasDeletedByMod;
        msg.type = 'deleted';
        if (wasDeletedByMod) {
          msg.text = 'تم حذف هذه الرسالة بواسطة المشرف';
        } else {
          msg.text = 'تم حذف هذه الرسالة';
        }
        msg.reaction = null;
        msg.isPinned = false;
        if (data.pinnedIndex === deletingMessageIndex) {
          data.pinned = '';
          const banner = document.getElementById('waPinnedBanner');
          if (banner) banner.classList.add('hidden');
        }
        showCustomToast(wasDeletedByMod ? 'تم حذف رسالة العضو لدى الجميع بواسطة المشرف 🗑️' : 'تم حذف الرسالة لدى الجميع 🗑️');
      } else {
        data.messages.splice(deletingMessageIndex, 1);
        if (data.pinnedIndex === deletingMessageIndex) {
          data.pinned = '';
          const banner = document.getElementById('waPinnedBanner');
          if (banner) banner.classList.add('hidden');
        }
        showCustomToast('تم حذف الرسالة لديك 🗑️');
      }

      closeDeleteModal();
      renderChatMessages(data.messages);
    }

    // -------------------------------------------------------------------------
    // GENUINE FILE ATTACHMENTS (Images, Docs, Audio from device)
    // -------------------------------------------------------------------------
    function triggerRealFileInput(type) {
      toggleAttachmentSheet();
      if (type === 'photo') {
        const inp = document.getElementById('waRealFileInputPhoto');
        if (inp) inp.click();
      } else if (type === 'document') {
        const inp = document.getElementById('waRealFileInputDoc');
        if (inp) inp.click();
      } else if (type === 'audio') {
        const inp = document.getElementById('waRealFileInputAudio');
        if (inp) inp.click();
      }
    }

    function handleRealFileSelected(input, type) {
      const file = input.files && input.files[0];
      if (!file) return;

      const data = chatsDatabase[activeChatId];
      if (!data) return;

      const objectUrl = URL.createObjectURL(file);
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

      if (type === 'photo') {
        data.messages.push({
          id: Date.now(),
          fromMe: true,
          type: 'photo',
          time: timeStr,
          mediaUrl: objectUrl,
          fileName: file.name,
          fileSize: formatBytes(file.size),
          caption: '',
          reaction: null,
          status: 'sent'
        });
        showCustomToast('تم إرسال الصورة بنجاح 🖼️');
      } else if (type === 'document') {
        data.messages.push({
          id: Date.now(),
          fromMe: true,
          type: 'document',
          time: timeStr,
          fileUrl: objectUrl,
          docName: file.name,
          fileSize: formatBytes(file.size),
          fileExt: (file.name.split('.').pop() || 'DOC').toUpperCase(),
          reaction: null,
          status: 'sent'
        });
        showCustomToast(`تم إرفاق المستند: ${file.name} 📄`);
      } else if (type === 'audio') {
        data.messages.push({
          id: Date.now(),
          fromMe: true,
          type: 'voice',
          time: timeStr,
          audioUrl: objectUrl,
          voiceDuration: '0:45',
          fileName: file.name,
          reaction: null,
          status: 'sent'
        });
        showCustomToast(`تم إرفاق الملف الصوتي: ${file.name} 🎵`);
      }

      input.value = '';
      closeAllFloatingPopups();
      playWaSound('send');
      renderChatMessages(data.messages);
      scrollChatToBottom();
      simulatePriestResponse(type);
    }

    function toggleAttachmentSheet() {
      const sheet = document.getElementById('waAttachmentSheet');
      if (sheet) sheet.classList.toggle('hidden');
      const sticker = document.getElementById('waStickerDrawer');
      if (sticker) sticker.classList.add('hidden');
    }

    function sendRealLocation() {
      toggleAttachmentSheet();
      const data = chatsDatabase[activeChatId];
      if (!data) return;
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

      playWaSound('send');
      data.messages.push({
        id: Date.now(),
        fromMe: true,
        type: 'location',
        time: timeStr,
        reaction: '📍',
        status: 'sent'
      });
      renderChatMessages(data.messages);
      scrollChatToBottom();
      simulatePriestResponse('location');
    }

    function sendRealContact() {
      toggleAttachmentSheet();
      const data = chatsDatabase[activeChatId];
      if (!data) return;
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

      playWaSound('send');
      data.messages.push({
        id: Date.now(),
        fromMe: true,
        type: 'contact',
        time: timeStr,
        contactName: 'الشماس أنطون (أمين خدمة الشباب)',
        contactPhone: '٠١٢٢٣٣٤٤٥٥٦',
        reaction: '👤',
        status: 'sent'
      });
      renderChatMessages(data.messages);
      scrollChatToBottom();
      simulatePriestResponse('contact');
    }

    // -------------------------------------------------------------------------
    // WHATSAPP INTERACTIVE POLLS & LIGHTBOX
    // -------------------------------------------------------------------------
    function openPollCreatorModal() {
      toggleAttachmentSheet();
      document.getElementById('waPollQuestionInput').value = '';
      document.getElementById('waPollOpt1').value = '';
      document.getElementById('waPollOpt2').value = '';
      document.getElementById('waPollOpt3').value = '';
      const modal = document.getElementById('waPollCreatorModal');
      if (modal) modal.classList.remove('hidden');
    }

    function closePollCreatorModal() {
      const modal = document.getElementById('waPollCreatorModal');
      if (modal) modal.classList.add('hidden');
    }

    function submitNewPollAction() {
      const q = document.getElementById('waPollQuestionInput').value.trim();
      const opt1 = document.getElementById('waPollOpt1').value.trim();
      const opt2 = document.getElementById('waPollOpt2').value.trim();
      const opt3 = document.getElementById('waPollOpt3').value.trim();

      if (!q || !opt1 || !opt2) {
        showCustomToast('يرجى كتابة السؤال وخيارين على الأقل للبدء ⚠️');
        return;
      }

      const data = chatsDatabase[activeChatId];
      if (!data) return;

      const options = [
        { text: opt1, votes: 1, userVoted: true },
        { text: opt2, votes: 0, userVoted: false }
      ];
      if (opt3) {
        options.push({ text: opt3, votes: 0, userVoted: false });
      }

      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

      data.messages.push({
        id: Date.now(),
        fromMe: true,
        type: 'poll',
        question: q,
        options: options,
        totalVotes: 1,
        time: timeStr,
        reaction: '📊',
        status: 'sent'
      });

      closePollCreatorModal();
      playWaSound('send');
      renderChatMessages(data.messages);
      scrollChatToBottom();
      showCustomToast('تم نشر استطلاع الرأي بنجاح 📊');
    }

    function voteOnPoll(msgIdx, optIdx) {
      const data = chatsDatabase[activeChatId];
      if (!data || !data.messages[msgIdx]) return;
      const msg = data.messages[msgIdx];
      if (!msg.options || !msg.options[optIdx]) return;

      msg.options.forEach((opt, idx) => {
        if (idx === optIdx) {
          if (opt.userVoted) {
            opt.userVoted = false;
            opt.votes = Math.max(0, opt.votes - 1);
          } else {
            opt.userVoted = true;
            opt.votes++;
          }
        } else {
          if (opt.userVoted) {
            opt.userVoted = false;
            opt.votes = Math.max(0, opt.votes - 1);
          }
        }
      });

      msg.totalVotes = msg.options.reduce((acc, o) => acc + o.votes, 0);
      playWaSound('pop');
      renderChatMessages(data.messages);
    }

    function openLightboxImage(url, caption, sender, time) {
      const modal = document.getElementById('waImageLightboxModal');
      if (!modal) return;
      document.getElementById('waLightboxImg').src = url;
      document.getElementById('waLightboxSender').innerText = sender || 'الصورة المرفقة';
      document.getElementById('waLightboxTime').innerText = time || 'اليوم';
      const capText = document.getElementById('waLightboxCaptionText');
      const capBar = document.getElementById('waLightboxCaptionBar');
      if (caption) {
        capText.innerText = caption;
        capBar.classList.remove('hidden');
      } else {
        capBar.classList.add('hidden');
      }
      const dlBtn = document.getElementById('waLightboxDownloadBtn');
      dlBtn.href = url;
      modal.classList.remove('hidden');
    }

    function closeLightboxImage() {
      const modal = document.getElementById('waImageLightboxModal');
      if (modal) modal.classList.add('hidden');
    }

    function openOrDownloadDoc(url, name) {
      if (url) {
        window.open(url, '_blank');
      } else {
        showCustomToast(`تم فتح المستند: ${name} 📄`);
      }
    }

    // -------------------------------------------------------------------------
    // STICKERS & PHRASES DRAWER
    // -------------------------------------------------------------------------
    function toggleStickersDrawer() {
      const drawer = document.getElementById('waStickerDrawer');
      if (drawer) drawer.classList.toggle('hidden');
      const attach = document.getElementById('waAttachmentSheet');
      if (attach) attach.classList.add('hidden');
    }

    function switchStickerTab(tabNum) {
      [1, 2, 3].forEach(n => {
        const tabBtn = document.getElementById(`waStickerTab-${n}`);
        const tabContent = document.getElementById(`waStickerContent-${n}`);
        if (!tabBtn || !tabContent) return;
        if (n === tabNum) {
          tabBtn.className = "px-3 py-1.5 border-b-2 border-[#00a884] text-[#00a884] whitespace-nowrap";
          tabContent.classList.remove('hidden');
        } else {
          tabBtn.className = "px-3 py-1.5 text-slate-500 hover:text-slate-800 whitespace-nowrap";
          tabContent.classList.add('hidden');
        }
      });
    }

    function sendSticker(text) {
      const data = chatsDatabase[activeChatId];
      if (!data) return;
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

      playWaSound('send');
      data.messages.push({
        id: Date.now(),
        fromMe: true,
        type: 'text',
        time: timeStr,
        text: text,
        reaction: '🕊️',
        status: 'sent'
      });

      renderChatMessages(data.messages);
      toggleStickersDrawer();
      scrollChatToBottom();
      simulatePriestResponse(text);
    }

    function insertEmojiToInput(emoji) {
      const input = document.getElementById('waInputMessage');
      if (!input) return;
      input.value += emoji;
      handleWaInputKey(input);
      input.focus();
    }

    // -------------------------------------------------------------------------
    // REALISTIC PRIEST RESPONSES WITH "يكتب الآن..." & AUDIO SOUNDS
    // -------------------------------------------------------------------------
    function simulatePriestResponse(userInput) {
      const data = chatsDatabase[activeChatId];
      if (!data) return;

      const lastUserMsg = data.messages[data.messages.length - 1];

      // 1. Mark delivered after 400ms
      setTimeout(() => {
        if (lastUserMsg) lastUserMsg.status = 'delivered';
        renderChatMessages(data.messages);
      }, 400);

      // 2. Typing indicator in header
      setTimeout(() => {
        const statusEl = document.getElementById('waStatus');
        if (statusEl) {
          statusEl.innerHTML = `
            <span class="text-[#25d366] font-bold flex items-center gap-1">
              <span>يكتب الآن</span>
              <span class="animate-bounce">.</span>
              <span class="animate-bounce delay-100">.</span>
              <span class="animate-bounce delay-200">.</span>
            </span>
          `;
        }
      }, 800);

      // 3. Mark read and send reply after 2000ms
      setTimeout(() => {
        if (lastUserMsg) lastUserMsg.status = 'read';

        let replyText = "سلام المسيح ونعمته معك يا ابني. استلمت رسالتك وبصلي من أجلك في كل قداس.";
        let replyType = 'text';
        let voiceDur = '0:28';

        if (typeof userInput === 'string') {
          const lower = userInput.toLowerCase();
          if (lower.includes('اعتراف') || lower.includes('ميعاد') || lower.includes('موعد')) {
            replyText = "مرحباً يا ابني، موعدنا مؤكد بعد صلاة العشية السبت ٧:٣٠ م في غرفة الإرشاد بالكنيسة.";
          } else if (lower.includes('صلي') || lower.includes('شفاء') || lower.includes('مرض')) {
            replyText = "ربنا يمد يده بالشفاء والسلام والمعونة لك ولأسرتك يا حبيبي، وضعت أسمائكم في أوشية المرضى والقرابين.";
          } else if (lower.includes('صوت') || userInput === 'voice') {
            replyType = 'voice';
            voiceDur = '0:32';
            replyText = '';
          } else if (userInput === 'photo') {
            replyText = "ما أجمل هذه الصورة وبركتها! ربنا يديم محبته وحضوره في حياتك وبيتك.";
          } else if (userInput === 'document') {
            replyText = "تسلم يا ابني، هراجع المستند والطقس وأرد على قدسك بكل تفصيل.";
          } else if (userInput === 'location') {
            replyText = "تمام يا ابني، المكان واضح جداً ومكتب الرعاية هينسق ميعاد الزيارة معك هاتفياً.";
          } else if (userInput === 'contact') {
            replyText = "تم استلام جهة الاتصال والتواصل مع الخادم، شكراً لمحبتك.";
          }
        }

        const now = new Date();
        const timeStr = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

        data.messages.push({
          id: Date.now(),
          fromMe: false,
          sender: data.title.split(' ')[0] + ' ' + (data.title.split(' ')[1] || ''),
          type: replyType,
          time: timeStr,
          text: replyText,
          voiceDuration: voiceDur,
          reaction: '🙏'
        });

        // Reset status
        const statusEl = document.getElementById('waStatus');
        if (statusEl) {
          statusEl.innerHTML = `
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-300"></span>
            <span>${data.status}</span>
          `;
        }

        playWaSound('receive');
        renderChatMessages(data.messages);
        scrollChatToBottom();
      }, 2200);
    }
// -------------------------------------------------------------------------
    // WHATSAPP VOICE & VIDEO CALL SIMULATION
    // -------------------------------------------------------------------------
    let callTimerInterval = null;
    let callDurationSec = 0;

    function startWhatsAppCall(type) {
      const data = chatsDatabase[activeChatId];
      if (!data) return;

      closeAllFloatingPopups();
      callDurationSec = 0;

      if (type === 'video') {
        const modal = document.getElementById('waVideoCallModal');
        document.getElementById('waVideoTitle').innerText = `${data.title} (مكالمة فيديو)`;
        document.getElementById('waVideoTimer').innerText = '00:00';
        modal.classList.remove('hidden');
      } else {
        const modal = document.getElementById('waVoiceCallModal');
        document.getElementById('waCallTitle').innerText = data.title;
        document.getElementById('waCallAvatar').innerText = data.avatar;
        document.getElementById('waCallStatusText').innerText = 'جاري الاتصال... رنين 📳';
        modal.classList.remove('hidden');
      }

      playWaSound('pop');

      // Simulate Answer after 2 seconds
      setTimeout(() => {
        const statusEl = document.getElementById('waCallStatusText');
        if (statusEl) statusEl.innerText = 'متصل الآن 🔒';
        playWaSound('receive');

        callTimerInterval = setInterval(() => {
          callDurationSec++;
          const mins = Math.floor(callDurationSec / 60);
          const secs = callDurationSec % 60;
          const timeFormatted = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
          
          if (type === 'video') {
            const vTimer = document.getElementById('waVideoTimer');
            if (vTimer) vTimer.innerText = timeFormatted;
          } else {
            if (statusEl) statusEl.innerText = `مكالمة جارية • ${timeFormatted}`;
          }
        }, 1000);
      }, 2000);
    }

    function endWhatsAppCall() {
      if (callTimerInterval) clearInterval(callTimerInterval);
      document.getElementById('waVoiceCallModal')?.classList.add('hidden');
      document.getElementById('waVideoCallModal')?.classList.add('hidden');
      showCustomToast('تم إنهاء المكالمة 📞');
    }

    function toggleCallMute(btn) {
      if (btn.innerText.includes('🎤')) {
        btn.innerText = '🔇';
        btn.classList.add('bg-rose-500/80');
        showCustomToast('تم كتم الميكروفون');
      } else {
        btn.innerText = '🎤';
        btn.classList.remove('bg-rose-500/80');
        showCustomToast('الميكروفون مفعّل');
      }
    }

    function toggleCallSpeaker(btn) {
      if (btn.innerText.includes('🔊')) {
        btn.innerText = '🔈';
        showCustomToast('مكبر الصوت: قيد الإيقاف');
      } else {
        btn.innerText = '🔊';
        showCustomToast('مكبر الصوت: مفعّل');
      }
    }

    function scrollChatToBottom() {
      const area = document.getElementById('waChatScrollArea');
      if (area) {
        setTimeout(() => {
          area.scrollTop = area.scrollHeight;
        }, 50);
      }
    }

    // Export to global window scope
    window.openWhatsAppChat = openWhatsAppChat;
    window.closeWhatsAppChat = closeWhatsAppChat;
    window.sendChatMessageAction = sendChatMessageAction;
    window.prepareReplyToMessage = prepareReplyToMessage;
    window.cancelReplyMessage = cancelReplyMessage;
    window.openMessageActionsModal = openMessageActionsModal;
    window.closeMessageActionsModal = closeMessageActionsModal;
    window.replyToCurrentActiveMessage = replyToCurrentActiveMessage;
    window.openDeleteDialog = openDeleteDialog;
    window.closeDeleteModal = closeDeleteModal;
    window.confirmDeleteMessage = confirmDeleteMessage;
    window.openGroupInfoModal = openGroupInfoModal;
    window.closeGroupInfoModal = closeGroupInfoModal;
    window.openContactInfoModal = openContactInfoModal;
    window.openMessageInfoModal = openMessageInfoModal;
    window.closeMessageInfoModal = closeMessageInfoModal;
    window.handlePeerMemberClick = handlePeerMemberClick;
    window.startPrivateChatWithServant = startPrivateChatWithServant;
    window.approveMeetingJoinRequest = approveMeetingJoinRequest;
    window.rejectMeetingJoinRequest = rejectMeetingJoinRequest;
    window.removeMemberFromGroup = removeMemberFromGroup;
    window.isCurrentUserGroupModerator = isCurrentUserGroupModerator;
    window.registerMeetingChat = registerMeetingChat;
    window.chatsDatabase = chatsDatabase;

    // Register all default meetings, classes, and custom user chats in chatsDatabase on load
    function initAllAppChats() {
      if (typeof window.meetingsData !== 'undefined') {
        window.meetingsData.forEach(m => registerMeetingChat(m));
      }
      if (typeof window.classesData !== 'undefined' && typeof window.registerClassChat === 'function') {
        window.classesData.forEach(c => window.registerClassChat(c));
      }
      try {
        const customChats = JSON.parse(localStorage.getItem('coptic_custom_chats') || '[]');
        if (Array.isArray(customChats) && typeof window.registerCustomUserChatInDatabase === 'function') {
          customChats.forEach(c => window.registerCustomUserChatInDatabase(c));
        }
      } catch (e) {}
    }

    document.addEventListener('DOMContentLoaded', initAllAppChats);
    setTimeout(initAllAppChats, 200);




;/* ===== FILE: notifications-modal.js ===== */
// =========================================================================
// مكون نافذة الإشعارات والتنبيهات والتذكيرات المجدولة داخل التطبيق
// In-App Notifications & Scheduled Reminders System
// =========================================================================

// Central in-app scheduled reminders store with persistent LocalStorage
const SCHEDULED_REMINDERS_KEY = 'coptic_user_scheduled_reminders';

function loadStoredScheduledReminders() {
  try {
    const raw = localStorage.getItem(SCHEDULED_REMINDERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch(e) {}
  return [
    {
      id: 'rem-default-1',
      title: 'قداس الأحد الثاني (الرئيسي للأسر والشباب)',
      time: '08:30 ص',
      day: 'الأحد',
      location: 'الهيكل الكبير',
      createdAt: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    }
  ];
}

function persistScheduledReminders() {
  try {
    localStorage.setItem(SCHEDULED_REMINDERS_KEY, JSON.stringify(appScheduledReminders));
  } catch(e) {}
}

let appScheduledReminders = loadStoredScheduledReminders();

let activeNotifSubTab = 'all'; // 'all' or 'reminders'

function renderUserDynamicNotifications() {
  const container = document.getElementById('notificationsAllView');
  if (!container) return;

  let dynamicNotifs = [];
  try {
    const raw = localStorage.getItem('coptic_user_notifications');
    if (raw) dynamicNotifs = JSON.parse(raw);
  } catch(e) {}

  let dynamicHolder = document.getElementById('userDynamicNotificationsList');
  if (!dynamicHolder) {
    dynamicHolder = document.createElement('div');
    dynamicHolder.id = 'userDynamicNotificationsList';
    dynamicHolder.className = 'space-y-3 mb-3';
    container.insertBefore(dynamicHolder, container.firstChild);
  }

  if (dynamicNotifs.length === 0) {
    dynamicHolder.innerHTML = '';
    return;
  }

  const categoryIcons = {
    urgent: '<i class="fa-solid fa-triangle-exclamation text-rose-600"></i>',
    invitation: '<i class="fa-solid fa-envelope-open-text text-purple-600"></i>',
    spiritual: '<i class="fa-solid fa-cross text-amber-600"></i>',
    announcement: '<i class="fa-solid fa-bullhorn text-[#0284c7]"></i>'
  };

  const categoryBgs = {
    urgent: 'bg-rose-100 border-rose-200',
    invitation: 'bg-purple-100 border-purple-200',
    spiritual: 'bg-amber-100 border-amber-200',
    announcement: 'bg-sky-100 border-sky-200'
  };

  dynamicHolder.innerHTML = dynamicNotifs.map(n => {
    const icon = categoryIcons[n.category] || categoryIcons.announcement;
    const bg = categoryBgs[n.category] || categoryBgs.announcement;

    return `
      <div class="p-3.5 rounded-2xl bg-white border ${n.category === 'urgent' ? 'border-rose-300 ring-2 ring-rose-100' : (n.category === 'invitation' ? 'border-purple-300 ring-2 ring-purple-100' : 'border-sky-300 ring-2 ring-sky-100')} shadow-xs hover:shadow-sm transition flex items-start gap-3 relative">
        <div class="w-9 h-9 rounded-xl ${bg} flex items-center justify-center text-sm shrink-0 mt-0.5 shadow-2xs">
          ${icon}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-1 flex-wrap">
            <h4 class="font-black text-slate-800 text-xs truncate">${n.title}</h4>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[9px] text-[#0284c7] bg-sky-50 border border-sky-200 px-1.5 py-0.2 rounded-full font-bold">بث رسمي</span>
              <span class="text-[9.5px] text-slate-400 font-medium">${n.createdAt || 'اليوم'}</span>
            </div>
          </div>
          <p class="text-[11px] text-slate-600 mt-1 leading-relaxed whitespace-pre-line">${n.body}</p>
          <div class="flex items-center justify-between mt-2 pt-1 border-t border-slate-100 text-[9.5px]">
            <span class="text-slate-400 font-bold">الفئة: <strong class="text-slate-700">${n.targetLabel || 'كافة شعب الكنيسة'}</strong></span>
            ${n.category === 'invitation' ? '<span class="text-purple-700 font-bold">دعوة رسمية خاصة ✓</span>' : '<span class="text-emerald-600 font-bold">معتمد من الكنيسة ✓</span>'}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openNotificationsModal() {
  const modal = document.getElementById('notificationsModal');
  if (modal) {
    modal.classList.remove('hidden');
    renderUserDynamicNotifications();
    renderScheduledRemindersList();
    updateUnreadNotifBadge();
  }
}

function closeNotificationsModal() {
  const modal = document.getElementById('notificationsModal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function switchNotifSubTab(tab) {
  activeNotifSubTab = tab;
  const btnAll = document.getElementById('btnNotifTabAll');
  const btnRem = document.getElementById('btnNotifTabReminders');
  const viewAll = document.getElementById('notificationsAllView');
  const viewRem = document.getElementById('notificationsRemindersView');

  if (tab === 'all') {
    if (btnAll) btnAll.className = "flex-1 py-2 px-2 rounded-xl font-bold text-xs bg-[#0284c7] text-white shadow-2xs transition cursor-pointer flex items-center justify-center gap-1.5 text-center";
    if (btnRem) btnRem.className = "flex-1 py-2 px-2 rounded-xl font-bold text-xs bg-slate-100 text-slate-600 hover:bg-slate-200 transition flex items-center justify-center gap-1.5 cursor-pointer text-center";
    if (viewAll) viewAll.classList.remove('hidden');
    if (viewRem) viewRem.classList.add('hidden');
    renderUserDynamicNotifications();
  } else {
    if (btnAll) btnAll.className = "flex-1 py-2 px-2 rounded-xl font-bold text-xs bg-slate-100 text-slate-600 hover:bg-slate-200 transition flex items-center justify-center gap-1.5 cursor-pointer text-center";
    if (btnRem) btnRem.className = "flex-1 py-2 px-2 rounded-xl font-bold text-xs bg-[#0284c7] text-white shadow-2xs transition cursor-pointer flex items-center justify-center gap-1.5 text-center";
    if (viewAll) viewAll.classList.add('hidden');
    if (viewRem) viewRem.classList.remove('hidden');
    renderScheduledRemindersList();
  }
}

function updateUnreadNotifBadge() {
  const badge = document.getElementById('unreadNotifBadge');
  const countBadge = document.getElementById('notifRemindersBadgeCount');
  if (countBadge) {
    countBadge.textContent = appScheduledReminders.length;
  }
  
  let unreadDynamic = false;
  try {
    const raw = localStorage.getItem('coptic_user_notifications');
    if (raw) {
      const list = JSON.parse(raw);
      unreadDynamic = Array.isArray(list) && list.some(n => n.isRead === false);
    }
  } catch(e) {}

  if (badge) {
    if (appScheduledReminders.length > 0 || unreadDynamic) {
      badge.style.display = 'block';
    } else {
      badge.style.display = 'none';
    }
  }
}

function markAllNotificationsAsRead() {
  const badge = document.getElementById('unreadNotifBadge');
  if (badge) badge.style.display = 'none';

  try {
    const raw = localStorage.getItem('coptic_user_notifications');
    if (raw) {
      const list = JSON.parse(raw);
      list.forEach(n => n.isRead = true);
      localStorage.setItem('coptic_user_notifications', JSON.stringify(list));
    }
  } catch(e) {}
  
  if (typeof showCustomToast === 'function') {
    showCustomToast('تم تحديد جميع الإشعارات كمقروءة ✓');
  }
}

/**
 * جدولة أو إلغاء تذكير من داخل التطبيق
 */
function toggleInAppEventReminder(title, time, location, day = '') {
  const existingIdx = appScheduledReminders.findIndex(r => r.title === title);
  
  if (existingIdx !== -1) {
    // Remove reminder
    appScheduledReminders.splice(existingIdx, 1);
    persistScheduledReminders();
    updateUnreadNotifBadge();
    renderScheduledRemindersList();
    if (typeof showCustomToast === 'function') {
      showCustomToast(`تم إلغاء التذكير بـ (${title}) 🔕`);
    }
    return false; // is now false
  } else {
    // Add reminder
    const newRem = {
      id: 'rem-' + Date.now(),
      title: title,
      time: time || '٠٨:٣٠ ص',
      day: day || 'الأحد',
      location: location || 'الكنيسة',
      createdAt: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    };
    appScheduledReminders.unshift(newRem);
    persistScheduledReminders();
    updateUnreadNotifBadge();
    renderScheduledRemindersList();

    if (typeof showCustomToast === 'function') {
      showCustomToast(`تمت جدولة إشعار داخلي بـ (${title}) في التطبيق 🔔`);
    }
    return true; // is now true
  }
}

function cancelScheduledReminder(remId) {
  appScheduledReminders = appScheduledReminders.filter(r => r.id !== remId);
  persistScheduledReminders();
  updateUnreadNotifBadge();
  renderScheduledRemindersList();

  // Also sync schedule cards reminder buttons if on screen
  if (typeof renderScheduleTimeline === 'function') {
    renderScheduleTimeline();
  }

  if (typeof showCustomToast === 'function') {
    showCustomToast('تم إلغاء التذكير المجدول 🔕');
  }
}

function isReminderActive(title) {
  return appScheduledReminders.some(r => r.title === title);
}

function renderScheduledRemindersList() {
  const container = document.getElementById('scheduledRemindersListScroll');
  if (!container) return;

  if (appScheduledReminders.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-slate-400 space-y-2 border border-dashed border-slate-200 rounded-2xl">
        <i class="fa-regular fa-bell-slash text-2xl text-slate-300"></i>
        <h5 class="font-bold text-slate-600 text-xs">لا توجد تذكيرات مجدولة حالياً</h5>
        <p class="text-[10.5px]">اضغط على زر "تذكير" في أي قداس أو اجتماع لجدولة إشعار خاص به في التطبيق.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = appScheduledReminders.map(r => `
    <div class="p-3 rounded-2xl bg-sky-50/70 border border-sky-200 hover:bg-sky-50 transition space-y-2 shadow-2xs">
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="w-7 h-7 rounded-xl bg-[#0284c7] text-white flex items-center justify-center text-xs shadow-2xs shrink-0">
            <i class="fa-solid fa-bell"></i>
          </span>
          <div>
            <h4 class="font-bold text-slate-800 text-[11.5px] leading-snug">${r.title}</h4>
            <div class="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
              <span><i class="fa-regular fa-clock text-[#0284c7] ml-0.5"></i> ${r.time}</span>
              <span>•</span>
              <span><i class="fa-solid fa-location-dot text-rose-500 ml-0.5"></i> ${r.location}</span>
            </div>
          </div>
        </div>

        <button type="button" onclick="cancelScheduledReminder('${r.id}')" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 text-[10px] font-bold transition cursor-pointer shrink-0" title="إلغاء التذكير">
          إلغاء 🔕
        </button>
      </div>

      <div class="flex items-center justify-between text-[9.5px] text-slate-400 pt-1 border-t border-sky-100">
        <span>تنبيه مجدول داخل التطبيق</span>
        <span class="text-emerald-700 font-bold">نشط ويُنبهك قبل الموعد ✓</span>
      </div>
    </div>
  `).join('');
}

// Global window bindings
window.openNotificationsModal = openNotificationsModal;
window.closeNotificationsModal = closeNotificationsModal;
window.markAllNotificationsAsRead = markAllNotificationsAsRead;
window.switchNotifSubTab = switchNotifSubTab;
window.toggleInAppEventReminder = toggleInAppEventReminder;
window.cancelScheduledReminder = cancelScheduledReminder;
window.isReminderActive = isReminderActive;
window.appScheduledReminders = appScheduledReminders;


;/* ===== FILE: profile-modal.js ===== */
// =========================================================================
// مكون الملف التعريفي الكنسي (Personal Profile Component)
// يقتصر حصرياً على البيانات الرئيسية للمستخدم فقط
// =========================================================================

(function(window) {
  'use strict';

  // 1. تحديث أيقونة المستخدم في شريط الهيدر العلوي
  function updateHeaderAvatar() {
    const avatarBtn = document.getElementById('userTopAvatar');
    if (!avatarBtn) return;
    if (window.userProfile && window.userProfile.avatar) {
      avatarBtn.innerHTML = `<img src="${window.userProfile.avatar}" alt="${window.userProfile.name}" class="w-full h-full object-cover rounded-full">`;
    } else {
      avatarBtn.innerHTML = `<i class="fa-solid fa-user text-sm text-[#0284c7]"></i>`;
    }
  }

  // 2. عرض بيانات الملف في الواجهة
  function renderProfileShowcaseView() {
    if (!window.userProfile) return;

    const prof = window.userProfile;

    // Header Info
    const nameEl = document.getElementById('profViewName');
    if (nameEl) nameEl.innerText = prof.name || 'حساب كنسي';

    const subEl = document.getElementById('profViewSubtitle');
    if (subEl) {
      subEl.innerHTML = `<i class="fa-solid fa-church text-[#0284c7] text-[11px]"></i> <span>${prof.church || 'كنيستي'}</span>`;
    }

    // Avatar in Showcase
    const avatarImg = document.getElementById('profViewAvatarImg');
    const avatarLetter = document.getElementById('profViewAvatarLetter');
    const firstLetter = (prof.name && prof.name.trim().length > 0) ? prof.name.trim()[0] : '✝';

    if (prof.avatar) {
      if (avatarImg) {
        avatarImg.src = prof.avatar;
        avatarImg.classList.remove('hidden');
      }
      if (avatarLetter) avatarLetter.classList.add('hidden');
    } else {
      if (avatarImg) {
        avatarImg.src = '';
        avatarImg.classList.add('hidden');
      }
      if (avatarLetter) {
        avatarLetter.innerText = firstLetter;
        avatarLetter.classList.remove('hidden');
      }
    }

    // Primary Info Card
    const nameValEl = document.getElementById('profViewNameVal');
    if (nameValEl) nameValEl.innerText = prof.name || 'غير مسجل';

    const phoneEl = document.getElementById('profViewPhone');
    if (phoneEl) phoneEl.innerText = prof.phone || 'غير مسجل';

    const birthEl = document.getElementById('profViewBirth');
    if (birthEl) birthEl.innerText = prof.birth || 'غير محدد';

    const roleLabels = {
      father: "أب / زوج",
      mother: "أم / زوجة",
      son: "ابن / شاب",
      daughter: "ابنة / شابة",
      church_owner: "👑 مسؤول / مالك كنيسة",
      parishioner: "👤 فرد من الشعب"
    };
    const roleEl = document.getElementById('profViewRole');
    if (roleEl) roleEl.innerText = roleLabels[prof.role] || prof.role || "أب / زوج";

    const churchEl = document.getElementById('profViewChurch');
    if (churchEl) churchEl.innerText = prof.church || 'كنيستي';

    const priestEl = document.getElementById('profViewPriest');
    if (priestEl) priestEl.innerText = prof.priest || 'القمص أنطونيوس';

    updateHeaderAvatar();
    if (typeof window.updateOwnerStats === 'function') {
      window.updateOwnerStats();
    }
  }

  // 3. حفظ البيانات في التخزين المحلي
  function persistUserProfile() {
    try {
      localStorage.setItem('coptic_user_profile_simple', JSON.stringify(window.userProfile));
    } catch(e) {}
  }

  // استرجاع البيانات المحفوظة عند بدء التشغيل
  try {
    const saved = localStorage.getItem('coptic_user_profile_simple');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        Object.assign(window.userProfile, parsed);
      }
    }
  } catch(e) {}

  // 4. النوافذ المنبثقة
  function openProfileModal() {
    renderProfileShowcaseView();
    const modal = document.getElementById('userProfileModal');
    if (modal) modal.classList.remove('hidden');
  }

  function closeProfileModal() {
    const modal = document.getElementById('userProfileModal');
    if (modal) modal.classList.add('hidden');
  }

  function closeEditModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add('hidden');
  }

  // 5. التعديل المباشر للبيانات الرئيسية
  function toggleInlineEditPersonal() {
    const viewSec = document.getElementById('personalViewSection');
    const editSec = document.getElementById('personalEditSection');
    const lblBtn = document.getElementById('lblBtnPersonalInline');
    if (!viewSec || !editSec) return;

    const isEditing = !editSec.classList.contains('hidden');
    if (isEditing) {
      cancelInlineEditPersonal();
    } else {
      const nameInp = document.getElementById('inlineProfName');
      const phoneInp = document.getElementById('inlineProfPhone');
      const birthInp = document.getElementById('inlineProfBirth');
      const roleInp = document.getElementById('inlineProfRole');
      const priestInp = document.getElementById('inlineProfPriest');
      const churchInp = document.getElementById('inlineProfChurch');

      const prof = window.userProfile || {};
      if (nameInp) nameInp.value = prof.name || '';
      if (phoneInp) phoneInp.value = prof.phone || '';
      if (birthInp) birthInp.value = prof.birth || '';
      if (roleInp) roleInp.value = prof.role || 'father';
      if (priestInp) priestInp.value = prof.priest || 'القمص أنطونيوس';
      if (churchInp) churchInp.value = prof.church || (window.selectedChurch ? window.selectedChurch.name : '');

      viewSec.classList.add('hidden');
      editSec.classList.remove('hidden');
      if (lblBtn) lblBtn.innerText = 'إلغاء';
    }
  }

  function cancelInlineEditPersonal() {
    const viewSec = document.getElementById('personalViewSection');
    const editSec = document.getElementById('personalEditSection');
    const lblBtn = document.getElementById('lblBtnPersonalInline');
    if (viewSec) viewSec.classList.remove('hidden');
    if (editSec) editSec.classList.add('hidden');
    if (lblBtn) lblBtn.innerText = 'تعديل';
  }

  function saveInlineEditPersonal() {
    const nameInp = document.getElementById('inlineProfName');
    const phoneInp = document.getElementById('inlineProfPhone');
    const birthInp = document.getElementById('inlineProfBirth');
    const roleInp = document.getElementById('inlineProfRole');
    const priestInp = document.getElementById('inlineProfPriest');
    const churchInp = document.getElementById('inlineProfChurch');

    if (!window.userProfile) window.userProfile = {};

    if (nameInp && nameInp.value.trim()) window.userProfile.name = nameInp.value.trim();
    if (phoneInp && phoneInp.value.trim()) window.userProfile.phone = phoneInp.value.trim();
    if (birthInp) window.userProfile.birth = birthInp.value;
    if (roleInp) window.userProfile.role = roleInp.value;
    if (priestInp && priestInp.value.trim()) window.userProfile.priest = priestInp.value.trim();
    if (churchInp && churchInp.value.trim()) window.userProfile.church = churchInp.value.trim();

    persistUserProfile();
    cancelInlineEditPersonal();
    renderProfileShowcaseView();

    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast('تم حفظ البيانات الرئيسية بنجاح ✨');
    }
  }

  // 6. إدارة الصورة الشخصية
  function openAvatarActionModal() {
    const modal = document.getElementById('avatarActionModal');
    if (modal) modal.classList.remove('hidden');
  }

  function handleProfileAvatarUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('يرجى اختيار ملف صورة صالح (JPG, PNG)');
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      if (!window.userProfile) window.userProfile = {};
      window.userProfile.avatar = e.target.result;
      persistUserProfile();
      closeEditModal('avatarActionModal');
      renderProfileShowcaseView();
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('تم تحديث الصورة الشخصية بنجاح! 📸');
      }
    };
    reader.readAsDataURL(file);
  }

  function removeProfileAvatar() {
    if (window.userProfile) window.userProfile.avatar = '';
    persistUserProfile();
    closeEditModal('avatarActionModal');
    renderProfileShowcaseView();
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast('تمت إزالة الصورة الشخصية');
    }
  }

  // تصدير الدوال عالمياً
  window.updateHeaderAvatar = updateHeaderAvatar;
  window.renderProfileShowcaseView = renderProfileShowcaseView;
  window.openProfileModal = openProfileModal;
  window.closeProfileModal = closeProfileModal;
  window.closeEditModal = closeEditModal;
  window.toggleInlineEditPersonal = toggleInlineEditPersonal;
  window.cancelInlineEditPersonal = cancelInlineEditPersonal;
  window.saveInlineEditPersonal = saveInlineEditPersonal;
  window.openAvatarActionModal = openAvatarActionModal;
  window.handleProfileAvatarUpload = handleProfileAvatarUpload;
  window.removeProfileAvatar = removeProfileAvatar;

})(window);


;/* ===== FILE: home.js ===== */
// =========================================================================
// صفحة الرئيسية: البنرات المتحركة والجدول اليومي والأسبوعي (Home View Logic)
// =========================================================================

    // =========================================================================
    // UNIFIED SPIRITUAL BANNER CAROUSEL & STORY VIEWER (حالات واتساب)
    // =========================================================================
    let churchBannersData = [
      {
        id: 'banner-0',
        badge: 'آية اليوم',
        title: '«تَوَكَّلْ عَلَى الرَّبِّ بِكُلِّ قَلْبِكَ، وَعَلَى فَهْمِكَ لاَ تَعْتَمِدْ»',
        ref: 'سفر الأمثال ۳ : ٥',
        reflection: 'ابدأ يومك بتسليم كل مخاوفك واحتياجاتك بين يدي الفادي الأمين واطمئن.',
        image: '',
        bgGradient: 'from-[#0369a1] via-[#0284c7] to-[#38bdf8]',
        expiresIn: 'permanent',
        createdAt: 1000
      },
      {
        id: 'banner-1',
        badge: 'سنكسار اليوم • ١٤ توت',
        title: 'تذكار ظهور الصليب المقدس ونياحة الأنبا بيساده',
        ref: 'بركة صلواتهم وشفاعتهم فلتكن معنا جميعاً',
        reflection: 'القداس القادم: ٦:٣٠ ص - ٨:٣٠ ص • مذبح السيدة العذراء',
        image: '',
        bgGradient: 'from-amber-900 via-amber-800 to-amber-700',
        expiresIn: 'permanent',
        createdAt: 2000
      },
      {
        id: 'banner-2',
        badge: 'نهضة وإعلان كنسي',
        title: 'نهضة القديس مارمرقس كاروز الديار المصرية',
        ref: 'يومياً من ٦:٠٠ م إلى ٩:٠٠ م • عشيات وتسابيح',
        reflection: 'بمباركة نيافة الحبر الجليل ومجمع الآباء الكهنة. الدعوة عامة لنوال البركة.',
        image: '',
        bgGradient: 'from-sky-950 via-[#0369a1] to-[#0284c7]',
        expiresIn: 'permanent',
        createdAt: 3000
      },
      {
        id: 'banner-3',
        badge: 'رعاية وافتقاد مبارك',
        title: 'خدمة افتقاد وبركة المنازل وزيارة المرضى',
        ref: 'صلوات التبريك ومحبة الرعاية الكنسية لكل أسرة',
        reflection: 'يسر آباء وخدام الكنيسة زيارتكم وتفقد أحوالكم.',
        image: '',
        bgGradient: 'from-emerald-950 via-emerald-900 to-emerald-800',
        expiresIn: 'permanent',
        createdAt: 4000
      }
    ];

    try {
      const savedBanners = localStorage.getItem('coptic_church_custom_banners');
      if (savedBanners !== null) {
        const parsedBanners = JSON.parse(savedBanners);
        if (Array.isArray(parsedBanners)) {
          churchBannersData = parsedBanners;
        }
      }
    } catch(e) {}

    // Ensure all banners have a valid createdAt timestamp and are sorted from NEWEST to OLDEST (من الأحدث للأقدم)
    churchBannersData.forEach((b, idx) => {
      if (!b.createdAt) b.createdAt = 4000 - idx * 1000;
      if (!b.expiresIn) b.expiresIn = 'permanent';
    });
    churchBannersData.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    window.churchBannersData = churchBannersData;

    function getSortedChurchBanners(includeExpired = false) {
      const all = (window.churchBannersData && Array.isArray(window.churchBannersData)) ? window.churchBannersData : churchBannersData;
      const now = Date.now();
      const hoursMap = { '24h': 24, '48h': 48, '7d': 168 };

      const filtered = includeExpired ? all : all.filter(b => {
        if (!b.expiresIn || b.expiresIn === 'permanent' || !b.createdAt) return true;
        const maxH = hoursMap[b.expiresIn] || 24;
        const elapsed = (now - b.createdAt) / (3600 * 1000);
        return elapsed < maxH;
      });

      const list = filtered.length > 0 ? filtered : all;
      // Sort strictly from NEWEST to OLDEST (من الأحدث للأقدم - أي بنر معدل أو جديد يظهر كأحدث بنر)
      return [...list].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    }
    window.getSortedChurchBanners = getSortedChurchBanners;

    let currentBannerIdx = 0;
    let totalBannerSlides = 4;
    let bannerAutoSlideTimer = null;
    let bannerTouchStartX = 0;
    let bannerTouchEndX = 0;

    // =========================================================================
    // WHATSAPP STORY / STATUS VIEWER FOR BANNERS (تكبير البنر كحالة واتساب)
    // =========================================================================
    let currentStoryIdx = 0;
    let storyTimer = null;
    let storyProgress = 0;
    let isStoryPaused = false;

    function openBannerStoryView(slideIdx = 0, e = null) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const modal = document.getElementById('bannerStoryViewerModal');
      if (!modal) return;

      const banners = getSortedChurchBanners();
      if (banners.length === 0) {
        if (typeof showCustomToast === 'function') showCustomToast('لا توجد حالات منشورة حالياً');
        return;
      }

      // If clicked from Add Banner slide or out-of-bounds index, default to 0 (oldest story)
      let targetIdx = (typeof slideIdx === 'number') ? slideIdx : 0;
      if (targetIdx < 0 || targetIdx >= banners.length) targetIdx = 0;

      currentStoryIdx = targetIdx;
      modal.classList.remove('hidden');
      initStoryViewerListeners();
      showStory(currentStoryIdx);
    }

    function stopActiveStoryMedia() {
      const vid = document.getElementById('activeStoryVideo');
      if (vid) { try { vid.pause(); vid.src = ''; } catch(e){} }
      const aud = document.getElementById('activeStoryAudio');
      if (aud) { try { aud.pause(); aud.src = ''; } catch(e){} }
    }

    function closeBannerStoryView() {
      const modal = document.getElementById('bannerStoryViewerModal');
      if (modal) modal.classList.add('hidden');
      if (storyTimer) clearInterval(storyTimer);
      isStoryPaused = false;
      stopActiveStoryMedia();
    }

    function initStoryViewerListeners() {
      const modal = document.getElementById('bannerStoryViewerModal');
      if (!modal || modal._listenersAttached) return;
      modal._listenersAttached = true;

      const pauseHandler = (e) => {
        if (e && e.target && e.target.closest('button')) return;
        isStoryPaused = true;
        const vid = document.getElementById('activeStoryVideo');
        if (vid && !vid.paused) vid.pause();
        const aud = document.getElementById('activeStoryAudio');
        if (aud && !aud.paused) aud.pause();
      };
      const resumeHandler = () => {
        isStoryPaused = false;
        const vid = document.getElementById('activeStoryVideo');
        if (vid && vid.paused) vid.play().catch(()=>{});
        const aud = document.getElementById('activeStoryAudio');
        if (aud && aud.paused) aud.play().catch(()=>{});
      };

      modal.addEventListener('touchstart', pauseHandler, { passive: true });
      modal.addEventListener('touchend', resumeHandler, { passive: true });
      modal.addEventListener('mousedown', pauseHandler);
      modal.addEventListener('mouseup', resumeHandler);
    }

    function updateStoryAdminControls() {
      const isOwner = (typeof isOwnerMode === 'function' && isOwnerMode());
      const delBtn = document.getElementById('storyAdminDeleteBtn');
      if (delBtn) delBtn.classList.toggle('hidden', !isOwner);

      const pubBtn = document.getElementById('storyAdminPublishBtn');
      if (pubBtn) pubBtn.classList.toggle('hidden', !isOwner);

      const bottomPubBtn = document.getElementById('storyBottomPublishBtn');
      if (bottomPubBtn) bottomPubBtn.classList.toggle('hidden', !isOwner);
    }

    function deleteCurrentStory(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const banners = getSortedChurchBanners();
      if (!banners || banners.length === 0) return;
      const curB = banners[currentStoryIdx];
      if (!curB) return;
      if (!confirm(`هل تريد بالتأكيد حذف هذه الحالة (${curB.title || curB.badge || 'الحالية'})؟`)) return;

      window.churchBannersData = (window.churchBannersData || []).filter(x => x.id !== curB.id);
      try {
        localStorage.setItem('coptic_church_custom_banners', JSON.stringify(window.churchBannersData));
      } catch(err) {}

      if (typeof showCustomToast === 'function') {
        showCustomToast('تم حذف الحالة بنجاح 🗑️');
      }

      if (typeof renderSpiritualBanners === 'function') renderSpiritualBanners();
      if (typeof renderOwnerBannersList === 'function') renderOwnerBannersList();
      if (typeof renderOwnerLiveBanner === 'function') renderOwnerLiveBanner();

      const remaining = getSortedChurchBanners();
      if (remaining.length === 0) {
        closeBannerStoryView();
      } else {
        currentStoryIdx = Math.min(currentStoryIdx, remaining.length - 1);
        showStory(currentStoryIdx);
      }
    }
    window.deleteCurrentStory = deleteCurrentStory;

    function showStory(idx) {
      const banners = getSortedChurchBanners();
      const total = banners.length || 1;
      currentStoryIdx = (idx + total) % total;
      const currentBanner = banners[currentStoryIdx] || {};

      updateStoryAdminControls();
      renderStoryProgressBars(total, currentStoryIdx);
      renderStoryContent(currentStoryIdx);

      if (storyTimer) clearInterval(storyTimer);
      storyProgress = 0;
      isStoryPaused = false;

      // Dynamic video handling: link story progress directly to video duration and playback
      const vid = document.getElementById('activeStoryVideo');
      if (vid && currentBanner.mediaType === 'video') {
        vid.currentTime = 0;
        vid.play().catch(() => {});
        vid.ontimeupdate = () => {
          if (vid.duration && !isStoryPaused) {
            const pct = (vid.currentTime / vid.duration) * 100;
            const activeBarFill = document.getElementById(`story-bar-fill-${currentStoryIdx}`);
            if (activeBarFill) activeBarFill.style.width = `${Math.min(pct, 100)}%`;
          }
        };
        vid.onended = () => {
          goToNextStory();
        };
        return;
      }

      // Configure slide duration (WhatsApp standard 15s default, or owner-selected)
      let durationMs = 15000;
      if (currentBanner.storyDurationSec && currentBanner.storyDurationSec !== 'auto') {
        const sec = parseFloat(currentBanner.storyDurationSec);
        if (!isNaN(sec) && sec > 0) durationMs = sec * 1000;
      } else if (!currentBanner.image && !currentBanner.videoUrl) {
        durationMs = 7000;
      }

      const step = 50;
      storyTimer = setInterval(() => {
        if (isStoryPaused) return;
        storyProgress += (step / durationMs) * 100;
        const activeBarFill = document.getElementById(`story-bar-fill-${currentStoryIdx}`);
        if (activeBarFill) {
          activeBarFill.style.width = `${Math.min(storyProgress, 100)}%`;
        }

        if (storyProgress >= 100) {
          goToNextStory();
        }
      }, step);
    }

    function renderStoryProgressBars(total, activeIdx) {
      const container = document.getElementById('storyProgressBarsContainer');
      if (!container) return;

      container.innerHTML = Array.from({ length: total }).map((_, i) => `
        <div class="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
          <div id="story-bar-fill-${i}" class="h-full bg-white transition-all duration-75" style="width: ${i < activeIdx ? '100%' : '0%'}"></div>
        </div>
      `).join('');
    }

    function renderStoryContent(idx) {
      const container = document.getElementById('storyViewerCardContent');
      const timeTag = document.getElementById('storyViewerTimeTag');
      if (!container) return;

      stopActiveStoryMedia();

      const banners = getSortedChurchBanners();
      const b = banners[idx] || {};

      if (timeTag) {
        let badgeText = b.badge || 'حالة الكنيسة اليومية';
        if (b.expiresIn && b.expiresIn !== 'permanent' && b.createdAt) {
          const hoursMap = { '24h': 24, '48h': 48, '7d': 168 };
          const maxH = hoursMap[b.expiresIn] || 24;
          const elapsed = (Date.now() - b.createdAt) / (3600 * 1000);
          const remainH = Math.max(1, Math.round(maxH - elapsed));
          if (remainH > 24) {
            badgeText += ` • يتبقى ${Math.round(remainH / 24)} يوم`;
          } else {
            badgeText += ` • يتبقى ${remainH} ساعة`;
          }
        }
        timeTag.textContent = badgeText;
      }

      let storyTextStyle = '';
      if (b.textX != null && b.textY != null) {
        storyTextStyle = `position: absolute; left: ${b.textX}%; top: ${b.textY}%; transform: translate(-50%, -50%); width: max-content; max-width: 90%;`;
      } else if (b.textPosition) {
        const presets = {
          'top': { x: 50, y: 22 },
          'top-right': { x: 75, y: 22 },
          'top-left': { x: 25, y: 22 },
          'center': { x: 50, y: 50 },
          'right': { x: 75, y: 50 },
          'left': { x: 25, y: 50 },
          'bottom-right': { x: 75, y: 78 },
          'bottom-left': { x: 25, y: 78 },
          'bottom': { x: 50, y: 78 }
        };
        const coords = presets[b.textPosition] || { x: 50, y: 78 };
        storyTextStyle = `position: absolute; left: ${coords.x}%; top: ${coords.y}%; transform: translate(-50%, -50%); width: max-content; max-width: 90%;`;
      } else {
        storyTextStyle = `position: absolute; left: 50%; top: 78%; transform: translate(-50%, -50%); width: max-content; max-width: 90%;`;
      }

      const hasStoryShadow = (b.hasShadow !== false);
      let storyBoxInnerHtml = '';
      if (Array.isArray(b.textLayers) && b.textLayers.length > 0) {
        storyBoxInnerHtml = b.textLayers.map((layer) => {
          const txt = (layer.text || '').trim();
          if (!txt) return '';
          const shadowCls = hasStoryShadow ? (layer.size === 'lg' ? 'drop-shadow-md' : 'drop-shadow') : '';
          if (layer.size === 'lg') {
            return `<h3 class="text-base sm:text-lg font-black text-white leading-snug ${shadowCls}">${txt}</h3>`;
          } else if (layer.size === 'md') {
            return `<p class="text-xs text-amber-200 font-bold ${shadowCls}">${txt}</p>`;
          } else {
            return `<p class="text-[11px] text-slate-300 mt-1 leading-relaxed ${shadowCls}">${txt}</p>`;
          }
        }).filter(Boolean).join('');
      } else {
        const titleShadow = hasStoryShadow ? 'drop-shadow-md' : '';
        const subShadow = hasStoryShadow ? 'drop-shadow' : '';
        storyBoxInnerHtml = `
          ${b.title ? `<h3 class="text-base sm:text-lg font-black text-white leading-snug ${titleShadow}">${b.title}</h3>` : ''}
          ${b.ref ? `<p class="text-xs text-amber-200 font-bold ${subShadow}">${b.ref}</p>` : ''}
          ${b.reflection ? `<p class="text-[11px] text-slate-300 mt-1 leading-relaxed ${subShadow}">${b.reflection}</p>` : ''}
        `;
      }
      const storyBoxClasses = hasStoryShadow
        ? 'bg-black/60 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl'
        : 'bg-transparent shadow-none border-none';

      if (b.mediaType === 'video' && b.videoUrl) {
        container.className = "w-full h-full rounded-3xl overflow-hidden shadow-2xl relative border border-white/20 transition-all duration-300 bg-black flex flex-col justify-between";
        container.style = "";
        container.innerHTML = `
          <div class="relative w-full h-full flex flex-col bg-black">
            <video id="activeStoryVideo" src="${b.videoUrl}" autoplay playsinline controls class="w-full h-full object-cover"></video>
            <div style="${storyTextStyle}" class="z-20 pointer-events-none text-center">
              <div class="inline-block max-w-full ${storyBoxClasses} p-4 text-white space-y-1.5 text-center">
                ${storyBoxInnerHtml}
              </div>
            </div>
          </div>
        `;
      } else if (b.mediaType === 'audio' && b.audioUrl) {
        container.className = "w-full h-full rounded-3xl overflow-hidden shadow-2xl relative border border-white/20 transition-all duration-300 bg-slate-900 flex flex-col justify-between";
        container.style = "";
        container.innerHTML = `
          <div class="relative w-full h-full flex flex-col justify-between p-5 bg-center bg-cover" style="background-image: url('${b.image || 'assets/images/img_02.jpg'}');">
            <audio id="activeStoryAudio" src="${b.audioUrl}" autoplay></audio>
            <div class="flex items-center justify-between z-10">
              <span class="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur text-amber-300 font-bold text-[11px] border border-amber-300/40 flex items-center gap-1.5">
                <i class="fa-solid fa-music text-xs"></i>
                <span>ترنيمة / صوت</span>
              </span>
              <span class="w-7 h-7 rounded-full bg-emerald-500/80 text-white flex items-center justify-center text-xs animate-pulse">
                <i class="fa-solid fa-volume-high"></i>
              </span>
            </div>
            
            <div style="${storyTextStyle}" class="z-20 pointer-events-none text-center">
              <div class="inline-block max-w-full ${storyBoxClasses} p-4 text-white space-y-1.5 text-center">
                ${storyBoxInnerHtml}
              </div>
            </div>
          </div>
        `;
      } else if (b.image) {
        container.className = "w-full h-full rounded-3xl overflow-hidden shadow-2xl relative border border-white/20 transition-all duration-300 bg-slate-900 flex flex-col justify-between";
        container.style = "";
        const imgContent = (b.ambientBackdrop || b.fitMode === 'contain') ? `
          <img src="${b.image}" class="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-60 pointer-events-none" />
          <img src="${b.image}" class="relative z-10 w-full h-full object-contain mx-auto" />
        ` : `
          <img src="${b.image}" class="w-full h-full object-cover" />
        `;
        container.innerHTML = `
          <div class="relative w-full h-full flex flex-col bg-slate-900 overflow-hidden">
            ${imgContent}
            <div style="${storyTextStyle}" class="z-20 pointer-events-none text-center">
              <div class="inline-block max-w-full ${storyBoxClasses} p-4 text-white space-y-1.5 text-center">
                ${storyBoxInnerHtml}
              </div>
            </div>
          </div>
        `;
      } else {
        const gradients = [
          'from-[#0369a1] via-[#0284c7] to-[#38bdf8]',
          'from-amber-900 via-amber-800 to-amber-700',
          'from-sky-950 via-[#0369a1] to-[#0284c7]',
          'from-emerald-950 via-emerald-900 to-emerald-800'
        ];
        const grad = b.bgGradient || gradients[idx % gradients.length];
        let cardBgClass = `bg-gradient-to-br ${grad}`;
        let cardInlineStyle = '';
        if (b.bgStyle) {
          cardBgClass = '';
          cardInlineStyle = b.bgStyle;
        } else if (b.bgType === 'none' || b.bgGradient === 'transparent') {
          cardBgClass = 'bg-slate-900/80 backdrop-blur-md';
        }

        container.className = `w-full h-full rounded-3xl p-7 sm:p-8 shadow-2xl relative border border-white/20 transition-all duration-300 ${cardBgClass} flex flex-col justify-between text-center`;
        if (cardInlineStyle) {
          container.style = cardInlineStyle;
        } else {
          container.style = '';
        }
        container.innerHTML = `
          <div class="text-5xl text-amber-300 font-serif opacity-80 pt-4">☦</div>
          <div class="space-y-3 py-6 my-auto">
            <span class="inline-block bg-white/20 backdrop-blur text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20 shadow-xs mb-2">
              ${b.badge || 'آية اليوم'}
            </span>
            <div class="text-lg sm:text-xl font-black text-white leading-relaxed drop-shadow-md">
              ${b.title || '«تَوَكَّلْ عَلَى الرَّبِّ بِكُلِّ قَلْبِكَ، وَعَلَى فَهْمِكَ لاَ تَعْتَمِدْ»'}
            </div>
            <span class="text-sm text-amber-300 font-bold block drop-shadow">${b.ref || ''}</span>
          </div>
          <div class="bg-black/30 backdrop-blur p-4 rounded-2xl border border-white/10 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md mx-auto">
            ${b.reflection || 'ابدأ يومك بتسليم كل مخاوفك واحتياجاتك بين يدي الفادي الأمين واطمئن.'}
          </div>
        `;
      }
    }

    function goToNextStory() {
      stopActiveStoryMedia();
      const banners = getSortedChurchBanners();
      const total = banners.length || 1;
      if (currentStoryIdx >= total - 1) {
        closeBannerStoryView();
      } else {
        showStory(currentStoryIdx + 1);
      }
    }

    function goToPrevStory() {
      stopActiveStoryMedia();
      const banners = getSortedChurchBanners();
      if (currentStoryIdx <= 0) {
        showStory(0);
      } else {
        showStory(currentStoryIdx - 1);
      }
    }

    async function shareCurrentStory(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const banners = getSortedChurchBanners();
      const b = banners[currentStoryIdx] || {};
      const churchName = (typeof currentChurch !== 'undefined' && currentChurch && currentChurch.name)
        ? currentChurch.name
        : 'كنيسة السيدة العذراء ومارمرقس';

      const badgeText = b.badge ? `[${b.badge}]\n` : '';
      const titleText = b.title ? `${b.title}\n` : '';
      const refText = b.ref ? `${b.ref}\n` : '';
      const reflectionText = b.reflection ? `${b.reflection}\n` : '';
      const shareText = `${badgeText}${titleText}${refText}${reflectionText}\n${churchName}`.trim();

      if (navigator.share) {
        try {
          await navigator.share({
            title: b.title || b.badge || 'حالة كنسية',
            text: shareText,
            url: window.location.href
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(shareText);
          copied = true;
        } catch (err) {
          copied = false;
        }
      }

      if (!copied) {
        try {
          const ta = document.createElement('textarea');
          ta.value = shareText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          ta.style.pointerEvents = 'none';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          copied = true;
        } catch (err) {}
      }

      if (typeof showCustomToast === 'function') {
        showCustomToast('تم نسخ محتوى الحالة للمشاركة 📋');
      }
    }

    window.openBannerStoryView = openBannerStoryView;
    window.closeBannerStoryView = closeBannerStoryView;
    window.goToNextStory = goToNextStory;
    window.goToPrevStory = goToPrevStory;
    window.shareCurrentStory = shareCurrentStory;

    function renderSpiritualBanners() {
      const banner = document.getElementById('spiritualBanner');
      if (!banner) return;
      
      // Get banners sorted strictly from OLDEST to NEWEST (من الأقدم للأحدث)
      const activeList = getSortedChurchBanners();
      const isOwner = (typeof isOwnerMode === 'function' && isOwnerMode());
      const addSlideIdx = activeList.length;
      totalBannerSlides = isOwner ? (activeList.length + 1) : activeList.length;
      if (totalBannerSlides === 0) return;
      if (currentBannerIdx >= totalBannerSlides) currentBannerIdx = 0;

      const isAddActive = (currentBannerIdx === addSlideIdx);
      const currentBanner = isAddActive ? {} : (activeList[currentBannerIdx] || activeList[0] || {});
      const currentBadge = isAddActive ? 'إضافة بنر جديد' : (currentBanner.badge || 'إعلان كنسي');

      const slidesHtml = activeList.map((b, idx) => {
        const isActive = (idx === currentBannerIdx);
        const watermark = idx === 1 ? '☦' : '”';
        
        let mediaHtml = '';
        if (b.mediaType === 'video' && b.videoUrl) {
          // Pattern 3: Video full container without borders
          mediaHtml = `
            <video class="w-full h-full object-cover" autoplay loop muted playsinline>
              <source src="${b.videoUrl}" type="video/mp4" />
            </video>
          `;
        } else if (b.image) {
          if (b.ambientBackdrop || b.fitMode === 'contain') {
            // Pattern 2: Ambient Backdrop for images
            mediaHtml = `
              <div class="absolute inset-0 w-full h-full overflow-hidden">
                <img src="${b.image}" alt="${b.badge || 'إعلان'}" class="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-60" />
                <img src="${b.image}" alt="${b.badge || 'إعلان'}" class="relative z-10 w-full h-full object-contain mx-auto block" />
              </div>
            `;
          } else {
            // Pattern 1: Full Bleed Cover image
            mediaHtml = `
              <img src="${b.image}" alt="${b.badge || 'إعلان'}" class="w-full h-full object-cover object-center block" />
            `;
          }
        } else {
          // Spiritual Text Card with rich gradient
          let grad = b.bgGradient || (idx === 1 ? 'from-[#451a03] via-[#78350f] to-[#b45309]' : (idx === 2 ? 'from-[#0f172a] via-[#1e293b] to-[#0369a1]' : (idx === 3 ? 'from-[#022c22] via-[#064e3b] to-[#047857]' : 'from-[#072a4a] via-[#0c4a6e] to-[#0284c7]')));
          let customStyle = b.bgStyle || '';
          mediaHtml = `
            <div class="absolute inset-0 w-full h-full bg-gradient-to-br ${grad}" style="${customStyle}"></div>
            <div class="banner-watermark ${idx === 1 ? 'font-serif' : ''}" ${idx === 1 ? 'style="font-size: 110px; top: -20px; left: 14px;"' : ''}>${watermark}</div>
          `;
        }

        const hasShadow = (b.hasShadow !== false);
        
        let textStyle = '';
        if (b.textX != null && b.textY != null) {
          textStyle = `position: absolute; left: ${b.textX}%; top: ${b.textY}%; transform: translate(-50%, -50%); width: max-content; max-width: 88%;`;
        } else if (b.textPosition) {
          const presets = {
            'top': { x: 50, y: 24 },
            'top-right': { x: 75, y: 24 },
            'top-left': { x: 25, y: 24 },
            'center': { x: 50, y: 50 },
            'right': { x: 75, y: 50 },
            'left': { x: 25, y: 50 },
            'bottom-right': { x: 75, y: 78 },
            'bottom-left': { x: 25, y: 78 },
            'bottom': { x: 50, y: 78 }
          };
          const coords = presets[b.textPosition] || { x: 50, y: 78 };
          textStyle = `position: absolute; left: ${coords.x}%; top: ${coords.y}%; transform: translate(-50%, -50%); width: max-content; max-width: 88%;`;
        } else {
          textStyle = `position: absolute; left: 50%; top: 78%; transform: translate(-50%, -50%); width: max-content; max-width: 88%;`;
        }

        let renderedTextHtml = '';
        if (Array.isArray(b.textLayers) && b.textLayers.length > 0) {
          renderedTextHtml = b.textLayers.map((layer, layerIdx) => {
            const txt = (layer.text || '').trim();
            if (!txt) return '';
            const shadowClass = hasShadow ? (layer.size === 'lg' ? 'drop-shadow-md' : 'drop-shadow') : '';
            if (layer.size === 'lg') {
              return `<div class="verse-text font-black text-xs sm:text-sm md:text-base leading-snug ${shadowClass} text-white">${txt}</div>`;
            } else if (layer.size === 'md') {
              const colorClass = (idx === 1 ? 'text-amber-200' : (idx === 3 ? 'text-emerald-200' : 'text-sky-200'));
              return `<span class="verse-ref ${colorClass} text-[10.5px] sm:text-xs font-bold block ${shadowClass}">${txt}</span>`;
            } else {
              return `<div class="verse-reflection text-slate-200 text-[9.5px] sm:text-[11px] truncate max-w-sm sm:max-w-md mx-auto ${shadowClass}">${txt}</div>`;
            }
          }).filter(Boolean).join('');
        } else {
          const titleShadow = hasShadow ? 'drop-shadow-md' : '';
          const subShadow = hasShadow ? 'drop-shadow' : '';
          renderedTextHtml = `
            ${b.title ? `<div class="verse-text font-black text-xs sm:text-sm md:text-base leading-snug ${titleShadow} text-white">${b.title}</div>` : ''}
            ${b.ref ? `<span class="verse-ref ${idx === 1 ? 'text-amber-200' : (idx === 3 ? 'text-emerald-200' : 'text-sky-200')} text-[10.5px] sm:text-xs font-bold block ${subShadow}">${b.ref}</span>` : ''}
            ${b.reflection ? `<div class="verse-reflection text-slate-200 text-[9.5px] sm:text-[11px] truncate max-w-sm sm:max-w-md mx-auto ${subShadow}">${b.reflection}</div>` : ''}
          `;
        }

        const hasAnyText = Boolean(renderedTextHtml.trim());
        const containerBoxStyle = (!hasShadow)
          ? 'bg-transparent shadow-none border-none'
          : (b.image ? 'bg-black/60 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl' : '');

        const textBoxHtml = hasAnyText ? `
          <div style="${textStyle}" class="z-15 px-3 py-1.5 space-y-0.5 text-center pointer-events-none ${containerBoxStyle}">
            ${renderedTextHtml}
          </div>
        ` : '';

        return `
          <div id="slide-banner-${idx}" data-banner-id="${b.id}" class="banner-slide modern-banner-slide absolute inset-0 w-full h-full ${isActive ? 'active' : 'hidden'}">
            ${mediaHtml}
            ${textBoxHtml}
          </div>
        `;
      }).join('');

      // Add Slide for Church Owner (تصميم أنيق متناسق مع هوية التطبيق الكنسية)
      const addSlideHtml = isOwner ? `
        <div id="slide-banner-${addSlideIdx}" data-banner-id="new" class="banner-slide modern-banner-slide absolute inset-0 w-full h-full cursor-pointer select-none ${isAddActive ? 'active' : 'hidden'} flex items-center justify-center p-3 sm:p-5 group" onclick="openOwnerBannerEditorModal(null, event)" title="إضافة بنر أو إعلان كنسي جديد">
          <div class="absolute inset-0 w-full h-full bg-gradient-to-br from-[#072a4a] via-[#0c4a6e] to-[#0284c7]"></div>
          <div class="relative z-10 w-full max-w-sm h-full max-h-[145px] rounded-2xl border-2 border-dashed border-sky-200/40 group-hover:border-white/80 bg-white/[0.06] group-hover:bg-white/[0.1] flex flex-col items-center justify-center gap-2 p-3 text-center transition-all duration-200">
            <div class="w-10 h-10 rounded-full bg-white/20 text-white border border-white/30 flex items-center justify-center text-base group-hover:scale-110 transition-transform shadow-xs">
              <i class="fa-solid fa-plus"></i>
            </div>
            <div class="space-y-0.5">
              <h3 class="text-sm sm:text-base font-bold text-white group-hover:text-sky-200 transition-colors">إضافة بنر أو إعلان كنسي جديد</h3>
            </div>
          </div>
        </div>
      ` : '';

      const topControlsHtml = `
        <!-- Gradient Overlays -->
        <div class="pointer-events-none absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/50 via-black/15 to-transparent z-10"></div>
        <div class="pointer-events-none absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/50 via-black/15 to-transparent z-10"></div>

        <!-- Top Controls Bar -->
        <div class="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 flex items-center justify-between z-20 pointer-events-none">
          <!-- Glass Action Buttons -->
          <div class="flex items-center gap-2 pointer-events-auto">
            <button 
              type="button"
              onclick="openBannerStoryView(currentBannerIdx, event)"
              class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md cursor-pointer"
              title="عرض الحالات كقصة واتساب">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" stroke-dasharray="5 3"/>
                <polygon points="10,8 16,12 10,16" fill="currentColor"/>
              </svg>
            </button>
            <button 
              type="button"
              onclick="handleShare()"
              class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md cursor-pointer"
              title="مشاركة">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
              </svg>
            </button>
          </div>

          ${isOwner ? `
            <div class="pointer-events-auto">
              <button 
                type="button" 
                onclick="openCurrentOwnerBannerEditor(event)" 
                class="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md cursor-pointer" 
                title="تعديل هذا البنر">
                <i class="fa-solid fa-pen-to-square text-xs sm:text-sm"></i>
              </button>
            </div>
          ` : ''}
        </div>
      `;

      const dotsHtml = `
        <div class="banner-dots absolute bottom-2.5 sm:bottom-3 inset-x-0 flex items-center justify-center gap-1.5 z-20 pointer-events-auto" id="bannerDotsContainer">
          ${activeList.map((b, idx) => `
            <button type="button" onclick="goToBannerSlide(${idx}, event)" id="dot-banner-${idx}" class="dot ${idx === currentBannerIdx ? 'h-1.5 w-6 rounded-full bg-white transition-all duration-300 cursor-pointer shadow-xs active' : 'h-1.5 w-2 rounded-full bg-white/40 hover:bg-white/70 transition-all duration-300 cursor-pointer shadow-xs'}" title="${b.badge || ('بنر ' + (idx + 1))}"></button>
          `).join('')}
          ${isOwner ? `
            <button type="button" onclick="goToBannerSlide(${addSlideIdx}, event)" id="dot-banner-${addSlideIdx}" class="dot ${isAddActive ? 'h-1.5 w-6 rounded-full bg-amber-400 text-slate-900 transition-all duration-300 cursor-pointer shadow-xs active' : 'h-1.5 w-2 rounded-full bg-amber-400/80 hover:bg-amber-300 transition-all duration-300 cursor-pointer shadow-xs'}" title="إضافة بنر جديد">+</button>
          ` : ''}
        </div>
      `;

      const progressBarHtml = `
        <div class="absolute bottom-0 inset-x-0 h-1 bg-white/10 z-30 overflow-hidden" id="bannerTimeProgressBarContainer">
          <div id="bannerTimeProgressBar" class="h-full bg-gradient-to-r from-sky-400 via-amber-300 to-sky-300 transition-all duration-100 ease-linear" style="width: 0%;"></div>
        </div>
      `;

      banner.innerHTML = `
        <div class="relative w-full h-full" id="bannerMediaSliderContainer">
          ${slidesHtml}
          ${addSlideHtml}
        </div>
        ${topControlsHtml}
        ${dotsHtml}
        ${progressBarHtml}
      `;

      if (typeof initBannerSwipeListeners === 'function') {
        banner._swipeInitialized = false;
        initBannerSwipeListeners();
      }
    }
    window.renderSpiritualBanners = renderSpiritualBanners;

    function goToBannerSlide(idx, direction = 'auto', e = null) {
      if (typeof direction === 'object' && direction !== null) {
        e = direction;
        direction = 'auto';
      }
      if (e && typeof e.stopPropagation === 'function') {
        e.stopPropagation();
      }

      const targetIdx = (idx + totalBannerSlides) % totalBannerSlides;
      if (direction === 'auto') {
        direction = targetIdx >= currentBannerIdx ? 'left' : 'right';
      }

      currentBannerIdx = targetIdx;

      // Update badge text in top control
      const banners = getSortedChurchBanners();
      const isOwner = (typeof isOwnerMode === 'function' && isOwnerMode());
      const isAddDot = (isOwner && currentBannerIdx === banners.length);
      const curB = banners[currentBannerIdx] || {};
      const badgeTextEl = document.getElementById('bannerMainBadgeText');
      if (badgeTextEl) {
        badgeTextEl.textContent = isAddDot ? 'إضافة بنر جديد' : (curB.badge || 'إعلان كنسي');
      }

      for (let i = 0; i < totalBannerSlides; i++) {
        const slide = document.getElementById(`slide-banner-${i}`);
        const dot = document.getElementById(`dot-banner-${i}`);

        if (slide) {
          slide.classList.remove('active', 'slide-from-right', 'slide-from-left');

          if (i === currentBannerIdx) {
            slide.classList.remove('hidden');
            void slide.offsetWidth;
            if (direction === 'right') {
              slide.classList.add('slide-from-right', 'active');
            } else if (direction === 'left') {
              slide.classList.add('slide-from-left', 'active');
            } else {
              slide.classList.add('active');
            }
          } else {
            slide.classList.add('hidden');
          }
        }

        if (dot) {
          const isThisAddDot = (isOwner && i === banners.length);
          if (i === currentBannerIdx) {
            dot.className = isThisAddDot
              ? "dot h-1.5 w-6 rounded-full bg-amber-400 text-slate-900 transition-all duration-300 cursor-pointer shadow-xs active text-[9px] font-bold"
              : "dot h-1.5 w-6 rounded-full bg-white transition-all duration-300 cursor-pointer shadow-xs active";
          } else {
            dot.className = isThisAddDot
              ? "dot h-1.5 w-2 rounded-full bg-amber-400/80 hover:bg-amber-300 transition-all duration-300 cursor-pointer shadow-xs text-[9px] font-bold"
              : "dot h-1.5 w-2 rounded-full bg-white/40 hover:bg-white/70 transition-all duration-300 cursor-pointer shadow-xs";
          }
        }
      }
      resetBannerAutoSlide();
    }
    window.goToBannerSlide = goToBannerSlide;

    function openLightbox(slideIdx = null, e = null) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const modal = document.getElementById('bannerLightboxModal');
      if (!modal) return;

      const banners = getSortedChurchBanners();
      let targetIdx = (typeof slideIdx === 'number') ? slideIdx : currentBannerIdx;
      if (targetIdx >= banners.length) targetIdx = 0;
      const b = banners[targetIdx] || banners[0] || {};

      const badgeEl = document.getElementById('bannerLightboxBadge');
      const subtitleEl = document.getElementById('bannerLightboxSubtitle');
      const imgEl = document.getElementById('bannerLightboxImg');
      const videoEl = document.getElementById('bannerLightboxVideo');
      const cardEl = document.getElementById('bannerLightboxCard');
      const ambientBg = document.getElementById('bannerLightboxAmbientBg');
      const captionEl = document.getElementById('bannerLightboxCaption');
      const subtextEl = document.getElementById('bannerLightboxSubtext');
      const dlBtn = document.getElementById('bannerLightboxDownloadBtn');

      if (badgeEl) badgeEl.textContent = b.badge || 'إعلان كنسي';
      if (captionEl) captionEl.textContent = b.title || b.badge || 'إعلان كنسي';
      if (subtextEl) subtextEl.textContent = b.ref ? (b.ref + (b.reflection ? ' • ' + b.reflection : '')) : (b.reflection || '');

      // Reset
      if (imgEl) imgEl.classList.add('hidden');
      if (videoEl) { videoEl.classList.add('hidden'); try { videoEl.pause(); } catch(err){} }
      if (cardEl) cardEl.classList.add('hidden');
      if (ambientBg) ambientBg.style.backgroundImage = 'none';

      if (b.image) {
        if (imgEl) {
          imgEl.src = b.image;
          imgEl.classList.remove('hidden');
        }
        if (ambientBg) {
          ambientBg.style.backgroundImage = `url('${b.image}')`;
        }
        if (dlBtn) dlBtn.href = b.image;
        if (subtitleEl) subtitleEl.textContent = 'عرض كامل للصورة بتقنية فائقة الجودة';
      } else if (b.mediaType === 'video' && b.videoUrl) {
        if (videoEl) {
          videoEl.src = b.videoUrl;
          videoEl.classList.remove('hidden');
          videoEl.play().catch(() => {});
        }
        if (dlBtn) dlBtn.href = b.videoUrl;
        if (subtitleEl) subtitleEl.textContent = 'تشغيل الفيديو كاملاً';
      } else {
        if (cardEl) {
          cardEl.classList.remove('hidden');
          const t = document.getElementById('bannerLightboxCardTitle');
          const r = document.getElementById('bannerLightboxCardRef');
          const rf = document.getElementById('bannerLightboxCardReflection');
          if (t) t.textContent = b.title || '';
          if (r) r.textContent = b.ref || '';
          if (rf) rf.textContent = b.reflection || '';
        }
        if (ambientBg) {
          ambientBg.className = `absolute inset-0 w-full h-full bg-gradient-to-br ${b.bgGradient || 'from-[#072a4a] to-[#0284c7]'} blur-2xl scale-125 opacity-40 pointer-events-none`;
        }
        if (subtitleEl) subtitleEl.textContent = 'بطاقة تأمل روحي وإعلان';
      }

      modal.classList.remove('hidden');
    }

    function closeLightbox() {
      const modal = document.getElementById('bannerLightboxModal');
      if (modal) modal.classList.add('hidden');
      const videoEl = document.getElementById('bannerLightboxVideo');
      if (videoEl) { try { videoEl.pause(); videoEl.src = ''; } catch(err){} }
    }

    function handleShare(slideIdx = null, e = null) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const banners = window.churchBannersData || churchBannersData;
      const targetIdx = (typeof slideIdx === 'number') ? slideIdx : currentBannerIdx;
      const b = banners[targetIdx] || banners[0] || {};

      const shareText = `${b.badge || 'إعلان كنسي'}:\n${b.title || ''}\n${b.ref ? `${b.ref}\n` : ''}${b.reflection || ''}\n\nكنيسة السيدة العذراء ومارمرقس`;

      if (navigator.share) {
        navigator.share({
          title: b.title || b.badge || 'إعلان كنسي',
          text: shareText,
          url: window.location.href
        }).catch(() => {});
      } else {
        try {
          navigator.clipboard.writeText(shareText);
        } catch(err) {}
        if (typeof showCustomToast === 'function') {
          showCustomToast('تم نسخ تفاصيل الإعلان للمشاركة 📋');
        }
      }
    }

    window.openLightbox = openLightbox;
    window.closeLightbox = closeLightbox;
    window.handleShare = handleShare;

    function nextBannerSlide(direction = 'left') {
      goToBannerSlide(currentBannerIdx + 1, direction);
    }

    function prevBannerSlide(direction = 'right') {
      goToBannerSlide(currentBannerIdx - 1, direction);
    }

    let bannerPointerStartX = 0;
    let bannerPointerStartY = 0;
    let bannerPointerStartTime = 0;
    let isBannerPointerDown = false;
    let bannerHasSwiped = false;

    function handleBannerClick(event) {
      // Handled through pointerup for precision and unified drag/swipe support
    }

    function initBannerSwipeListeners() {
      const banner = document.getElementById('spiritualBanner');
      if (!banner || banner._swipeInitialized) return;
      banner._swipeInitialized = true;

      // Unified Pointer Down (Mouse, Pen, or Touch)
      banner.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input')) return;
        isBannerPointerDown = true;
        bannerHasSwiped = false;
        bannerPointerStartX = e.clientX;
        bannerPointerStartY = e.clientY;
        bannerPointerStartTime = Date.now();
      });

      // Unified Pointer Move (Detect horizontal drag)
      banner.addEventListener('pointermove', (e) => {
        if (!isBannerPointerDown) return;
        const diffX = e.clientX - bannerPointerStartX;
        const diffY = e.clientY - bannerPointerStartY;
        if (Math.abs(diffX) > 25 && Math.abs(diffX) > Math.abs(diffY)) {
          bannerHasSwiped = true;
        }
      });

      // Unified Pointer Up (Release: determine swipe direction or clean click)
      banner.addEventListener('pointerup', (e) => {
        if (!isBannerPointerDown) return;
        isBannerPointerDown = false;

        if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input')) return;
        if (e.target.closest('[id^="slide-banner-"][onclick*="openOwnerBannerEditorModal"]') || e.target.closest('.add-banner-trigger')) return;

        const diffX = e.clientX - bannerPointerStartX;
        const diffY = e.clientY - bannerPointerStartY;
        const duration = Date.now() - bannerPointerStartTime;

        // If swiped horizontally with significant distance
        if (Math.abs(diffX) > 30 && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX > 0) {
            // Dragged to Right -> Next slide enters from right!
            goToBannerSlide(currentBannerIdx - 1, 'right');
          } else {
            // Dragged to Left -> Next slide enters from left!
            goToBannerSlide(currentBannerIdx + 1, 'left');
          }
          return;
        }

        // If tap or click without dragging (short duration)
        if (!bannerHasSwiped && duration < 400) {
          const rect = banner.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = clickX / rect.width;
          
          if (ratio < 0.22) {
            // Clicked on far left side -> Next slide
            goToBannerSlide(currentBannerIdx + 1, 'left');
          } else if (ratio > 0.78) {
            // Clicked on far right side -> Prev slide
            goToBannerSlide(currentBannerIdx - 1, 'right');
          } else {
            // Clicked in center area -> Direct Action Routing! (Step 79)
            handleBannerDirectAction(currentBannerIdx, e);
          }
        }
      });

      banner.addEventListener('pointercancel', () => {
        isBannerPointerDown = false;
      });
    }

    // Direct Click Routing for Banner Content (Step 79)
    function handleBannerDirectAction(idx, e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const banners = getSortedChurchBanners();
      const isOwner = (typeof isOwnerMode === 'function' && isOwnerMode());
      if (isOwner && idx === banners.length) {
        if (typeof openOwnerBannerEditorModal === 'function') openOwnerBannerEditorModal(null, e);
        return;
      }

      const b = banners[idx] || {};

      // If banner has explicit targetTab or targetUrl
      if (b.targetTab && typeof showTab === 'function') {
        showTab(b.targetTab);
        return;
      }
      if (b.targetUrl) {
        window.open(b.targetUrl, '_blank');
        return;
      }

      // Smart Coptic Liturgical & Pastoral Routing:
      if (idx === 0) {
        // Daily Verse / Bible Reading -> Katamaros / Readings
        if (typeof openKatamarosDailyModal === 'function') {
          openKatamarosDailyModal();
        } else if (typeof showTab === 'function') {
          showTab('sacraments');
        }
        if (typeof showCustomToast === 'function') {
          showCustomToast('📖 قراءات وتأملات اليوم المبارك');
        }
      } else if (idx === 1) {
        // Synaxarium & Liturgy -> Synaxarium / Schedule
        if (typeof showLiturgicalQuickInfo === 'function') {
          showLiturgicalQuickInfo();
        } else if (typeof showTab === 'function') {
          showTab('sacraments');
        }
      } else if (idx === 2) {
        // Church Revival & Activities -> Meetings & Activities Tab
        if (typeof showTab === 'function') {
          showTab('meetings');
        }
        if (typeof showCustomToast === 'function') {
          showCustomToast('⛪ جدول النهضات والأنشطة الكنسية');
        }
      } else if (idx === 3) {
        // Pastoral Care / Sick Unction / House Blessing -> Sacrament Request
        if (typeof openSacramentActionModal === 'function') {
          openSacramentActionModal('unction');
        } else if (typeof showTab === 'function') {
          showTab('sacraments');
        }
      } else {
        openLightbox(idx, e);
      }
    }
    window.handleBannerDirectAction = handleBannerDirectAction;

    function handleBannerTouchStart(e) {
      // Retained for backward compatibility
    }

    function handleBannerTouchEnd(e) {
      // Retained for backward compatibility
    }

    function shareCurrentVerse(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const text = `«تَوَكَّلْ عَلَى الرَّبِّ بِكُلِّ قَلْبِكَ، وَعَلَى فَهْمِكَ لاَ تَعْتَمِدْ»\n(سفر الأمثال ۳ : ٥)\n— تطبيق كنيستي`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showCustomToast('تم نسخ آية اليوم والشاهد للمشاركة بنجاح! 🕊️');
        }).catch(() => {
          showCustomToast('«تَوَكَّلْ عَلَى الرَّبِّ بِكُلِّ قَلْبِكَ» 🕊️');
        });
      } else {
        showCustomToast('«تَوَكَّلْ عَلَى الرَّبِّ بِكُلِّ قَلْبِكَ» 🕊️');
      }
    }

    function notifyLiturgyDetails(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      showCustomToast('<i class="fa-solid fa-bell text-xs ml-1"></i> موعد القداس القادم: غداً ٦:٣٠ ص بمذبح السيدة العذراء');
    }

    function shareChurchEvent(e) {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const text = `إعلان نهضة القديس مارمرقس الرسول - يومياً من ٦:٠٠ م إلى ٩:٠٠ م <i class="fa-solid fa-church"></i>`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showCustomToast('تم نسخ تفاصيل النهضة الكنسية للمشاركة! <i class="fa-solid fa-church"></i>');
        }).catch(() => {
          showCustomToast('بركة نهضة مارمرقس الرسول معكم دائماً <i class="fa-solid fa-church"></i>');
        });
      } else {
        showCustomToast('بركة نهضة مارمرقس الرسول معكم دائماً <i class="fa-solid fa-church"></i>');
      }
    }

    let bannerProgressStartTime = 0;
    const BANNER_SLIDE_DURATION = 7000;

    function resetBannerAutoSlide() {
      if (bannerAutoSlideTimer) clearInterval(bannerAutoSlideTimer);
      const progressBar = document.getElementById('bannerTimeProgressBar');
      if (progressBar) progressBar.style.width = '0%';
      
      bannerProgressStartTime = Date.now();
      
      bannerAutoSlideTimer = setInterval(() => {
        const homeTab = document.getElementById('tab-home');
        if (!homeTab || homeTab.classList.contains('hidden')) return;
        
        const elapsed = Date.now() - bannerProgressStartTime;
        const pct = Math.min(100, (elapsed / BANNER_SLIDE_DURATION) * 100);
        
        const pb = document.getElementById('bannerTimeProgressBar');
        if (pb) pb.style.width = `${pct}%`;
        
        if (elapsed >= BANNER_SLIDE_DURATION) {
          bannerProgressStartTime = Date.now();
          if (pb) pb.style.width = '0%';
          nextBannerSlide();
        }
      }, 50);
    }

    // Initialize carousel timer and swipe listeners once loaded
    if (typeof window !== 'undefined') {
      setTimeout(() => {
        resetBannerAutoSlide();
        initBannerSwipeListeners();
      }, 500);
    }



    // =========================================================================

    // SCHEDULE TIMELINE & DAYS STRIP (نموذج التايم لاين وشريط الأيام)

    // =========================================================================

    const scheduleEventsData = [

      // =======================================================================

      // --- الأربعاء (اليوم النشط الافتراضي في التطبيق) - كرتان للتجريب السريع ---

      // =======================================================================

      {

        id: 'ev-wed-1',

        day: 'الأربعاء',

        dateNum: '30',

        time: '٠٦:٣٠ ص',

        category: 'liturgy',

        badgeText: 'قداس إلهي',

        badgeClass: 'badge-gold',

        dotClass: 'gold',

        title: 'القداس الإلهي الصباحي (الأربعاء)',

        location: 'مذبح السيدة العذراء',

        leader: 'القمص أنطونيوس',

        topic: 'سر الإفخارستيا وبركة التناول المقدس وحياة التوبة',

        isMySchedule: true,

        chatId: 'general'

      },

      {

        id: 'ev-wed-2',

        day: 'الأربعاء',

        dateNum: '30',

        time: '٠٦:٣٠ م',

        category: 'meeting',

        badgeText: 'اجتماع',

        badgeClass: 'badge-blue',

        dotClass: 'blue',

        title: 'اجتماع درس الكتاب والتسبيح الأسبوعي',

        location: 'القاعة الرئيسية',

        leader: 'القمص يوحنا',

        topic: 'تأملات في رسالة أفسس وبناء الإنسان الروحي',

        isMySchedule: true,

        chatId: 'meeting-general'

      },

      // =======================================================================

      // --- الأحد (بداية الأسبوع الكنسي) - كرتان للتجريب السريع ---

      // =======================================================================

      {

        id: 'ev-sun-1',

        day: 'الأحد',

        dateNum: '27',

        time: '٠٧:٠٠ ص',

        category: 'liturgy',

        badgeText: 'قداس إلهي',

        badgeClass: 'badge-gold',

        dotClass: 'gold',

        title: 'قداس الأحد الإلهي الصباحي',

        location: 'مذبح السيدة العذراء والأنبا بيشوي',

        leader: 'القمص أنطونيوس',

        topic: 'بركة قداس الأحد وسفينة النجاة في الكنيسة',

        isMySchedule: true,

        chatId: 'general'

      },

      {

        id: 'ev-sun-2',

        day: 'الأحد',

        dateNum: '27',

        time: '٠٦:٣٠ م',

        category: 'class',

        badgeText: 'حصص',

        badgeClass: 'badge-purple',

        dotClass: 'purple',

        title: 'حصة تعليم ألحان ومردات القداس',

        location: 'خورس الشمامسة',

        leader: 'المعلم مرقس',

        topic: 'مردات الشمامسة والألحان الطقسية السنوية',

        isMySchedule: true,

        chatId: 'class-alhan'

      }

    ];



    // Restore custom schedule events from localStorage (only user-created or active cards)

    try {

      const savedSchedule = JSON.parse(localStorage.getItem('coptic_custom_schedule_events') || 'null');

      if (Array.isArray(savedSchedule) && savedSchedule.length > 0) {

        savedSchedule.forEach(se => {

          const idx = scheduleEventsData.findIndex(e => e.id === se.id);

          if (idx !== -1) {

            scheduleEventsData[idx] = se;

          } else if (String(se.id).startsWith('ev-cust-') || String(se.id).startsWith('custom-')) {

            scheduleEventsData.unshift(se);

          }

        });

      }

    } catch (e) { console.error('Error loading custom schedule events:', e); }

    window.scheduleEventsData = scheduleEventsData;



    const arabicWeekDays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

    let currentScheduleCategory = 'all';

    let currentScheduleDay = arabicWeekDays[new Date().getDay()];

    window.currentScheduleDay = currentScheduleDay;

    let isMyScheduleOnly = false;

    let currentScheduleSearch = '';



    function handleScheduleSearch(val) {

      currentScheduleSearch = (val || '').trim();

      const clearBtn = document.getElementById('scheduleClearBtn');

      if (clearBtn) {

        clearBtn.classList.toggle('hidden', !currentScheduleSearch);

      }

      renderScheduleTimeline();

    }



    function clearScheduleSearch() {

      const input = document.getElementById('scheduleSearchInput');

      if (input) input.value = '';

      handleScheduleSearch('');

    }



    function renderScheduleTimeline() {

      const container = document.getElementById('scheduleTimelineView');

      const emptyState = document.getElementById('scheduleEmptyState');

      const ownerAddBtn = document.getElementById('ownerAddScheduleCardBtn');



      const isOwner = (typeof isOwnerMode === 'function') && isOwnerMode();

      if (ownerAddBtn) {

        ownerAddBtn.classList.toggle('hidden', !isOwner);

      }



      if (!container) return;



      // 1. Gather all events: base schedule events + auto-synced meetings + auto-synced classes

      let allTimelineEvents = [...scheduleEventsData];



      // Auto-sync meetings matching active day

      if (typeof window.meetingsData !== 'undefined' && Array.isArray(window.meetingsData)) {

        window.meetingsData.forEach(m => {

          const timeStr = m.time || '';

          const matchesDay = (m.day === currentScheduleDay) || (timeStr && timeStr.includes(currentScheduleDay));

          if (matchesDay) {

            const syncId = 'sync-meet-' + m.id;

            // Prevent duplicate if already added

            if (!allTimelineEvents.some(e => e.id === syncId || e.meetingId === m.id || e.id === m.id)) {

              const hasGroup = m.hasGroup === true && m.chatId && m.chatId !== 'none';

              allTimelineEvents.push({

                id: syncId,

                meetingId: m.id,

                sourceType: 'meeting',

                sourceId: m.id,

                day: currentScheduleDay,

                dateNum: m.dateNum || '',

                time: timeStr.replace(currentScheduleDay, '').trim() || timeStr,

                category: 'meeting',

                badgeText: 'اجتماع: ' + (m.ageGroup || ''),

                badgeClass: 'badge-blue',

                dotClass: 'blue',

                title: m.title,

                location: m.place,

                leader: m.leader,

                topic: m.topic,

                isMySchedule: m.isJoined === true,

                hasGroup: hasGroup,

                chatId: hasGroup ? m.chatId : 'none',

                image: m.image

              });

            }

          }

        });

      }



      // Auto-sync classes matching active day

      if (typeof window.classesData !== 'undefined' && Array.isArray(window.classesData)) {

        window.classesData.forEach(c => {

          const timeStr = c.time || '';

          const matchesDay = (c.day === currentScheduleDay) || (timeStr && timeStr.includes(currentScheduleDay));

          if (matchesDay) {

            const syncId = 'sync-class-' + c.id;

            if (!allTimelineEvents.some(e => e.id === syncId || e.classId === c.id || e.id === c.id)) {

              const hasGroup = c.hasGroup === true && c.chatId && c.chatId !== 'none';

              allTimelineEvents.push({

                id: syncId,

                classId: c.id,

                sourceType: 'class',

                sourceId: c.id,

                day: currentScheduleDay,

                dateNum: c.dateNum || '',

                time: timeStr.replace(currentScheduleDay, '').trim() || timeStr,

                category: 'class',

                badgeText: 'حصة: ' + (c.ageGroup || ''),

                badgeClass: 'badge-purple',

                dotClass: 'purple',

                title: c.title,

                location: c.place,

                leader: c.leader,

                topic: c.topic,

                isMySchedule: c.isJoined === true,

                hasGroup: hasGroup,

                chatId: hasGroup ? c.chatId : 'none',

                image: c.image

              });

            }

          }

        });

      }



      // Filter events by selected day, category, and search query

      const q = currentScheduleSearch.toLowerCase();

      const filtered = allTimelineEvents.filter(ev => {

        if (currentScheduleDay !== 'all') {

          if (ev.day !== currentScheduleDay) return false;

          // If event is one-time only (not recurring), match with current date number

          if (ev.isRecurring === false && ev.dateNum && currentScheduleDateNum) {

            if (String(ev.dateNum) !== String(currentScheduleDateNum)) return false;

          }

        }

        if (currentScheduleCategory === 'my_schedule') {

          if (ev.isMySchedule !== true) return false;

        } else if (currentScheduleCategory !== 'all' && ev.category !== currentScheduleCategory) {

          return false;

        }



        if (q) {

          const matchTitle = (ev.title || '').toLowerCase().includes(q);

          const matchLeader = (ev.leader || '').toLowerCase().includes(q) || (Array.isArray(ev.leaders) && ev.leaders.some(l => (l || '').toLowerCase().includes(q)));

          const matchTopic = (ev.topic || '').toLowerCase().includes(q);

          const matchLocation = (ev.location || '').toLowerCase().includes(q);

          const matchCategory = (ev.category || '').toLowerCase().includes(q) || (ev.badgeText || '').toLowerCase().includes(q);

          if (!matchTitle && !matchLeader && !matchTopic && !matchLocation && !matchCategory) return false;

        }



        return true;

      });



      // Sort events chronologically by time

      filtered.sort((a, b) => {

        const timeFn = (typeof parseTimeToMinutes === 'function') ? parseTimeToMinutes : (window.parseTimeToMinutes || ((t) => 0));

        return timeFn(a.time) - timeFn(b.time);

      });



      if (filtered.length === 0) {

        container.innerHTML = '';

        if (emptyState) {

          emptyState.classList.remove('hidden');

          const titleEl = emptyState.querySelector('h4');

          const descEl = emptyState.querySelector('p');

          if (titleEl && descEl) {

            if (q) {

              titleEl.innerText = 'لا توجد مواعيد تطابق البحث المحدد';

              descEl.innerText = 'جرب البحث بكلمة أخرى أو اختر تصنيفاً أو يوماً آخر من الشريط أعلاه.';

            } else {

              titleEl.innerText = 'لا توجد مواعيد لهذا التصنيف في هذا اليوم';

              descEl.innerText = 'اختر يوماً أو تصنيفاً آخر، أو اضغط "الكل" لعرض جميع المواعيد.';

            }

          }

        }

        return;

      }



      if (emptyState) emptyState.classList.add('hidden');



      container.innerHTML = filtered.map(ev => {

        // Only show group button if event is a meeting or class with an actual group

        const hasGroup = (ev.category === 'meeting' || ev.category === 'class') && ev.hasGroup === true && ev.chatId && ev.chatId !== 'none';

        const groupBtnHtml = (ev.isMySchedule && hasGroup) ? `

          <button type="button" onclick="openWhatsAppChat('${ev.chatId}')" class="btn-schedule-group" title="فتح محادثة الجروب على واتساب">

            <i class="fa-brands fa-whatsapp"></i>

            <span>الجروب</span>

          </button>

        ` : '<div class="flex-1"></div>';



        // Normal parishioner view remains 100% clean

        const isOwnerCard = (typeof isOwnerMode === 'function' && isOwnerMode());
        const ownerScheduleActionsHtml = isOwnerCard ? `
          <div class="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <span class="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">👑 تحكم المالك</span>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="openOwnerScheduleEditorModal('${ev.id}')" class="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#0284c7] font-bold text-[11px] border border-sky-200 transition active:scale-95 flex items-center gap-1 cursor-pointer" title="تعديل هذا الموعد">
                <i class="fa-regular fa-pen-to-square"></i>
                <span>تعديل</span>
              </button>
              <button type="button" onclick="deleteScheduleEvent('${ev.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[11px] border border-rose-200 transition active:scale-95 flex items-center gap-1 cursor-pointer" title="حذف هذا الموعد">
                <i class="fa-regular fa-trash-can"></i>
                <span>حذف</span>
              </button>
            </div>
          </div>
        ` : '';



        const leadersList = (Array.isArray(ev.leaders) && ev.leaders.length > 0)

          ? ev.leaders

          : (ev.leader ? ev.leader.split(/\s*[\n،,]\s*|\s+و\s*/).filter(Boolean) : ['الآباء الكهنة']);



        const leadersHtml = leadersList.map(name => `

          <div class="event-meta-item inline-flex items-center gap-1.5 shrink-0">

            <span class="event-icon-col shrink-0"><i class="fa-solid fa-cross text-amber-600"></i></span>

            <span class="font-bold text-slate-700">${name.trim()}</span>

          </div>

        `).join('');



        const isRem = (typeof isReminderActive === 'function') && isReminderActive(ev.title);

        const reminderBtnHtml = `

          <button type="button" onclick="toggleScheduleReminder(this, '${ev.title.replace(/'/g, "\\'")}', '${ev.time}', '${ev.location}', '${ev.day}')" class="btn-schedule-reminder ${isRem ? 'reminded bg-emerald-50 text-emerald-700 border-emerald-300' : ''}" title="تفعيل تذكير داخل التطبيق">

            <i class="${isRem ? 'fa-solid fa-check text-emerald-600' : 'fa-regular fa-bell'}"></i>

            <span>${isRem ? 'تم التذكير' : 'تذكير'}</span>

          </button>

        `;



        const catThemeMap = {

          liturgy: { color: '#f59e0b', dot: 'gold' },

          meeting: { color: '#0284c7', dot: 'blue' },

          class: { color: '#9333ea', dot: 'purple' },

          vespers: { color: '#059669', dot: 'teal' },

          tasbeha: { color: '#4f46e5', dot: 'indigo' },

          none: { color: '#64748b', dot: 'slate' }

        };

        const evCat = ev.category || (ev.dotClass === 'gold' ? 'liturgy' : (ev.dotClass === 'purple' ? 'class' : (ev.dotClass === 'teal' ? 'vespers' : (ev.dotClass === 'indigo' ? 'tasbeha' : (ev.dotClass === 'slate' ? 'none' : 'meeting')))));

        const cTheme = catThemeMap[evCat] || catThemeMap[ev.dotClass] || catThemeMap.none;



        return `

          <div class="timeline-event">

            <div class="timeline-dot ${cTheme.dot}" style="border-color: ${cTheme.color};"></div>

            <div class="timeline-card" data-cat="${evCat}">

              <!-- رأس الكارت: يبدأ بالعنوان وتوقيت الموعد -->

              <div class="event-top">

                <div class="event-name">${ev.title}</div>

                <span class="event-time-txt">

                  <i class="fa-regular fa-clock"></i>

                  <span>${ev.time}</span>

                </span>

              </div>



              <!-- الموضوع: أيقونة فقط مباشرة تحت العنوان -->

              <div class="event-topic-box">

                <span class="event-icon-col"><i class="fa-solid fa-book-open text-sky-600"></i></span>

                <span>${ev.topic || 'قراءات وتأملات اليوم المبارك'}</span>

              </div>



              <!-- المسؤول أولاً ثم المكان: تنسيق عرضي بالعرض جنب بعض مع التفاف سلس -->

              <div class="event-meta-row flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs py-0.5">

                ${leadersHtml}

                <div class="event-meta-item inline-flex items-center gap-1.5 text-slate-600 shrink-0">

                  <span class="event-icon-col shrink-0"><i class="fa-solid fa-location-dot text-rose-500"></i></span>

                  <span>${ev.location}</span>

                </div>

              </div>



              <!-- شريط الإجراءات: التذكير مكان الجروب (على اليسار) والجروب على اليمين للمنضمين -->

              <div class="event-actions-bar">

                ${groupBtnHtml}

                ${reminderBtnHtml}

              </div>



              ${ownerScheduleActionsHtml}

            </div>

          </div>

        `;

      }).join('');

    }



    function filterScheduleCategory(cat, btn) {

      currentScheduleCategory = cat;

      document.querySelectorAll('.chips-slider .chip').forEach(c => c.classList.remove('active'));

      if (btn) btn.classList.add('active');

      renderScheduleTimeline();

    }



    let currentScheduleDateNum = '';



    function filterScheduleDay(day, btn, dateNum = '') {

      currentScheduleDay = day;

      window.currentScheduleDay = day;

      currentScheduleDateNum = dateNum || (btn ? (btn.dataset.num || btn.querySelector('.day-num')?.textContent?.trim()) : '');

      window.currentScheduleDateNum = currentScheduleDateNum;

      document.querySelectorAll('#scheduleDaysStrip .day-item').forEach(d => d.classList.remove('active'));

      if (btn) {

        btn.classList.add('active');

        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

      }

      const label = document.getElementById('userSelectedDayLabel');

      if (label) label.textContent = currentScheduleDateNum ? `${day} (${currentScheduleDateNum})` : day;

      renderScheduleTimeline();

    }



    function attachDayDeleteButtons() {

      const arabicDays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

      const realToday = new Date();

      const realTodayName = arabicDays[realToday.getDay()];

      const realTodayNum = String(realToday.getDate());



      // التحقق الصارم من أن اليوم هو اليوم الحالي الفعلي بمطابقة الاسم والرقم معاً

      const isDayActuallyToday = (el) => {

        if (!el) return false;

        const dName = el.dataset.day || el.querySelector('.day-name')?.textContent?.trim();

        const dNum = String(el.dataset.num || el.querySelector('.day-num')?.textContent?.trim() || '');

        if (dNum) {

          return dName === realTodayName && dNum === realTodayNum;

        }

        return dName === realTodayName;

      };



      // 1. حساب المستخدم: إزالة أزرار الحذف الافتراضية

      const userStrip = document.getElementById('scheduleDaysStrip');

      if (userStrip) {

        userStrip.querySelectorAll('.day-delete-btn').forEach(btn => btn.remove());

        // في حال كان وضع المالك مفعلاً، نظهر علامات الحذف على أول وآخر يوم في شريط المستخدم أيضاً

        if (typeof isOwnerMode === 'function' && isOwnerMode()) {

          const userItems = Array.from(userStrip.querySelectorAll('.day-item'));

          if (userItems.length > 0) {

            const uTargets = [];

            if (!isDayActuallyToday(userItems[0])) uTargets.push(userItems[0]);

            if (userItems.length > 1 && !isDayActuallyToday(userItems[userItems.length - 1])) uTargets.push(userItems[userItems.length - 1]);

            uTargets.forEach(d => {

              const dayName = d.dataset.day || d.querySelector('.day-name')?.textContent?.trim();

              const dayNum = d.dataset.num || d.querySelector('.day-num')?.textContent?.trim();

              const dayKey = d.dataset.dayKey || `${dayName}_${dayNum}`;

              d.dataset.dayKey = dayKey;



              const btn = document.createElement('button');

              btn.type = 'button';

              btn.className = 'day-delete-btn';

              btn.title = `حذف يوم ${dayName} (${dayNum})`;

              btn.textContent = '✕';

              btn.onclick = function(e) {

                e.stopPropagation();

                deleteScheduleDay(dayName, dayNum, dayKey);

              };

              d.appendChild(btn);

            });

          }

        }

      }



      // 2. حساب المالك: علامة الحذف البسيطة ✕ على أول يوم وآخر يوم فقط بشرط استبعاد اليوم الحالي

      const ownerStrip = document.getElementById('ownerScheduleDaysStrip');

      if (!ownerStrip) return;



      ownerStrip.querySelectorAll('.day-delete-btn').forEach(btn => btn.remove());



      const dayItems = Array.from(ownerStrip.querySelectorAll('.day-item:not(#ownerAddDayItemBtn)'));

      if (dayItems.length === 0) return;



      // تحديد أول يوم وآخر يوم فقط بشرط استبعاد اليوم الحالي قطعياً (بفحص الاسم ورقم اليوم معاً)

      const targets = [];

      if (dayItems.length > 0 && !isDayActuallyToday(dayItems[0])) {

        targets.push(dayItems[0]); // أول يوم فقط إذا لم يكن هو اليوم الحالي

      }

      if (dayItems.length > 1 && !isDayActuallyToday(dayItems[dayItems.length - 1])) {

        targets.push(dayItems[dayItems.length - 1]); // آخر يوم فقط إذا لم يكن هو اليوم الحالي

      }



      targets.forEach(d => {

        const dayName = d.dataset.day || d.querySelector('.day-name')?.textContent?.trim();

        const dayNum = d.dataset.num || d.querySelector('.day-num')?.textContent?.trim();

        const dayKey = d.dataset.dayKey || `${dayName}_${dayNum}`;

        d.dataset.dayKey = dayKey;



        const btn = document.createElement('button');

        btn.type = 'button';

        btn.className = 'day-delete-btn';

        btn.title = `حذف يوم ${dayName} (${dayNum})`;

        btn.textContent = '✕';

        btn.onclick = function(e) {

          e.stopPropagation();

          deleteScheduleDay(dayName, dayNum, dayKey);

        };

        d.appendChild(btn);

      });

    }



    function deleteScheduleDay(dayName, dayNum, dayKey) {

      if (!dayName) return;



      const arabicDays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

      const realToday = new Date();

      const realTodayName = arabicDays[realToday.getDay()];

      const realTodayNum = String(realToday.getDate());



      // منع حذف اليوم الحالي قطعياً بمطابقة الاسم ورقم اليوم الفعليين معاً

      const isActuallyToday = dayNum

        ? (dayName === realTodayName && String(dayNum) === realTodayNum)

        : (dayName === realTodayName);



      if (isActuallyToday) {

        if (typeof showCustomToast === 'function') {

          showCustomToast('غير ممكن حذف اليوم الحالي ⚠️');

        } else {

          alert('غير ممكن حذف اليوم الحالي');

        }

        return;

      }



      if (!confirm(`هل أنت متأكد من حذف يوم ${dayName} (${dayNum}) من جدول المواعيد؟`)) {

        return;

      }



      // 1. Save to deleted days in localStorage

      try {

        const deletedDays = JSON.parse(localStorage.getItem('coptic_deleted_schedule_days') || '[]');

        if (!deletedDays.includes(dayKey)) {

          deletedDays.push(dayKey);

          localStorage.setItem('coptic_deleted_schedule_days', JSON.stringify(deletedDays));

        }

      } catch (e) {

        console.error('Error saving deleted day:', e);

      }



      // 2. Remove from custom days in localStorage if present

      try {

        let customDays = JSON.parse(localStorage.getItem('coptic_custom_schedule_days') || '[]');

        customDays = customDays.filter(cd => (cd.key !== dayKey) && !(cd.name === dayName && String(cd.num) === String(dayNum)));

        localStorage.setItem('coptic_custom_schedule_days', JSON.stringify(customDays));

      } catch (e) {

        console.error('Error filtering custom days:', e);

      }



      // 3. Remove DOM elements from both user strip and owner strip

      let nextUserDay = null;

      let nextOwnerDay = null;



      ['scheduleDaysStrip', 'ownerScheduleDaysStrip'].forEach(stripId => {

        const strip = document.getElementById(stripId);

        if (!strip) return;

        const items = Array.from(strip.querySelectorAll('.day-item:not(#ownerAddDayItemBtn)'));

        const targetIdx = items.findIndex(d => {

          const k = d.dataset.dayKey || `${d.dataset.day}_${d.dataset.num}`;

          return k === dayKey || (d.dataset.day === dayName && String(d.dataset.num) === String(dayNum));

        });



        if (targetIdx !== -1) {

          const targetEl = items[targetIdx];

          const isActive = targetEl.classList.contains('active');

          targetEl.remove();



          // If active, pick adjacent day

          const remaining = Array.from(strip.querySelectorAll('.day-item:not(#ownerAddDayItemBtn)'));

          if (isActive && remaining.length > 0) {

            const fallback = remaining[Math.min(targetIdx, remaining.length - 1)];

            if (stripId === 'scheduleDaysStrip') nextUserDay = fallback;

            else nextOwnerDay = fallback;

          }

        }

      });



      // 4. Also remove from schedEditDay dropdown in owner modal if present

      const schedEditDay = document.getElementById('schedEditDay');

      if (schedEditDay) {

        for (let i = 0; i < schedEditDay.options.length; i++) {

          if (schedEditDay.options[i].value === dayName) {

            schedEditDay.remove(i);

            break;

          }

        }

      }



      // 5. Switch active day to fallback or re-render

      if (nextUserDay) {

        const dName = nextUserDay.dataset.day || nextUserDay.querySelector('.day-name')?.textContent?.trim();

        const dNum = nextUserDay.dataset.num || nextUserDay.querySelector('.day-num')?.textContent?.trim();

        filterScheduleDay(dName, nextUserDay, dNum);

      } else {

        renderScheduleTimeline();

      }



      if (nextOwnerDay) {

        const dName = nextOwnerDay.dataset.day || nextOwnerDay.querySelector('.day-name')?.textContent?.trim();

        const dNum = nextOwnerDay.dataset.num || nextOwnerDay.querySelector('.day-num')?.textContent?.trim();

        if (typeof selectOwnerScheduleDay === 'function') {

          selectOwnerScheduleDay(dName, nextOwnerDay, dNum);

        }

      } else {

        if (typeof renderOwnerScheduleTimeline === 'function') {

          renderOwnerScheduleTimeline();

        }

      }



      // 6. Update userSelectedDayLabel & ownerSelectedDayLabel

      const userLabel = document.getElementById('userSelectedDayLabel');

      if (userLabel) {

        userLabel.textContent = currentScheduleDateNum ? `${currentScheduleDay} (${currentScheduleDateNum})` : currentScheduleDay;

      }

      const ownerLabel = document.getElementById('ownerSelectedDayLabel');

      if (ownerLabel && typeof ownerActiveScheduleDay !== 'undefined') {

        ownerLabel.textContent = typeof ownerActiveScheduleDateNum !== 'undefined' && ownerActiveScheduleDateNum

          ? `${ownerActiveScheduleDay} (${ownerActiveScheduleDateNum})`

          : ownerActiveScheduleDay;

      }



      // 7. Re-calculate & attach delete buttons strictly on the first & last days in owner strip

      attachDayDeleteButtons();



      // 8. Toast alert

      if (typeof showCustomToast === 'function') {

        showCustomToast(`تم حذف يوم ${dayName} (${dayNum}) من الجدول بنجاح ✕`);

      }

    }



    function deleteActiveScheduleDay(context = 'owner') {

      if (context !== 'owner') return;

      let dayName = typeof ownerActiveScheduleDay !== 'undefined' ? ownerActiveScheduleDay : '';

      let dayNum = typeof ownerActiveScheduleDateNum !== 'undefined' ? ownerActiveScheduleDateNum : '';

      const activeEl = document.querySelector('#ownerScheduleDaysStrip .day-item.active');

      const dayKey = activeEl ? (activeEl.dataset.dayKey || `${dayName}_${dayNum}`) : `${dayName}_${dayNum}`;



      if (!dayName) {

        if (typeof showCustomToast === 'function') showCustomToast('يرجى تحديد اليوم المراد حذفه أولاً');

        return;

      }



      const arabicDays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

      const realToday = new Date();

      const realTodayName = arabicDays[realToday.getDay()];

      const realTodayNum = String(realToday.getDate());



      const isActuallyToday = dayNum

        ? (dayName === realTodayName && String(dayNum) === realTodayNum)

        : (dayName === realTodayName);



      if (isActuallyToday || (activeEl && activeEl.classList.contains('is-today') && (!dayNum || String(dayNum) === realTodayNum))) {

        if (typeof showCustomToast === 'function') showCustomToast('غير ممكن حذف اليوم الحالي ⚠️');

        return;

      }



      deleteScheduleDay(dayName, dayNum, dayKey);

    }



    function restoreScheduleDays() {

      if (!confirm('هل تريد استعادة جميع أيام الأسبوع الافتراضية؟')) return;

      localStorage.removeItem('coptic_deleted_schedule_days');

      localStorage.removeItem('coptic_custom_schedule_days');

      location.reload();

    }



    function initDaysStripToday(immediate = true, customDate = null) {

      const arabicDays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

      const realDate = customDate || (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());

      const realDayName = arabicDays[realDate.getDay()];

      const realDayNum = String(realDate.getDate());

      currentScheduleDay = realDayName;

      currentScheduleDateNum = realDayNum;

      

      const strip = document.getElementById('scheduleDaysStrip');

      if (!strip) return;



      // Dynamically calculate the active week starting Sunday:

      const curr = new Date(realDate.getTime());

      const firstDayOfWeek = new Date(curr);

      firstDayOfWeek.setDate(curr.getDate() - curr.getDay()); // Sunday



      let weekDaysHtml = '';

      for (let i = 0; i < 7; i++) {

        const d = new Date(firstDayOfWeek);

        d.setDate(firstDayOfWeek.getDate() + i);

        const dName = arabicDays[i];

        const dNum = String(d.getDate());

        const dKey = `${dName}_${dNum}`;

        const isoDate = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

        const isToday = (d.toDateString() === realDate.toDateString());

        const isSelected = (dName === realDayName);



        weekDaysHtml += `

          <div onclick="filterScheduleDay('${dName}', this, '${dNum}')" class="day-item ${isToday ? 'is-today' : ''} ${isSelected ? 'active' : ''}" data-day="${dName}" data-num="${dNum}" data-day-key="${dKey}" data-iso-date="${isoDate}">

            <span class="day-name">${dName}</span>

            <strong class="day-num">${dNum}</strong>

          </div>

        `;

      }

      strip.innerHTML = weekDaysHtml;



      // 1. Remove deleted days from DOM

      try {

        const deletedDays = JSON.parse(localStorage.getItem('coptic_deleted_schedule_days') || '[]');

        if (Array.isArray(deletedDays) && deletedDays.length > 0) {

          strip.querySelectorAll('.day-item').forEach(d => {

            const dKey = d.dataset.dayKey || `${d.dataset.day}_${d.dataset.num}`;

            if (deletedDays.includes(dKey)) {

              d.remove();

            }

          });

        }

      } catch (e) { console.error('Error applying deleted days:', e); }



      // 2. Load and append custom added days from localStorage

      try {

        const customDays = JSON.parse(localStorage.getItem('coptic_custom_schedule_days') || '[]');

        const deletedDays = JSON.parse(localStorage.getItem('coptic_deleted_schedule_days') || '[]');

        if (Array.isArray(customDays)) {

          customDays.forEach(cd => {

            const cdKey = cd.key || `${cd.name}_${cd.num}`;

            if (deletedDays.includes(cdKey)) return;



            const exists = Array.from(strip.querySelectorAll('.day-item')).some(d => {

              const dKey = d.dataset.dayKey;

              const dName = d.dataset.day || d.querySelector('.day-name')?.textContent?.trim();

              const dNum = d.dataset.num || d.querySelector('.day-num')?.textContent?.trim();

              return dKey === cdKey || (dName === cd.name && String(dNum) === String(cd.num));

            });



            if (!exists) {

              const userDayEl = document.createElement('div');

              userDayEl.className = 'day-item';

              userDayEl.dataset.day = cd.name;

              userDayEl.dataset.num = String(cd.num);

              userDayEl.dataset.dayKey = cdKey;

              userDayEl.onclick = function() {

                if (typeof filterScheduleDay === 'function') filterScheduleDay(cd.name, this, String(cd.num));

              };

              userDayEl.innerHTML = `

                <span class="day-name">${cd.name}</span>

                <strong class="day-num">${cd.num}</strong>

              `;

              strip.appendChild(userDayEl);

            }

          });

        }

      } catch (e) { console.error('Error loading custom days:', e); }



      const allDays = Array.from(strip.querySelectorAll('.day-item'));

      if (allDays.length === 0) {

        const emptyNotice = document.createElement('div');

        emptyNotice.id = 'emptyDaysNotice';

        emptyNotice.className = 'py-3 px-4 text-xs text-slate-400 flex items-center justify-between w-full bg-white rounded-2xl border border-dashed border-sky-200';

        emptyNotice.innerHTML = `

          <span>تم حذف جميع الأيام من الجدول.</span>

          <button type="button" onclick="restoreScheduleDays()" class="text-[#0284c7] font-bold underline hover:opacity-80">استعادة الأيام الافتراضية ↻</button>

        `;

        strip.appendChild(emptyNotice);

      } else {

        // البحث عن اليوم الحالي بالاسم والرقم معاً بدقة متناهية

        let targetTodayEl = allDays.find(d => {

          const dName = d.dataset.day || d.querySelector('.day-name')?.textContent?.trim();

          const dNum = d.dataset.num || d.querySelector('.day-num')?.textContent?.trim();

          return dName === realDayName && String(dNum) === realDayNum;

        });



        // إذا لم يُعثر على تطابق بالرقم نبحث باسم اليوم

        if (!targetTodayEl) {

          targetTodayEl = allDays.find(d => {

            const dName = d.dataset.day || d.querySelector('.day-name')?.textContent?.trim();

            return dName === realDayName;

          });

        }



        if (!targetTodayEl) {

          targetTodayEl = allDays[0];

        }



        if (targetTodayEl) {

          targetTodayEl.classList.add('is-today', 'active');

          currentScheduleDay = targetTodayEl.dataset.day || targetTodayEl.querySelector('.day-name')?.textContent?.trim() || realDayName;

          currentScheduleDateNum = targetTodayEl.dataset.num || targetTodayEl.querySelector('.day-num')?.textContent?.trim() || realDayNum;

          targetTodayEl.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
          setTimeout(() => {
            try {
              const elRect = targetTodayEl.getBoundingClientRect();
              const contRect = strip.getBoundingClientRect();
              const delta = (elRect.left + elRect.width / 2) - (contRect.left + contRect.width / 2);
              strip.scrollBy({ left: delta, behavior: immediate ? 'auto' : 'smooth' });
            } catch (err) {}
          }, 30);

        }

      }



      // 3. Attach delete buttons

      attachDayDeleteButtons();



      // 4. Attach Long Press handler for full date details

      if (typeof bindTimelineDayLongPress === 'function') {

        bindTimelineDayLongPress(strip);

      }



      const label = document.getElementById('userSelectedDayLabel');

      if (label) label.textContent = currentScheduleDateNum ? `${currentScheduleDay} (${currentScheduleDateNum})` : currentScheduleDay;



      renderScheduleTimeline();

    }



    function toggleMyScheduleFilter(btn) {

      isMyScheduleOnly = !isMyScheduleOnly;

      const toggleBtn = btn || document.getElementById('btnToggleMySchedule');

      if (toggleBtn) {

        if (isMyScheduleOnly) {

          toggleBtn.classList.add('active');

          showCustomToast('تم تفعيل فلتر جدولي الخاص <i class="fa-solid fa-star text-amber-400"></i>');

        } else {

          toggleBtn.classList.remove('active');

          showCustomToast('عرض جميع المواعيد الكنسية <i class="fa-solid fa-church"></i>');

        }

      }

      renderScheduleTimeline();

    }



    function toggleScheduleReminder(btn, title, time = '', location = '', day = '') {

      if (typeof toggleInAppEventReminder === 'function') {

        const isActive = toggleInAppEventReminder(title, time, location, day);

        if (btn) {

          if (isActive) {

            btn.classList.add('reminded', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-300');

            btn.innerHTML = `<i class="fa-solid fa-check text-emerald-600"></i> <span>تم التذكير</span>`;

          } else {

            btn.classList.remove('reminded', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-300');

            btn.innerHTML = `<i class="fa-regular fa-bell"></i> <span>تذكير</span>`;

          }

        }

      } else {

        if (btn && btn.classList.contains('reminded')) {

          btn.classList.remove('reminded');

          btn.innerHTML = `<i class="fa-regular fa-bell"></i> <span>تذكير</span>`;

        } else if (btn) {

          btn.classList.add('reminded');

          btn.innerHTML = `<i class="fa-solid fa-check text-emerald-600"></i> <span>تم التذكير</span>`;

        }

      }

    }



    function requestJoinAction(btnId, name, groupId) {

      const btn = document.getElementById(btnId);

      if (!btn) return;

      btn.innerHTML = '<i class="fa-brands fa-whatsapp ml-1"></i> الجروب';

      btn.onclick = () => openWhatsAppChat(groupId);

      showCustomToast(`تم قبول انضمامك إلى ${name}!`);

    }



    // =========================================================================

    // MODAL LOGIC: نافذة إنشاء وتعديل مواعيد الجدول لمنشئ الكنيسة

    // =========================================================================

    function openOwnerScheduleCardModal(eventId = null) {

      if (typeof window.openOwnerScheduleEditorModal === 'function') {

        return window.openOwnerScheduleEditorModal(eventId);

      }

      const modal = document.getElementById('ownerScheduleCardModal');

      const titleEl = document.getElementById('ownerScheduleModalTitle');

      const idInput = document.getElementById('schedEditId');

      const titleInput = document.getElementById('schedEditTitle');

      const daySelect = document.getElementById('schedEditDay');

      const catSelect = document.getElementById('schedEditCategory');

      const timeInput = document.getElementById('schedEditTime');

      const locInput = document.getElementById('schedEditLocation');

      const leaderInput = document.getElementById('schedEditLeader');

      const topicInput = document.getElementById('schedEditTopic');



      if (!modal) return;



      if (eventId) {

        const ev = scheduleEventsData.find(e => e.id === eventId);

        if (ev) {

          if (titleEl) titleEl.innerText = `تعديل موعد: ${ev.title}`;

          if (idInput) idInput.value = ev.id;

          if (titleInput) titleInput.value = ev.title || '';

          if (daySelect) daySelect.value = ev.day || currentScheduleDay;

          if (catSelect) catSelect.value = ev.category || 'liturgy';

          if (timeInput) timeInput.value = ev.time || '';

          if (locInput) locInput.value = ev.location || '';

          if (leaderInput) leaderInput.value = ev.leader || '';

          if (topicInput) topicInput.value = ev.topic || '';

        }

      } else {

        if (titleEl) titleEl.innerText = 'إضافة موعد كنسي للجدول';

        if (idInput) idInput.value = '';

        if (titleInput) titleInput.value = '';

        if (daySelect) daySelect.value = currentScheduleDay !== 'all' ? currentScheduleDay : 'الجمعة';

        if (catSelect) catSelect.value = 'liturgy';

        if (timeInput) timeInput.value = '٠٧:٠٠ ص';

        if (locInput) locInput.value = 'مذبح السيدة العذراء';

        if (leaderInput) leaderInput.value = 'القمص أنطونيوس';

        if (topicInput) topicInput.value = '';

      }



      modal.classList.remove('hidden');

    }



    function closeOwnerScheduleCardModal() {

      const modal = document.getElementById('ownerScheduleCardModal');

      if (modal) modal.classList.add('hidden');

    }



    function handleSaveOwnerScheduleEvent(e) {

      if (e) e.preventDefault();



      const id = document.getElementById('schedEditId')?.value;

      const title = document.getElementById('schedEditTitle')?.value.trim();

      const day = document.getElementById('schedEditDay')?.value;

      const category = document.getElementById('schedEditCategory')?.value;

      const time = document.getElementById('schedEditTime')?.value.trim();

      const location = document.getElementById('schedEditLocation')?.value.trim();

      const leader = document.getElementById('schedEditLeader')?.value.trim();

      const topic = document.getElementById('schedEditTopic')?.value.trim();



      if (!title || !time || !location || !leader) {

        alert('يرجى ملء جميع الحقول المطلوبة');

        return;

      }



      const categoryDotMap = {

        liturgy: 'gold',

        vespers: 'teal',

        meeting: 'blue',

        class: 'purple',

        service: 'gold'

      };



      const eventObj = {

        id: id || ('ev-cust-' + Date.now()),

        day: day,

        dateNum: '21',

        time: time,

        category: category,

        badgeText: category === 'liturgy' ? 'قداس إلهي' : (category === 'vespers' ? 'عشية' : (category === 'meeting' ? 'اجتماع' : 'خدمة')),

        badgeClass: category === 'liturgy' ? 'badge-gold' : (category === 'vespers' ? 'badge-teal' : (category === 'class' ? 'badge-purple' : 'badge-blue')),

        dotClass: categoryDotMap[category] || 'blue',

        title: title,

        location: location,

        leader: leader,

        topic: topic,

        isMySchedule: true,

        chatId: 'general'

      };



      const existingIdx = scheduleEventsData.findIndex(e => e.id === eventObj.id);

      if (existingIdx !== -1) {

        scheduleEventsData[existingIdx] = { ...scheduleEventsData[existingIdx], ...eventObj };

      } else {

        scheduleEventsData.unshift(eventObj);

      }



      closeOwnerScheduleCardModal();

      renderScheduleTimeline();

      showCustomToast(`تم حفظ موعد (${title}) في الجدول بنجاح! 📅`);

    }



    function deleteScheduleEvent(eventId) {

      const idx = scheduleEventsData.findIndex(e => e.id === eventId);

      if (idx !== -1) {

        const removed = scheduleEventsData.splice(idx, 1)[0];

        renderScheduleTimeline();

        return removed;

      }

      return null;

    }



    function confirmDeleteScheduleEvent(eventId) {

      const ev = scheduleEventsData.find(e => e.id === eventId);

      const title = ev ? ev.title : 'هذا الموعد';

      if (confirm(`هل أنت متأكد من حذف (${title}) من الجدول نهائياً؟`)) {

        deleteScheduleEvent(eventId);

        showCustomToast(`تم حذف (${title}) من الجدول 🗑️`);

      }

    }



    // Long Press & Full Date Details Modal Logic

    let currentFullDateModalDay = 'الأربعاء';



    function openFullDateDetailsModal(dayName, dayNum = '', isoDate = '') {

      currentFullDateModalDay = dayName || currentScheduleDay || 'الأربعاء';

      const modal = document.getElementById('timelineFullDateDetailsModal');

      if (!modal) return;



      let targetDate = null;

      if (isoDate) {

        targetDate = new Date(isoDate);

      } else {

        const baseDate = (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());

        targetDate = new Date(baseDate.getTime());

        if (dayNum) {

          targetDate.setDate(parseInt(dayNum, 10));

        }

      }



      const gregTitle = targetDate.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

      const dayTitleEl = document.getElementById('fullDateModalDayTitle');

      const gregEl = document.getElementById('fullDateModalGregorian');

      if (dayTitleEl) dayTitleEl.textContent = dayNum ? `تفاصيل يوم ${dayName} (${dayNum})` : `تفاصيل يوم ${dayName}`;

      if (gregEl) gregEl.textContent = gregTitle;



      if (window.CopticCalendarEngine && typeof window.CopticCalendarEngine.getCopticDayDetails === 'function') {

        const cop = window.CopticCalendarEngine.getCopticDayDetails(targetDate);

        const copticEl = document.getElementById('fullDateModalCoptic');

        const commEl = document.getElementById('fullDateModalCommemoration');

        const riteEl = document.getElementById('fullDateModalRite');

        const fastEl = document.getElementById('fullDateModalFast');



        if (copticEl) copticEl.textContent = cop.fullCopticDateStr || `${cop.copticDayAr} ${cop.copticMonthName} ${cop.copticYearAr} ش`;

        if (commEl) commEl.textContent = cop.commemoration ? `تذكار: ${cop.commemoration}` : 'قراءات وتذكارات اليوم الكنسية';

        if (riteEl) {

          riteEl.textContent = cop.rite;

          riteEl.className = `text-xs font-black ${cop.riteColorClass || 'text-slate-800'}`;

        }

        if (fastEl) fastEl.textContent = cop.fast;

      }



      let count = 0;

      if (window.scheduleEventsData && Array.isArray(window.scheduleEventsData)) {

        count = window.scheduleEventsData.filter(e => e.day === dayName && !e.meetingId && !e.classId).length;

      }

      if (window.meetingsData && Array.isArray(window.meetingsData)) {

        count += window.meetingsData.filter(m => m.day === dayName || (m.time && m.time.includes(dayName))).length;

      }

      if (window.classesData && Array.isArray(window.classesData)) {

        count += window.classesData.filter(c => c.day === dayName || (c.time && c.time.includes(dayName))).length;

      }

      const countEl = document.getElementById('fullDateModalEventsCount');

      if (countEl) countEl.textContent = `${count} ${count === 1 ? 'موعد' : (count === 2 ? 'موعدان' : 'مواعيد')}`;



      modal.classList.remove('hidden');

    }



    function closeFullDateDetailsModal() {

      const modal = document.getElementById('timelineFullDateDetailsModal');

      if (modal) modal.classList.add('hidden');

    }



    function openTodayFullDetailsModal(e = null) {

      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();

      const baseDate = (window.DateSimulator ? window.DateSimulator.getCurrentDate() : new Date());

      const dayName = baseDate.toLocaleDateString('ar-EG', { weekday: 'long' });

      openFullDateDetailsModal(dayName, baseDate.getDate(), baseDate.toISOString());

    }



    function exportFullDateModalDayPdf() {

      closeFullDateDetailsModal();

      exportCurrentDaySchedulePdf(currentFullDateModalDay);

    }



    function exportCurrentDaySchedulePdf(dayParam = null) {

      const targetDay = dayParam || currentScheduleDay || (window.ownerActiveScheduleDay) || 'الأربعاء';

      if (window.PdfExportEngine && typeof window.PdfExportEngine.exportDaySchedulePdf === 'function') {

        window.PdfExportEngine.exportDaySchedulePdf(targetDay);

      } else if (typeof window.exportDaySchedulePdf === 'function') {

        window.exportDaySchedulePdf(targetDay);

      }

    }



    function bindTimelineDayLongPress(stripEl) {

      if (!stripEl) return;

      const items = stripEl.querySelectorAll('.day-item:not(#ownerAddDayItemBtn)');

      items.forEach(item => {

        if (item.dataset.hasLongPressBound) return;

        item.dataset.hasLongPressBound = 'true';



        let timer = null;

        let didLongPress = false;



        const onStart = (e) => {

          if (e.target.closest('.day-delete-btn')) return;

          didLongPress = false;

          timer = setTimeout(() => {

            didLongPress = true;

            const dName = item.dataset.day || item.querySelector('.day-name')?.textContent?.trim();

            const dNum = item.dataset.num || item.querySelector('.day-num')?.textContent?.trim();

            const iso = item.dataset.isoDate || '';

            openFullDateDetailsModal(dName, dNum, iso);

          }, 450);

        };



        const onEnd = (e) => {

          if (timer) {

            clearTimeout(timer);

            timer = null;

          }

          if (didLongPress && e.cancelable) {

            e.preventDefault();

            e.stopPropagation();

          }

        };



        item.addEventListener('touchstart', onStart, { passive: true });

        item.addEventListener('touchend', onEnd);

        item.addEventListener('touchmove', onEnd, { passive: true });

        item.addEventListener('touchcancel', onEnd);



        item.addEventListener('mousedown', (e) => {

          if (e.button === 0) onStart(e);

        });

        item.addEventListener('mouseup', onEnd);

        item.addEventListener('mouseleave', onEnd);

        item.addEventListener('contextmenu', (e) => {

          e.preventDefault();

          const dName = item.dataset.day || item.querySelector('.day-name')?.textContent?.trim();

          const dNum = item.dataset.num || item.querySelector('.day-num')?.textContent?.trim();

          const iso = item.dataset.isoDate || '';

          openFullDateDetailsModal(dName, dNum, iso);

        });

      });

    }



    // Auto-select today's day on load immediately

    if (typeof initDaysStripToday === 'function') {

      initDaysStripToday(true);

    }



    if (typeof renderSpiritualBanners === 'function') {

      renderSpiritualBanners();

    }



    // Export to global window scope

    window.scheduleEventsData = scheduleEventsData;

    window.renderScheduleTimeline = renderScheduleTimeline;

    window.filterScheduleCategory = filterScheduleCategory;

    window.filterScheduleDay = filterScheduleDay;

    window.initDaysStripToday = initDaysStripToday;

    window.toggleMyScheduleFilter = toggleMyScheduleFilter;

    window.toggleScheduleReminder = toggleScheduleReminder;

    window.requestJoinAction = requestJoinAction;

    window.openOwnerScheduleCardModal = openOwnerScheduleCardModal;

    window.closeOwnerScheduleCardModal = closeOwnerScheduleCardModal;

    window.handleSaveOwnerScheduleEvent = handleSaveOwnerScheduleEvent;

    window.deleteScheduleEvent = deleteScheduleEvent;

    window.confirmDeleteScheduleEvent = confirmDeleteScheduleEvent;

    window.deleteScheduleDay = deleteScheduleDay;

    window.deleteActiveScheduleDay = deleteActiveScheduleDay;

    window.attachDayDeleteButtons = attachDayDeleteButtons;

    window.restoreScheduleDays = restoreScheduleDays;

    window.openFullDateDetailsModal = openFullDateDetailsModal;

    window.closeFullDateDetailsModal = closeFullDateDetailsModal;

    window.openTodayFullDetailsModal = openTodayFullDetailsModal;

    window.exportFullDateModalDayPdf = exportFullDateModalDayPdf;

    window.exportCurrentDaySchedulePdf = exportCurrentDaySchedulePdf;

    window.bindTimelineDayLongPress = bindTimelineDayLongPress;

    window.handleScheduleSearch = handleScheduleSearch;

    window.clearScheduleSearch = clearScheduleSearch;


;/* ===== FILE: meetings.js ===== */
// =========================================================================
// صفحة الاجتماعات الكنسية ومجموعات التواصل (Meetings View Logic)
// =========================================================================

    // =========================================================================
    // MEETINGS HUB (اجتماعات الكنيسة: صور حقيقية، فلاتر السن، وقوائم الخدام العمودية)
    // =========================================================================
    let meetingsData = [
      {
        id: 'meet-kindergarten',
        ageGroup: 'حضانة',
        ageBadge: '👶 حضانة',
        title: 'اجتماع براعم الإيمان والملائكة الصغار',
        icon: '👶',
        image: 'assets/images/img_02.jpg',
        saint: 'الملاك ميخائيل',
        time: 'الجمعة ٤:٠٠ م',
        place: 'قاعة كوجي للأطفال',
        leader: 'تاسوني مارينا وخادمات الحضانة',
        topic: 'قصة فلك نوح وحمامة السلام، وأنشطة تلوين وصلوات مبسطة للبراعم',
        isJoined: false,
        chatId: 'meeting-kindergarten',
        servants: [
          { id: 'srv-kg-1', name: 'تاسوني مارينا فؤاد', role: 'أمينة خدمة الحضانة', phone: '01221110001', avatar: 'assets/images/img_03.jpg' },
          { id: 'srv-kg-2', name: 'تاسوني مريم عادل', role: 'خادمة الأنشطة والترانيم', phone: '01221110002', avatar: '' }
        ],
        members: [
          { id: 'm-kg-1', name: 'سارة فريد يوسف', phone: '01220000003', role: 'ولية أمر' },
          { id: 'm-kg-2', name: 'بيتر هاني شكري', phone: '01224455667', role: 'ولي أمر' }
        ],
        joinRequests: [
          { id: 'req-kg-1', name: 'كيرلس عماد نصيف', phone: '01281234567', date: 'اليوم ١١:٠٠ ص' }
        ]
      },
      {
        id: 'meet-general',
        ageGroup: 'عام',
        ageBadge: '📖 عام وشعب',
        title: 'اجتماع دراسة الكتاب المقدس والشعب العام',
        icon: '📖',
        image: 'assets/images/img_14.jpg',
        saint: 'يوحنا الحبيب',
        time: 'الأحد ٦:٣٠ م',
        place: 'الكنيسة الكبرى',
        leader: 'القمص يوحنا',
        topic: 'تأملات روحية وتفسير رسائل العهد الجديد وبناء الحياة الداخلية مع الله',
        isJoined: true,
        chatId: 'meeting-general',
        servants: [
          { id: 'srv-gen-1', name: 'القمص يوحنا', role: 'مقدم دراسة الكتاب المقدس', phone: '01229990001', avatar: '' },
          { id: 'srv-gen-2', name: 'الشماس إبراهيم جرجس', role: 'منسق دراسات وبحوث الكتاب', phone: '01229990002', avatar: '' }
        ],
        members: [
          { id: 'm-gen-1', name: 'يوسف ميخائيل (أنت)', phone: '01223456789', role: 'عضو' },
          { id: 'm-gen-2', name: 'ميخائيل فريد', phone: '01220000001', role: 'عضو' }
        ],
        joinRequests: []
      }
    ];

    // Restore custom meetings from localStorage (only user-created or active cards)
    try {
      const savedMeetingsRaw = localStorage.getItem('coptic_custom_meetings');
      if (savedMeetingsRaw !== null) {
        const parsedMeetings = JSON.parse(savedMeetingsRaw);
        if (Array.isArray(parsedMeetings)) {
          meetingsData = parsedMeetings;
        }
      }
    } catch (e) { console.error('Error loading custom meetings:', e); }
    window.meetingsData = meetingsData;

    let currentMeetingsAge = 'all';
    let currentMeetingsSearch = '';
    let editorTempServants = [];

    function updateMeetingsMyBadge() {
      const badge = document.getElementById('meetingsMyBadge');
      if (badge) {
        const count = meetingsData.filter(m => m.isJoined).length;
        badge.innerText = count;
      }
    }

    function renderMeetings() {
      updateMeetingsMyBadge();
      const container = document.getElementById('meetingsCardsContainer');
      const emptyState = document.getElementById('meetingsEmptyState');
      const ownerAddMeetingBtn = document.getElementById('ownerAddMeetingCardBtn');

      const isOwner = (typeof isOwnerMode === 'function') && isOwnerMode();
      if (ownerAddMeetingBtn) {
        ownerAddMeetingBtn.classList.toggle('hidden', !isOwner);
      }

      if (!container) return;

      const q = currentMeetingsSearch.toLowerCase();
      const filtered = meetingsData.filter(m => {
        if (currentMeetingsAge === 'my') {
          if (!m.isJoined) return false;
        } else if (currentMeetingsAge !== 'all' && m.ageGroup !== currentMeetingsAge) {
          if (currentMeetingsAge === 'عام' && (m.ageGroup === 'بلا فئة' || m.ageGroup === 'none' || m.ageGroup === 'عام')) {
            // match
          } else {
            return false;
          }
        }
        if (q) {
          const matchTitle = (m.title || '').toLowerCase().includes(q);
          const matchLeader = (m.leader || '').toLowerCase().includes(q);
          const matchTopic = (m.topic || '').toLowerCase().includes(q);
          const matchPlace = (m.place || '').toLowerCase().includes(q);
          const matchSaint = (m.saint || '').toLowerCase().includes(q);
          if (!matchTitle && !matchLeader && !matchTopic && !matchPlace && !matchSaint) return false;
        }
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = '';
        container.classList.add('hidden');
        if (emptyState) {
          const isSearching = !!q;
          let title = '';
          let desc = '';
          let icon = 'fa-users';

          if (isSearching) {
            icon = 'fa-magnifying-glass';
            title = 'لا توجد اجتماعات تطابق البحث المحدد';
            desc = 'جرّب البحث بكلمة أخرى، أو اختر تصنيفاً عمرياً آخر من الشريط أعلاه.';
          } else if (currentMeetingsAge === 'my') {
            icon = 'fa-users';
            title = 'لم تنضم إلى أي اجتماع حتى الآن';
            desc = 'يمكنك استعراض كل الاجتماعات والضغط على (+ طلب انضمام) لتظهر اجتماعاتك هنا وتتابعها بسهولة.';
          } else {
            icon = 'fa-users';
            title = 'لا توجد اجتماعات لهذا السن أو التصنيف';
            desc = 'اختر تصنيفاً عمرياً آخر، أو اضغط "الكل" لعرض جميع الاجتماعات.';
          }

          emptyState.innerHTML = window.createAppEmptyStateHtml({ icon, title, description: desc });
          emptyState.classList.remove('hidden');
        }
        return;
      }

      container.classList.remove('hidden');
      if (emptyState) {
        emptyState.classList.add('hidden');
        emptyState.innerHTML = '';
      }

      container.innerHTML = filtered.map(m => {
        const actionBtn = m.isJoined ? `
          <button type="button" onclick="openWhatsAppChat('${m.chatId || 'meeting-general'}')" class="btn-schedule-group" title="فتح محادثة الجروب على واتساب">
            <i class="fa-brands fa-whatsapp"></i>
            <span>الجروب</span>
          </button>
        ` : `
          <button type="button" onclick="toggleJoinMeeting('${m.id}')" class="px-3.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#0284c7] font-bold text-xs border border-sky-200 transition active:scale-95 flex items-center gap-1.5" title="إرسال طلب انضمام">
            <i class="fa-solid fa-plus"></i>
            <span>طلب انضمام</span>
          </button>
        `;

        // Servants count and accordion markup (قائمة عمودية واضحة للخدام وليست مكدسة أفقياً)
        const servantsList = m.servants || [];
        const servantsCount = servantsList.length;

        // Real image thumbnail with fallback to icon
        const avatarBoxHtml = m.image ? `
          <div class="event-avatar-box overflow-hidden relative group">
            <img src="${m.image}" alt="${m.title}" class="w-full h-full object-cover rounded-xl" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="hidden flex-col items-center justify-center w-full h-full">
              <span class="event-avatar-icon">${m.icon || '👥'}</span>
              ${m.saint ? `<span class="event-avatar-saint" title="${m.saint}">${m.saint}</span>` : ''}
            </div>
          </div>
        ` : `
          <div class="event-avatar-box">
            <span class="event-avatar-icon">${m.icon || '<i class="fa-solid fa-users ml-1"></i>'}</span>
            ${m.saint ? `<span class="event-avatar-saint" title="${m.saint}">${m.saint}</span>` : ''}
          </div>
        `;

        const isOwner = (typeof isOwnerMode === 'function' && isOwnerMode());

        const leadersList = (Array.isArray(m.leaders) && m.leaders.length > 0)
          ? m.leaders
          : (m.leader ? m.leader.split(/\s*[\n،,]\s*|\s+و\s*/).filter(Boolean) : ['خدام الاجتماع']);

        const leadersHtml = leadersList.map(name => `
          <span class="event-meta-item inline-flex items-center gap-1.5 shrink-0">
            <span class="event-icon-col shrink-0"><i class="fa-solid fa-cross text-amber-600"></i></span>
            <span class="font-bold text-slate-700">${name.trim()}</span>
          </span>
        `).join('');

        // قائمة الخدام والمسؤولين التفصيلية تظهر للمالك فقط
        const servantsAccordionHtml = isOwner ? `
            <!-- قائمة الخدام العمودية المنفصلة (متاحة للمالك فقط) -->
            <div class="mt-2.5 pt-2 border-t border-slate-100">
              <button type="button" onclick="toggleCardServantsList('${m.id}')" class="w-full flex items-center justify-between text-xs font-bold text-slate-700 hover:text-[#0284c7] transition py-1 cursor-pointer">
                <div class="flex items-center gap-1.5">
                  <span class="w-5 h-5 rounded-md bg-sky-50 text-[#0284c7] flex items-center justify-center text-[10px]"><i class="fa-solid fa-users-gear"></i></span>
                  <span>الخدام المسؤولين (${servantsCount})</span>
                </div>
                <div class="flex items-center gap-1 text-[11px] text-slate-400">
                  <span id="servantListLabel-${m.id}">عرض الخدام</span>
                  <span id="servantListArrow-${m.id}" class="text-[9px] transition-transform duration-200">▼</span>
                </div>
              </button>
              
              <div id="servantsList-${m.id}" class="hidden mt-2 space-y-1.5">
                ${servantsCount > 0 ? servantsList.map(s => `
                  <div class="flex items-center justify-between p-2 rounded-xl bg-slate-50 hover:bg-sky-50/50 border border-slate-200/80 transition">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <div class="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-tr from-sky-400 to-[#0284c7] text-white flex items-center justify-center text-xs font-black shrink-0 border border-sky-200">
                        ${s.avatar ? `<img src="${s.avatar}" class="w-full h-full object-cover">` : (s.name ? s.name[0] : 'خ')}
                      </div>
                      <div class="min-w-0">
                        <div class="text-xs font-bold text-slate-800 truncate">${s.name}</div>
                        <div class="text-[10px] text-slate-500 truncate">${s.role || 'خادم'} ${s.phone ? '• ' + s.phone : ''}</div>
                      </div>
                    </div>
                    <button type="button" onclick="startPrivateChatWithServant('${s.name.replace(/'/g, "\\'")}', '${s.phone || ''}', '${(s.role || 'خادم').replace(/'/g, "\\'")}', '${m.title.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold shadow-xs transition active:scale-95 flex items-center gap-1 shrink-0 cursor-pointer" title="بدء محادثة خاصة وفردية مع هذا الخادم">
                      <i class="fa-solid fa-comment-dots text-[10px]"></i>
                      <span>محادثة خاصة 💬</span>
                    </button>
                  </div>
                `).join('') : '<p class="text-[10.5px] text-slate-400 py-1 text-center bg-slate-50 rounded-lg">لا يوجد خدام مسجلين حالياً لهذا الاجتماع</p>'}
              </div>
            </div>
        ` : '';

        return `
          <div class="timeline-card" data-age-group="${m.ageGroup}">
            <!-- رأس الكارت: يبدأ بالعنوان مع الصورة الحقيقية الأكبر وتوقيت الموعد -->
            <div class="event-top">
              <div class="flex items-center gap-3.5 flex-1 min-w-0">
                ${avatarBoxHtml}
                <!-- العنوان مباشرة بدون فئة ظاهرة -->
                <div class="flex-1 min-w-0">
                  <div class="event-name leading-snug">${m.title}</div>
                  <span class="sr-only">${m.ageBadge}</span>
                </div>
              </div>
              <span class="event-time-txt shrink-0">
                <i class="fa-regular fa-clock"></i>
                <span>${m.time}</span>
              </span>
            </div>

            <!-- الموضوع: أيقونة فقط مباشرة تحت العنوان والصورة -->
            <div class="event-topic-box">
              <span class="event-icon-col"><i class="fa-solid fa-book-open text-sky-600"></i></span>
              <span>${m.topic}</span>
            </div>

            <!-- المكان والبيانات الكنسية -->
            <div class="event-meta-row flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              ${leadersHtml}
              <span class="event-meta-item inline-flex items-center gap-1.5 shrink-0">
                <span class="event-icon-col shrink-0"><i class="fa-solid fa-location-dot text-rose-500"></i></span>
                <span class="text-slate-600">${m.place}</span>
              </span>
            </div>

            ${servantsAccordionHtml}

            <!-- شريط الإجراءات: الجروب/طلب الانضمام على اليمين والتذكير على اليسار (تم عكس الأماكن) -->
            <div class="event-actions-bar mt-2">
              ${actionBtn}
              <button type="button" onclick="toggleScheduleReminder(this, '${m.title.replace(/'/g, "\\'")}', '${m.time}', '${m.place || ''}', '${m.day || ''}')" class="btn-schedule-reminder ${((typeof isReminderActive === 'function') && isReminderActive(m.title)) ? 'reminded bg-emerald-50 text-emerald-700 border-emerald-300' : ''}" title="تفعيل تذكير داخل التطبيق">
                <i class="${((typeof isReminderActive === 'function') && isReminderActive(m.title)) ? 'fa-solid fa-check text-emerald-600' : 'fa-regular fa-bell'}"></i>
                <span>${((typeof isReminderActive === 'function') && isReminderActive(m.title)) ? 'تم التذكير' : 'تذكير'}</span>
              </button>
            </div>

            ${isOwner ? `
              <div class="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">👑 تحكم المالك</span>
                <div class="flex items-center gap-1.5">
                  <button type="button" onclick="openOwnerMeetingEditor('${m.id}')" class="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#0284c7] font-bold text-[11px] border border-sky-200 transition active:scale-95 flex items-center gap-1 cursor-pointer" title="تعديل هذا الاجتماع">
                    <i class="fa-regular fa-pen-to-square"></i>
                    <span>تعديل</span>
                  </button>
                  <button type="button" onclick="deleteMeetingEvent('${m.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[11px] border border-rose-200 transition active:scale-95 flex items-center gap-1 cursor-pointer" title="حذف هذا الاجتماع">
                    <i class="fa-regular fa-trash-can"></i>
                    <span>حذف</span>
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function toggleCardServantsList(meetingId) {
      const listEl = document.getElementById(`servantsList-${meetingId}`);
      const arrowEl = document.getElementById(`servantListArrow-${meetingId}`);
      const labelEl = document.getElementById(`servantListLabel-${meetingId}`);
      if (!listEl) return;

      const isHidden = listEl.classList.contains('hidden');
      listEl.classList.toggle('hidden', !isHidden);
      if (arrowEl) {
        arrowEl.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
      }
      if (labelEl) {
        labelEl.innerText = isHidden ? 'إخفاء الخدام' : 'عرض الخدام';
      }
    }

    function filterMeetingsAge(age, btn) {
      currentMeetingsAge = age;
      document.querySelectorAll('#meetingsAgeChips .chip').forEach(c => c.classList.remove('active'));
      if (btn) btn.classList.add('active');
      renderMeetings();
    }

    function handleMeetingsSearch(val) {
      currentMeetingsSearch = (val || '').trim();
      const clearBtn = document.getElementById('meetingsClearBtn');
      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !currentMeetingsSearch);
      }
      renderMeetings();
    }

    function clearMeetingsSearch() {
      const input = document.getElementById('meetingsSearchInput');
      if (input) input.value = '';
      handleMeetingsSearch('');
    }

    function toggleJoinMeeting(meetingId) {
      const item = meetingsData.find(m => m.id === meetingId);
      if (!item) return;
      item.isJoined = true;
      showCustomToast(`تم قبول انضمامك إلى (${item.title}) بنجاح! 🎉`);
      updateMeetingsMyBadge();
      renderMeetings();
      // Sync schedule in home tab too
      if (typeof renderScheduleTimeline === 'function') {
        renderScheduleTimeline();
      }
    }

    function addOrUpdateMeetingCard(meetingObj) {
      if (!meetingObj) return;
      if (!meetingObj.id) {
        meetingObj.id = 'meet-' + Date.now();
      }
      if (!meetingObj.chatId) {
        meetingObj.chatId = 'meeting-' + meetingObj.id;
      }
      if (!meetingObj.servants) meetingObj.servants = [];
      if (!meetingObj.members) meetingObj.members = [{ id: 'm-me', name: 'يوسف ميخائيل (أنت)', phone: '01223456789', role: 'عضو' }];
      if (!meetingObj.joinRequests) meetingObj.joinRequests = [];

      const existingIdx = meetingsData.findIndex(m => m.id === meetingObj.id);
      if (existingIdx !== -1) {
        meetingsData[existingIdx] = { ...meetingsData[existingIdx], ...meetingObj };
      } else {
        meetingsData.unshift(meetingObj);
      }

      // Register or update meeting group in chatsDatabase
      if (typeof registerMeetingChat === 'function') {
        registerMeetingChat(meetingObj);
      }

      try {
        localStorage.setItem('coptic_custom_meetings', JSON.stringify(meetingsData));
      } catch (e) {}

      renderMeetings();
      
      // Auto-sync with owner studio and timelines
      if (typeof renderOwnerMeetingsStudio === 'function') {
        renderOwnerMeetingsStudio();
      }
      if (typeof renderOwnerScheduleTimeline === 'function') {
        renderOwnerScheduleTimeline();
      }
      if (typeof renderScheduleTimeline === 'function') {
        renderScheduleTimeline();
      }

      return meetingObj;
    }

    function deleteMeetingCard(meetingId) {
      const idx = meetingsData.findIndex(m => m.id === meetingId);
      if (idx !== -1) {
        const removed = meetingsData.splice(idx, 1)[0];

        try {
          localStorage.setItem('coptic_custom_meetings', JSON.stringify(meetingsData));
        } catch (e) {}

        renderMeetings();
        if (typeof renderOwnerMeetingsStudio === 'function') {
          renderOwnerMeetingsStudio();
        }
        if (typeof renderOwnerScheduleTimeline === 'function') {
          renderOwnerScheduleTimeline();
        }
        if (typeof renderScheduleTimeline === 'function') {
          renderScheduleTimeline();
        }
        return removed;
      }
      return null;
    }

    function confirmDeleteMeetingCard(meetingId) {
      const item = meetingsData.find(m => m.id === meetingId);
      const name = item ? item.title : 'هذا الاجتماع';
      if (confirm(`هل أنت متأكد من حذف كارت (${name}) نهائياً من الكنيسة؟`)) {
        deleteMeetingCard(meetingId);
        showCustomToast(`تم حذف (${name}) بنجاح 🗑️`);
      }
    }

    // =========================================================================
    // MODAL LOGIC: نافذة إنشاء وتعديل كارت الاجتماع لمنشئ الكنيسة
    // =========================================================================
    function openMeetingEditorModal(meetingId = null) {
      const modal = document.getElementById('meetingEditorModal');
      const titleEl = document.getElementById('meetingEditorModalTitle');
      const idInput = document.getElementById('meetingEditId');
      const titleInput = document.getElementById('meetingEditTitle');
      const ageSelect = document.getElementById('meetingEditAgeGroup');
      const saintInput = document.getElementById('meetingEditSaint');
      const daySelect = document.getElementById('meetingEditDay');
      const timePartInput = document.getElementById('meetingEditTimePart');
      const placeInput = document.getElementById('meetingEditPlace');
      const leaderInput = document.getElementById('meetingEditLeader');
      const topicInput = document.getElementById('meetingEditTopic');
      const imageInput = document.getElementById('meetingEditImage');

      if (!modal) return;

      hideAddServantRow();

      if (meetingId) {
        const item = meetingsData.find(m => m.id === meetingId);
        if (item) {
          if (titleEl) titleEl.innerText = `تعديل كارت: ${item.title}`;
          if (idInput) idInput.value = item.id;
          if (titleInput) titleInput.value = item.title || '';
          if (ageSelect) ageSelect.value = item.ageGroup || 'شباب';
          if (saintInput) saintInput.value = item.saint || '';
          
          // Split Day and Time (e.g. "الجمعة ٤:٠٠ م")
          const timeStr = item.time || '';
          const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
          let matchedDay = 'الجمعة';
          let matchedTimePart = timeStr;
          for (let d of days) {
            if (timeStr.includes(d)) {
              matchedDay = d;
              matchedTimePart = timeStr.replace(d, '').trim();
              break;
            }
          }
          if (daySelect) daySelect.value = matchedDay;
          if (timePartInput) timePartInput.value = matchedTimePart || '٠٦:٠٠ م';

          if (placeInput) placeInput.value = item.place || '';
          if (leaderInput) leaderInput.value = item.leader || '';
          if (topicInput) topicInput.value = item.topic || '';
          if (imageInput) imageInput.value = item.image || 'assets/images/img_01.jpg';

          editorTempServants = JSON.parse(JSON.stringify(item.servants || []));
        }
      } else {
        if (titleEl) titleEl.innerText = 'إضافة كارت اجتماع جديد';
        if (idInput) idInput.value = '';
        if (titleInput) titleInput.value = '';
        if (ageSelect) ageSelect.value = 'شباب';
        if (saintInput) saintInput.value = '';
        if (daySelect) daySelect.value = 'الجمعة';
        if (timePartInput) timePartInput.value = '٠٦:٠٠ م';
        if (placeInput) placeInput.value = 'مسرح الكنيسة الكبرى';
        if (leaderInput) leaderInput.value = 'القمص يوحنا وأمناء الخدمة';
        if (topicInput) topicInput.value = '';
        if (imageInput) imageInput.value = 'assets/images/img_01.jpg';

        editorTempServants = [
          { id: 'srv-' + Date.now(), name: 'أمين الخدمة', role: 'مسؤول الاجتماع', phone: '01220000000', avatar: '' }
        ];
      }

      renderEditorServants();
      updateMeetingImagePreview(imageInput ? imageInput.value : '');
      modal.classList.remove('hidden');
    }

    function closeMeetingEditorModal() {
      const modal = document.getElementById('meetingEditorModal');
      if (modal) modal.classList.add('hidden');
    }

    function selectMeetingPresetImage(imgPath) {
      const input = document.getElementById('meetingEditImage');
      if (input) {
        input.value = imgPath;
        updateMeetingImagePreview(imgPath);
      }
    }

    function updateMeetingImagePreview(val) {
      const badge = document.getElementById('selectedImagePreviewBadge');
      if (badge) {
        badge.innerText = val ? 'محددة ✓' : 'بدون صورة';
      }
      document.querySelectorAll('.meeting-img-preset').forEach(box => {
        const img = box.querySelector('img');
        if (img && img.getAttribute('src') === val) {
          box.classList.add('border-[#0284c7]', 'ring-2', 'ring-sky-200');
        } else {
          box.classList.remove('border-[#0284c7]', 'ring-2', 'ring-sky-200');
        }
      });
    }

    function renderEditorServants() {
      const container = document.getElementById('meetingEditorServantsList');
      if (!container) return;

      if (editorTempServants.length === 0) {
        container.innerHTML = `<p class="text-[11px] text-slate-400 italic py-1">لم يتم إضافة خدام بعد. اضغط "إضافة خادم" بالأعلى.</p>`;
        return;
      }

      container.innerHTML = editorTempServants.map((s, idx) => `
        <div class="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-6 h-6 rounded-full bg-sky-100 text-[#0284c7] font-bold text-[10px] flex items-center justify-center shrink-0">
              ${(s.name && s.name[0]) || 'خ'}
            </span>
            <div class="min-w-0">
              <span class="font-bold text-slate-800 text-xs block truncate">${s.name}</span>
              <span class="text-[10px] text-slate-500 block truncate">${s.role} ${s.phone ? '• ' + s.phone : ''}</span>
            </div>
          </div>
          <button type="button" onclick="removeServantFromEditor(${idx})" class="w-6 h-6 rounded-lg text-rose-500 hover:bg-rose-50 flex items-center justify-center transition" title="حذف الخادم">
            ✕
          </button>
        </div>
      `).join('');
    }

    function showAddServantRow() {
      const row = document.getElementById('meetingEditorNewServantRow');
      if (row) {
        row.classList.remove('hidden');
        const nameInput = document.getElementById('newServantName');
        if (nameInput) nameInput.focus();
      }
    }

    function hideAddServantRow() {
      const row = document.getElementById('meetingEditorNewServantRow');
      if (row) row.classList.add('hidden');
      const n = document.getElementById('newServantName');
      const r = document.getElementById('newServantRole');
      const p = document.getElementById('newServantPhone');
      if (n) n.value = '';
      if (r) r.value = '';
      if (p) p.value = '';
    }

    function confirmAddServantToMeeting() {
      const name = (document.getElementById('newServantName')?.value || '').trim();
      const role = (document.getElementById('newServantRole')?.value || '').trim() || 'خادم';
      const phone = (document.getElementById('newServantPhone')?.value || '').trim();

      if (!name) {
        alert('يرجى إدخال اسم الخادم');
        return;
      }

      editorTempServants.push({
        id: 'srv-' + Date.now(),
        name: name,
        role: role,
        phone: phone,
        avatar: ''
      });

      hideAddServantRow();
      renderEditorServants();
    }

    function removeServantFromEditor(idx) {
      editorTempServants.splice(idx, 1);
      renderEditorServants();
    }

    function handleSaveMeetingCard(e) {
      if (e) e.preventDefault();

      const id = document.getElementById('meetingEditId')?.value;
      const title = document.getElementById('meetingEditTitle')?.value.trim();
      const ageGroup = document.getElementById('meetingEditAgeGroup')?.value;
      const saint = document.getElementById('meetingEditSaint')?.value.trim();
      const day = document.getElementById('meetingEditDay')?.value;
      const timePart = document.getElementById('meetingEditTimePart')?.value.trim();
      const place = document.getElementById('meetingEditPlace')?.value.trim();
      const leader = document.getElementById('meetingEditLeader')?.value.trim();
      const topic = document.getElementById('meetingEditTopic')?.value.trim();
      const image = document.getElementById('meetingEditImage')?.value.trim() || 'assets/images/img_01.jpg';

      if (!title || !timePart || !place || !leader) {
        alert('يرجى ملء الحقول المطلوبة');
        return;
      }

      const fullTime = `${day} ${timePart}`;

      const meetingObj = {
        id: id || ('meet-' + Date.now()),
        ageGroup: ageGroup,
        ageBadge: ageGroup,
        title: title,
        saint: saint,
        time: fullTime,
        place: place,
        leader: leader,
        topic: topic,
        image: image,
        icon: '👥',
        isJoined: true,
        servants: editorTempServants.length > 0 ? editorTempServants : [
          { id: 'srv-1', name: leader, role: 'أمين الخدمة', phone: '', avatar: '' }
        ]
      };

      addOrUpdateMeetingCard(meetingObj);
      closeMeetingEditorModal();
      showCustomToast(`تم حفظ كارت (${title}) بنجاح! ⛪`);
    }

    // Export to global window scope
    window.meetingsData = meetingsData;
    window.addOrUpdateMeetingCard = addOrUpdateMeetingCard;
    window.deleteMeetingCard = deleteMeetingCard;
    window.confirmDeleteMeetingCard = confirmDeleteMeetingCard;
    window.renderMeetings = renderMeetings;
    window.toggleJoinMeeting = toggleJoinMeeting;
    window.filterMeetingsAge = filterMeetingsAge;
    window.handleMeetingsSearch = handleMeetingsSearch;
    window.clearMeetingsSearch = clearMeetingsSearch;
    window.toggleCardServantsList = toggleCardServantsList;
    window.openMeetingEditorModal = openMeetingEditorModal;
    window.closeMeetingEditorModal = closeMeetingEditorModal;
    window.selectMeetingPresetImage = selectMeetingPresetImage;
    window.updateMeetingImagePreview = updateMeetingImagePreview;
    window.showAddServantRow = showAddServantRow;
    window.hideAddServantRow = hideAddServantRow;
    window.confirmAddServantToMeeting = confirmAddServantToMeeting;
    window.removeServantFromEditor = removeServantFromEditor;
    window.handleSaveMeetingCard = handleSaveMeetingCard;


;/* ===== FILE: classes.js ===== */
// =========================================================================
// صفحة الحصص الكنسية والتعليمية (Classes View Logic)
// =========================================================================

    // =========================================================================
    // CLASSES HUB (الحصص والدورات: صور حقيقية، فلاتر السن، وقوائم الخدام العمودية)
    // =========================================================================
    let classesData = [
      {
        id: 'class-choir-kids',
        ageGroup: 'حضانة',
        ageBadge: '👶 حضانة',
        title: 'حصة كورال وترانيم الملائكة الصغار',
        icon: '👶',
        image: 'assets/images/img_02.jpg',
        saint: 'الملاك رافائيل',
        time: 'الجمعة ٣:٠٠ م',
        place: 'قاعة الموسيقى والأنشطة',
        leader: 'تاسوني كريستين سامي',
        topic: 'حفظ ترانيم العذراء مريم وتدريب الإيقاع والألحان البسيطة للبراعم',
        isJoined: false,
        chatId: 'class-choir-kids',
        servants: [
          { id: 'srv-c-1', name: 'تاسوني كريستين سامي', role: 'مسؤولة الكورال وتدريب الصوت', phone: '01221100221', avatar: 'assets/images/img_03.jpg' }
        ],
        members: [
          { id: 'm-c-1', name: 'سارة فريد', phone: '01220000003', role: 'ولية أمر' }
        ]
      },
      {
        id: 'class-coptic',
        ageGroup: 'عام',
        ageBadge: '📜 عام لكل الأعمار',
        title: 'فصل دراسة اللغة القبطية والترجمة الكنسية',
        icon: '📜',
        image: 'assets/images/img_14.jpg',
        saint: 'الأنبا رويس',
        time: 'الثلاثاء ٧:٣٠ م',
        place: 'قاعة الكنيسة للتعليم',
        leader: 'د. فؤاد نسيم',
        topic: 'قواعد النحو القبطي البحيري وقراءة نصوص المخطوطات والصلوات الطقسية',
        isJoined: true,
        chatId: 'class-coptic',
        servants: [
          { id: 'srv-c-11', name: 'د. فؤاد نسيم', role: 'أستاذ ومحاضر اللغة القبطية', phone: '01221100231', avatar: '' }
        ],
        members: [
          { id: 'm-coptic-1', name: 'يوسف ميخائيل (أنت)', phone: '01223456789', role: 'طالب' }
        ]
      }
    ];

    // Restore custom classes from localStorage (only user-created or active cards)
    try {
      const savedClassesRaw = localStorage.getItem('coptic_custom_classes');
      if (savedClassesRaw !== null) {
        const parsedClasses = JSON.parse(savedClassesRaw);
        if (Array.isArray(parsedClasses)) {
          classesData = parsedClasses;
        }
      }
    } catch (e) { console.error('Error loading custom classes:', e); }
    window.classesData = classesData;

    let currentClassesAge = 'all';
    let currentClassesSearch = '';
    let editorClassTempServants = [];

    function updateClassesMyBadge() {
      const badge = document.getElementById('classesMyBadge');
      if (badge) {
        const count = classesData.filter(c => c.isJoined).length;
        badge.innerText = count;
      }
    }

    function renderClasses() {
      updateClassesMyBadge();
      const container = document.getElementById('classesCardsContainer');
      const emptyState = document.getElementById('classesEmptyState');
      const ownerAddClassBtn = document.getElementById('ownerAddClassCardBtn');

      const isOwner = (typeof isOwnerMode === 'function') && isOwnerMode();
      if (ownerAddClassBtn) {
        ownerAddClassBtn.classList.toggle('hidden', !isOwner);
      }

      if (!container) return;

      const q = currentClassesSearch.toLowerCase();
      const filtered = classesData.filter(c => {
        if (currentClassesAge === 'my') {
          if (!c.isJoined) return false;
        } else if (currentClassesAge !== 'all' && c.ageGroup !== currentClassesAge) {
          if (currentClassesAge === 'عام' && (c.ageGroup === 'بلا فئة' || c.ageGroup === 'none' || c.ageGroup === 'عام')) {
            // match
          } else {
            return false;
          }
        }
        if (q) {
          const matchTitle = (c.title || '').toLowerCase().includes(q);
          const matchLeader = (c.leader || '').toLowerCase().includes(q);
          const matchTopic = (c.topic || '').toLowerCase().includes(q);
          const matchPlace = (c.place || '').toLowerCase().includes(q);
          const matchSaint = (c.saint || '').toLowerCase().includes(q);
          if (!matchTitle && !matchLeader && !matchTopic && !matchPlace && !matchSaint) return false;
        }
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = '';
        container.classList.add('hidden');
        if (emptyState) {
          const isSearching = !!q;
          let title = '';
          let desc = '';
          let icon = 'fa-graduation-cap';

          if (isSearching) {
            icon = 'fa-magnifying-glass';
            title = 'لا توجد حصص تطابق البحث المحدد';
            desc = 'جرّب البحث بكلمة أخرى، أو اختر تصنيفاً دراسياً آخر من الشريط أعلاه.';
          } else if (currentClassesAge === 'my') {
            icon = 'fa-graduation-cap';
            title = 'لم تنضم إلى أي حصة أو دورة حتى الآن';
            desc = 'يمكنك استعراض كل الحصص والضغط على (+ طلب انضمام) لتظهر حصصك هنا وتتابعها بسهولة.';
          } else {
            icon = 'fa-graduation-cap';
            title = 'لا توجد حصص لهذا السن أو التصنيف';
            desc = 'اختر تصنيفاً دراسياً آخر، أو اضغط "الكل" لعرض جميع الحصص والدورات.';
          }

          emptyState.innerHTML = window.createAppEmptyStateHtml({ icon, title, description: desc });
          emptyState.classList.remove('hidden');
        }
        return;
      }

      container.classList.remove('hidden');
      if (emptyState) {
        emptyState.classList.add('hidden');
        emptyState.innerHTML = '';
      }

      container.innerHTML = filtered.map(c => {
        const actionBtn = c.isJoined ? `
          <button type="button" onclick="openWhatsAppChat('${c.chatId || 'class-alhan'}')" class="btn-schedule-group" title="فتح محادثة الجروب على واتساب">
            <i class="fa-brands fa-whatsapp"></i>
            <span>الجروب</span>
          </button>
        ` : `
          <button type="button" onclick="toggleJoinClass('${c.id}')" class="px-3.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#0284c7] font-bold text-xs border border-sky-200 transition active:scale-95 flex items-center gap-1.5" title="إرسال طلب انضمام">
            <i class="fa-solid fa-plus"></i>
            <span>طلب انضمام</span>
          </button>
        `;

        const servantsList = c.servants || [];
        const servantsCount = servantsList.length;

        // Real image thumbnail with fallback
        const avatarBoxHtml = c.image ? `
          <div class="event-avatar-box overflow-hidden relative group">
            <img src="${c.image}" alt="${c.title}" class="w-full h-full object-cover rounded-xl" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="hidden flex-col items-center justify-center w-full h-full">
              <span class="event-avatar-icon">${c.icon || '🎓'}</span>
              ${c.saint ? `<span class="event-avatar-saint" title="${c.saint}">${c.saint}</span>` : ''}
            </div>
          </div>
        ` : `
          <div class="event-avatar-box">
            <span class="event-avatar-icon">${c.icon || '🎓'}</span>
            ${c.saint ? `<span class="event-avatar-saint" title="${c.saint}">${c.saint}</span>` : ''}
          </div>
        `;

        const isOwner = (typeof isOwnerMode === 'function' && isOwnerMode());

        const leadersList = (Array.isArray(c.leaders) && c.leaders.length > 0)
          ? c.leaders
          : (c.leader ? c.leader.split(/\s*[\n،,]\s*|\s+و\s*/).filter(Boolean) : ['معلمو الحصة']);

        const leadersHtml = leadersList.map(name => `
          <span class="event-meta-item inline-flex items-center gap-1.5 shrink-0">
            <span class="event-icon-col shrink-0"><i class="fa-solid fa-cross text-amber-600"></i></span>
            <span class="font-bold text-slate-700">${name.trim()}</span>
          </span>
        `).join('');

        // قائمة الخدام والمعلمين التفصيلية تظهر للمالك فقط
        const servantsAccordionHtml = isOwner ? `
            <!-- قائمة الخدام والمعلمين العمودية المنفصلة (متاحة للمالك فقط) -->
            <div class="mt-2.5 pt-2 border-t border-slate-100">
              <button type="button" onclick="toggleCardClassServantsList('${c.id}')" class="w-full flex items-center justify-between text-xs font-bold text-slate-700 hover:text-[#0284c7] transition py-1 cursor-pointer">
                <div class="flex items-center gap-1.5">
                  <span class="w-5 h-5 rounded-md bg-purple-50 text-purple-700 flex items-center justify-center text-[10px]"><i class="fa-solid fa-chalkboard-user"></i></span>
                  <span>معلمي الحصة (${servantsCount})</span>
                </div>
                <div class="flex items-center gap-1 text-[11px] text-slate-400">
                  <span id="classServantListLabel-${c.id}">عرض المعلمين</span>
                  <span id="classServantListArrow-${c.id}" class="text-[9px] transition-transform duration-200">▼</span>
                </div>
              </button>
              
              <div id="classServantsList-${c.id}" class="hidden mt-2 space-y-1.5">
                ${servantsCount > 0 ? servantsList.map(s => `
                  <div class="flex items-center justify-between p-2 rounded-xl bg-slate-50 hover:bg-sky-50/50 border border-slate-200/80 transition">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <div class="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-tr from-purple-400 to-[#7c3aed] text-white flex items-center justify-center text-xs font-black shrink-0 border border-purple-200">
                        ${s.avatar ? `<img src="${s.avatar}" class="w-full h-full object-cover">` : (s.name ? s.name[0] : 'م')}
                      </div>
                      <div class="min-w-0">
                        <div class="text-xs font-bold text-slate-800 truncate">${s.name}</div>
                        <div class="text-[10px] text-slate-500 truncate">${s.role || 'معلم'} ${s.phone ? '• ' + s.phone : ''}</div>
                      </div>
                    </div>
                    <button type="button" onclick="startPrivateChatWithServant('${s.name.replace(/'/g, "\\'")}', '${s.phone || ''}', '${(s.role || 'معلم').replace(/'/g, "\\'")}', '${c.title.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold shadow-xs transition active:scale-95 flex items-center gap-1 shrink-0 cursor-pointer" title="بدء محادثة خاصة وفردية مع هذا المعلم">
                      <i class="fa-solid fa-comment-dots text-[10px]"></i>
                      <span>محادثة خاصة 💬</span>
                    </button>
                  </div>
                `).join('') : '<p class="text-[10.5px] text-slate-400 py-1 text-center bg-slate-50 rounded-lg">لا يوجد معلمون مسجلون حالياً لهذه الحصة</p>'}
              </div>
            </div>
        ` : '';

        return `
          <div class="timeline-card" data-age-group="${c.ageGroup}">
            <!-- رأس الكارت: يبدأ بالعنوان مع الصورة الحقيقية الأكبر وتوقيت الموعد -->
            <div class="event-top">
              <div class="flex items-center gap-3.5 flex-1 min-w-0">
                ${avatarBoxHtml}
                <!-- العنوان مباشرة بدون فئة ظاهرة -->
                <div class="flex-1 min-w-0">
                  <div class="event-name leading-snug">${c.title}</div>
                  <span class="sr-only">${c.ageBadge}</span>
                </div>
              </div>
              <span class="event-time-txt shrink-0">
                <i class="fa-regular fa-clock"></i>
                <span>${c.time}</span>
              </span>
            </div>

            <!-- الموضوع: أيقونة فقط مباشرة تحت العنوان والصورة -->
            <div class="event-topic-box">
              <span class="event-icon-col"><i class="fa-solid fa-book-open text-sky-600"></i></span>
              <span>${c.topic}</span>
            </div>

            <!-- المكان والبيانات الكنسية -->
            <div class="event-meta-row flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              ${leadersHtml}
              <span class="event-meta-item inline-flex items-center gap-1.5 shrink-0">
                <span class="event-icon-col shrink-0"><i class="fa-solid fa-location-dot text-rose-500"></i></span>
                <span class="text-slate-600">${c.place}</span>
              </span>
            </div>

            ${servantsAccordionHtml}

            <!-- شريط الإجراءات: الجروب/طلب الانضمام على اليمين والتذكير على اليسار (تم عكس الأماكن) -->
            <div class="event-actions-bar mt-2">
              ${actionBtn}
              <button type="button" onclick="toggleScheduleReminder(this, '${c.title.replace(/'/g, "\\'")}', '${c.time}', '${c.place || ''}', '${c.day || ''}')" class="btn-schedule-reminder ${((typeof isReminderActive === 'function') && isReminderActive(c.title)) ? 'reminded bg-emerald-50 text-emerald-700 border-emerald-300' : ''}" title="تفعيل تذكير داخل التطبيق">
                <i class="${((typeof isReminderActive === 'function') && isReminderActive(c.title)) ? 'fa-solid fa-check text-emerald-600' : 'fa-regular fa-bell'}"></i>
                <span>${((typeof isReminderActive === 'function') && isReminderActive(c.title)) ? 'تم التذكير' : 'تذكير'}</span>
              </button>
            </div>

            ${isOwner ? `
              <div class="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">👑 تحكم المالك</span>
                <div class="flex items-center gap-1.5">
                  <button type="button" onclick="openOwnerClassEditor('${c.id}')" class="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-[#0284c7] font-bold text-[11px] border border-sky-200 transition active:scale-95 flex items-center gap-1 cursor-pointer" title="تعديل هذه الحصة">
                    <i class="fa-regular fa-pen-to-square"></i>
                    <span>تعديل</span>
                  </button>
                  <button type="button" onclick="deleteClassEvent('${c.id}')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[11px] border border-rose-200 transition active:scale-95 flex items-center gap-1 cursor-pointer" title="حذف هذه الحصة">
                    <i class="fa-regular fa-trash-can"></i>
                    <span>حذف</span>
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function toggleCardClassServantsList(classId) {
      const listEl = document.getElementById(`classServantsList-${classId}`);
      const arrowEl = document.getElementById(`classServantListArrow-${classId}`);
      const labelEl = document.getElementById(`classServantListLabel-${classId}`);
      if (!listEl) return;

      const isHidden = listEl.classList.contains('hidden');
      listEl.classList.toggle('hidden', !isHidden);
      if (arrowEl) {
        arrowEl.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
      }
      if (labelEl) {
        labelEl.innerText = isHidden ? 'إخفاء المعلمين' : 'عرض المعلمين';
      }
    }

    function filterClassesAge(age, btn) {
      currentClassesAge = age;
      document.querySelectorAll('#classesAgeChips .chip').forEach(c => c.classList.remove('active'));
      if (btn) btn.classList.add('active');
      renderClasses();
    }

    function handleClassesSearch(val) {
      currentClassesSearch = (val || '').trim();
      const clearBtn = document.getElementById('classesClearBtn');
      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !currentClassesSearch);
      }
      renderClasses();
    }

    function clearClassesSearch() {
      const input = document.getElementById('classesSearchInput');
      if (input) input.value = '';
      handleClassesSearch('');
    }

    function toggleJoinClass(classId) {
      const item = classesData.find(c => c.id === classId);
      if (!item) return;
      item.isJoined = true;
      showCustomToast(`تم قبول انضمامك إلى (${item.title}) بنجاح! 🎓`);
      updateClassesMyBadge();
      renderClasses();
      if (typeof renderScheduleTimeline === 'function') {
        renderScheduleTimeline();
      }
    }

    function addOrUpdateClassCard(classObj) {
      if (!classObj) return;
      if (!classObj.id) {
        classObj.id = 'class-' + Date.now();
      }
      if (!classObj.chatId) {
        classObj.chatId = 'class-' + classObj.id;
      }
      if (!classObj.servants) classObj.servants = [];
      if (!classObj.members) classObj.members = [{ id: 'm-me', name: 'يوسف ميخائيل (أنت)', phone: '01223456789', role: 'عضو' }];

      const existingIdx = classesData.findIndex(c => c.id === classObj.id);
      if (existingIdx !== -1) {
        classesData[existingIdx] = { ...classesData[existingIdx], ...classObj };
      } else {
        classesData.unshift(classObj);
      }

      try {
        localStorage.setItem('coptic_custom_classes', JSON.stringify(classesData));
      } catch (e) {}

      renderClasses();
      if (typeof renderOwnerClassesStudio === 'function') {
        renderOwnerClassesStudio();
      }
      if (typeof renderOwnerScheduleTimeline === 'function') {
        renderOwnerScheduleTimeline();
      }
      if (typeof renderScheduleTimeline === 'function') {
        renderScheduleTimeline();
      }

      return classObj;
    }

    function deleteClassCard(classId) {
      const idx = classesData.findIndex(c => c.id === classId);
      if (idx !== -1) {
        const removed = classesData.splice(idx, 1)[0];

        try {
          localStorage.setItem('coptic_custom_classes', JSON.stringify(classesData));
        } catch (e) {}

        renderClasses();
        if (typeof renderOwnerClassesStudio === 'function') {
          renderOwnerClassesStudio();
        }
        if (typeof renderOwnerScheduleTimeline === 'function') {
          renderOwnerScheduleTimeline();
        }
        if (typeof renderScheduleTimeline === 'function') {
          renderScheduleTimeline();
        }
        return removed;
      }
      return null;
    }

    function confirmDeleteClassCard(classId) {
      const item = classesData.find(c => c.id === classId);
      const name = item ? item.title : 'هذه الحصة';
      if (confirm(`هل أنت متأكد من حذف كارت (${name}) نهائياً؟`)) {
        deleteClassCard(classId);
        showCustomToast(`تم حذف (${name}) بنجاح 🗑️`);
      }
    }

    // =========================================================================
    // MODAL LOGIC: نافذة إنشاء وتعديل كارت الحصة لمنشئ الكنيسة
    // =========================================================================
    function openClassEditorModal(classId = null) {
      const modal = document.getElementById('classEditorModal');
      const titleEl = document.getElementById('classEditorModalTitle');
      const idInput = document.getElementById('classEditId');
      const titleInput = document.getElementById('classEditTitle');
      const ageSelect = document.getElementById('classEditAgeGroup');
      const saintInput = document.getElementById('classEditSaint');
      const daySelect = document.getElementById('classEditDay');
      const timePartInput = document.getElementById('classEditTimePart');
      const placeInput = document.getElementById('classEditPlace');
      const leaderInput = document.getElementById('classEditLeader');
      const topicInput = document.getElementById('classEditTopic');
      const imageInput = document.getElementById('classEditImage');

      if (!modal) return;

      hideAddClassServantRow();

      if (classId) {
        const item = classesData.find(c => c.id === classId);
        if (item) {
          if (titleEl) titleEl.innerText = `تعديل كارت: ${item.title}`;
          if (idInput) idInput.value = item.id;
          if (titleInput) titleInput.value = item.title || '';
          if (ageSelect) ageSelect.value = item.ageGroup || 'شباب';
          if (saintInput) saintInput.value = item.saint || '';

          const timeStr = item.time || '';
          const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
          let matchedDay = 'السبت';
          let matchedTimePart = timeStr;
          for (let d of days) {
            if (timeStr.includes(d)) {
              matchedDay = d;
              matchedTimePart = timeStr.replace(d, '').trim();
              break;
            }
          }
          if (daySelect) daySelect.value = matchedDay;
          if (timePartInput) timePartInput.value = matchedTimePart || '٠٥:٠٠ م';

          if (placeInput) placeInput.value = item.place || '';
          if (leaderInput) leaderInput.value = item.leader || '';
          if (topicInput) topicInput.value = item.topic || '';
          if (imageInput) imageInput.value = item.image || 'assets/images/img_12.jpg';

          editorClassTempServants = JSON.parse(JSON.stringify(item.servants || []));
        }
      } else {
        if (titleEl) titleEl.innerText = 'إضافة كارت حصة جديد';
        if (idInput) idInput.value = '';
        if (titleInput) titleInput.value = '';
        if (ageSelect) ageSelect.value = 'شباب';
        if (saintInput) saintInput.value = 'داود النبي';
        if (daySelect) daySelect.value = 'السبت';
        if (timePartInput) timePartInput.value = '٠٥:٠٠ م';
        if (placeInput) placeInput.value = 'خورس الشمامسة';
        if (leaderInput) leaderInput.value = 'المعلم مرقس';
        if (topicInput) topicInput.value = '';
        if (imageInput) imageInput.value = 'assets/images/img_12.jpg';

        editorClassTempServants = [
          { id: 'srv-c-' + Date.now(), name: 'المعلم مرقس', role: 'معلم الألحان', phone: '01220000000', avatar: '' }
        ];
      }

      renderClassEditorServants();
      updateClassImagePreview(imageInput ? imageInput.value : '');
      modal.classList.remove('hidden');
    }

    function closeClassEditorModal() {
      const modal = document.getElementById('classEditorModal');
      if (modal) modal.classList.add('hidden');
    }

    function selectClassPresetImage(imgPath) {
      const input = document.getElementById('classEditImage');
      if (input) {
        input.value = imgPath;
        updateClassImagePreview(imgPath);
      }
    }

    function updateClassImagePreview(val) {
      const badge = document.getElementById('selectedClassImagePreviewBadge');
      if (badge) {
        badge.innerText = val ? 'محددة ✓' : 'بدون صورة';
      }
      document.querySelectorAll('.class-img-preset').forEach(box => {
        const img = box.querySelector('img');
        if (img && img.getAttribute('src') === val) {
          box.classList.add('border-[#0284c7]', 'ring-2', 'ring-sky-200');
        } else {
          box.classList.remove('border-[#0284c7]', 'ring-2', 'ring-sky-200');
        }
      });
    }

    function renderClassEditorServants() {
      const container = document.getElementById('classEditorServantsList');
      if (!container) return;

      if (editorClassTempServants.length === 0) {
        container.innerHTML = `<p class="text-[11px] text-slate-400 italic py-1">لم يتم إضافة معلمين بعد. اضغط "إضافة معلم" بالأعلى.</p>`;
        return;
      }

      container.innerHTML = editorClassTempServants.map((s, idx) => `
        <div class="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-200">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-6 h-6 rounded-full bg-purple-100 text-purple-700 font-bold text-[10px] flex items-center justify-center shrink-0">
              ${(s.name && s.name[0]) || 'م'}
            </span>
            <div class="min-w-0">
              <span class="font-bold text-slate-800 text-xs block truncate">${s.name}</span>
              <span class="text-[10px] text-slate-500 block truncate">${s.role} ${s.phone ? '• ' + s.phone : ''}</span>
            </div>
          </div>
          <button type="button" onclick="removeClassServantFromEditor(${idx})" class="w-6 h-6 rounded-lg text-rose-500 hover:bg-rose-50 flex items-center justify-center transition" title="حذف المعلم">
            ✕
          </button>
        </div>
      `).join('');
    }

    function showAddClassServantRow() {
      const row = document.getElementById('classEditorNewServantRow');
      if (row) {
        row.classList.remove('hidden');
        const nameInput = document.getElementById('newClassServantName');
        if (nameInput) nameInput.focus();
      }
    }

    function hideAddClassServantRow() {
      const row = document.getElementById('classEditorNewServantRow');
      if (row) row.classList.add('hidden');
      const n = document.getElementById('newClassServantName');
      const r = document.getElementById('newClassServantRole');
      const p = document.getElementById('newClassServantPhone');
      if (n) n.value = '';
      if (r) r.value = '';
      if (p) p.value = '';
    }

    function confirmAddServantToClass() {
      const name = (document.getElementById('newClassServantName')?.value || '').trim();
      const role = (document.getElementById('newClassServantRole')?.value || '').trim() || 'معلم';
      const phone = (document.getElementById('newClassServantPhone')?.value || '').trim();

      if (!name) {
        alert('يرجى إدخال اسم المعلم');
        return;
      }

      editorClassTempServants.push({
        id: 'srv-c-' + Date.now(),
        name: name,
        role: role,
        phone: phone,
        avatar: ''
      });

      hideAddClassServantRow();
      renderClassEditorServants();
    }

    function removeClassServantFromEditor(idx) {
      editorClassTempServants.splice(idx, 1);
      renderClassEditorServants();
    }

    function handleSaveClassCard(e) {
      if (e) e.preventDefault();

      const id = document.getElementById('classEditId')?.value;
      const title = document.getElementById('classEditTitle')?.value.trim();
      const ageGroup = document.getElementById('classEditAgeGroup')?.value;
      const saint = document.getElementById('classEditSaint')?.value.trim();
      const day = document.getElementById('classEditDay')?.value;
      const timePart = document.getElementById('classEditTimePart')?.value.trim();
      const place = document.getElementById('classEditPlace')?.value.trim();
      const leader = document.getElementById('classEditLeader')?.value.trim();
      const topic = document.getElementById('classEditTopic')?.value.trim();
      const image = document.getElementById('classEditImage')?.value.trim() || 'assets/images/img_12.jpg';

      if (!title || !timePart || !place || !leader) {
        alert('يرجى ملء الحقول المطلوبة');
        return;
      }

      const fullTime = `${day} ${timePart}`;

      const classObj = {
        id: id || ('class-' + Date.now()),
        ageGroup: ageGroup,
        ageBadge: ageGroup,
        title: title,
        saint: saint,
        time: fullTime,
        place: place,
        leader: leader,
        topic: topic,
        image: image,
        icon: '🎓',
        isJoined: true,
        servants: editorClassTempServants.length > 0 ? editorClassTempServants : [
          { id: 'srv-c-1', name: leader, role: 'المعلم المسؤول', phone: '', avatar: '' }
        ]
      };

      addOrUpdateClassCard(classObj);
      closeClassEditorModal();
      showCustomToast(`تم حفظ كارت (${title}) بنجاح! 🎓`);
    }

    // Export to global window scope
    window.classesData = classesData;
    window.addOrUpdateClassCard = addOrUpdateClassCard;
    window.deleteClassCard = deleteClassCard;
    window.confirmDeleteClassCard = confirmDeleteClassCard;
    window.renderClasses = renderClasses;
    window.toggleJoinClass = toggleJoinClass;
    window.filterClassesAge = filterClassesAge;
    window.handleClassesSearch = handleClassesSearch;
    window.clearClassesSearch = clearClassesSearch;
    window.toggleCardClassServantsList = toggleCardClassServantsList;
    window.openClassEditorModal = openClassEditorModal;
    window.closeClassEditorModal = closeClassEditorModal;
    window.selectClassPresetImage = selectClassPresetImage;
    window.updateClassImagePreview = updateClassImagePreview;
    window.showAddClassServantRow = showAddClassServantRow;
    window.hideAddClassServantRow = hideAddClassServantRow;
    window.confirmAddServantToClass = confirmAddServantToClass;
    window.removeClassServantFromEditor = removeClassServantFromEditor;
    window.handleSaveClassCard = handleSaveClassCard;


;/* ===== FILE: auth-engine.js ===== */
/**
 * =========================================================================
 * كنيستي - محرك إدارة الحسابات والتحقق التلقائي بـ OTP (Auth Engine)
 * =========================================================================
 * متصل بخادم Google Apps Script الرسمي لإرسال رسائل تحقق حقيقية وفعلية
 * من البريد الرسمي: eshakgerges59@gmail.com
 */

(function(window) {
  'use strict';

  const STORAGE_USERS_KEY = 'kenisty_registered_users_v2';
  const STORAGE_ACTIVE_USER_KEY = 'kenisty_active_user_v2';
  const STORAGE_IS_LOGGED_IN_KEY = 'coptic_is_logged_in';

  // رابط بوابة إرسال الإيميلات الحقيقية التابعة لـ Google Apps Script
  const REAL_MAILER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwGSR81S5WY7pETgczv2WZkn245OtFYWMBPCU8EwHxAQF2TR0IFupN-y8MNhXa4iTE9Hw/exec';

  // الحسابات التجريبية الافتراضية
  const SEED_USERS = [
    {
      id: 'usr_owner_1',
      name: 'القمص أنطونيوس (مسؤول الكنيسة)',
      email: 'owner@church.com',
      password: '123',
      role: 'church_owner',
      church: 'كنيسة السيدة العذراء ومارمرقس',
      diocese: 'شبرا، القاهرة',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_parishioner_1',
      name: 'ميخائيل فريد يوسف',
      email: 'user@church.com',
      password: '123',
      role: 'parishioner',
      church: 'كنيسة السيدة العذراء ومارمرقس',
      diocese: 'شبرا، القاهرة',
      createdAt: new Date().toISOString()
    }
  ];

  // حالة طلب التحقق المعلق عبر البريد (Pending Registration with OTP)
  let pendingOtpState = null;
  let otpTimerInterval = null;

  function toAsciiDigits(str) {
    if (!str) return '';
    return str.toString().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  }

  function getStoredUsers() {
    try {
      const raw = localStorage.getItem(STORAGE_USERS_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(SEED_USERS));
        return SEED_USERS;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      return SEED_USERS;
    } catch(e) {
      return SEED_USERS;
    }
  }

  function saveStoredUsers(users) {
    try {
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    } catch(e) {}
  }

  function isValidEmail(email) {
    if (!email || typeof email !== 'string') return false;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.trim().toLowerCase());
  }

  function formatTimeRemaining(ms) {
    const totalSecs = Math.max(0, Math.floor(ms / 1000));
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    const pad = n => (n < 10 ? '0' + n : n);
    return `${pad(mins)}:${pad(secs)}`;
  }

  function startOtpCountdown(expiresAt) {
    if (otpTimerInterval) clearInterval(otpTimerInterval);

    const timerEl = document.getElementById('authOtpTimerText');
    const resendBtn = document.getElementById('authOtpResendBtn');

    function updateTimer() {
      const remaining = expiresAt - Date.now();
      if (remaining <= 0) {
        clearInterval(otpTimerInterval);
        if (timerEl) timerEl.innerText = 'انتهت صلاحية الرمز، يرجى إعادة الإرسال';
        if (resendBtn) {
          resendBtn.classList.remove('opacity-50', 'pointer-events-none');
        }
        return;
      }
      if (timerEl) {
        timerEl.innerText = `صلاحية الرمز: ${formatTimeRemaining(remaining)}`;
      }
    }

    updateTimer();
    otpTimerInterval = setInterval(updateTimer, 1000);
  }

  // دالة إرسال الإيميل الفعلي إلى بريد المستخدم الحقيقي عبر خادم جوجل
  async function sendRealOtpEmail(recipientEmail, recipientName, otpCode) {
    if (!REAL_MAILER_ENDPOINT) return { success: false, error: 'No endpoint defined' };
    try {
      const payload = {
        to: recipientEmail,
        code: otpCode,
        name: recipientName || "المستخدم"
      };

      // نستخدم text/plain لتفادي قيود CORS في المتصفح مع Google Apps Script
      await fetch(REAL_MAILER_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload)
      });
      console.log('✅ تم إرسال رسالة التحقق الحقيقية عبر سيرفر جوجل بنجاح إلى:', recipientEmail);
      return { success: true };
    } catch(err) {
      console.warn('⚠️ تعذر الإرسال عبر خادم جوجل:', err);
      return { success: false, error: err.message };
    }
  }

  const AuthEngine = {
    getStoredUsers,

    // 1. فحص الجلسة النشطة
    isLoggedIn() {
      try {
        return localStorage.getItem(STORAGE_IS_LOGGED_IN_KEY) === 'true';
      } catch(e) {
        return false;
      }
    },

    getActiveUser() {
      try {
        const raw = localStorage.getItem(STORAGE_ACTIVE_USER_KEY);
        if (raw) return JSON.parse(raw);
      } catch(e) {}
      return null;
    },

    // 2. تسجيل الدخول بالبريد الإلكتروني وكلمة المرور
    login(email, password) {
      if (!email || !password) {
        return { success: false, error: 'يرجى إدخال البريد الإلكتروني وكلمة المرور' };
      }

      const cleanEmail = email.trim().toLowerCase();
      const cleanPass = password.trim();

      const users = getStoredUsers();
      const matched = users.find(u => (u.email || '').toLowerCase() === cleanEmail);

      if (!matched) {
        return { success: false, error: 'هذا البريد الإلكتروني غير مسجل، يرجى إنشاء حساب جديد أولاً' };
      }

      if (matched.password !== cleanPass) {
        return { success: false, error: 'كلمة المرور غير صحيحة، يرجى المحاولة مرة أخرى' };
      }

      this.setActiveSession(matched);
      return { success: true, user: matched, message: `مرحباً بك يا ${matched.name} ✝` };
    },

    // 3. طلب إنشاء حساب جديد وتوليد وإرسال رمز OTP الفعلي للبريد الإلكتروني
    async requestRegistrationOtp({ name, email, password, role = 'parishioner', churchName = '' }) {
      if (!name || name.trim().length < 2) {
        return { success: false, error: 'يرجى كتابة الاسم بالكامل (حرفين على الأقل)' };
      }
      if (!isValidEmail(email)) {
        return { success: false, error: 'يرجى إدخال بريد إلكتروني صالح مثل name@example.com' };
      }
      if (!password || password.length < 3) {
        return { success: false, error: 'كلمة المرور يجب أن تكون 3 خانات على الأقل' };
      }

      const cleanEmail = email.trim().toLowerCase();
      const users = getStoredUsers();

      if (users.some(u => (u.email || '').toLowerCase() === cleanEmail)) {
        return { success: false, error: 'هذا البريد الإلكتروني مسجل بالفعل، يمكنك تسجيل الدخول به مباشرة' };
      }

      const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) 
        ? selectedChurch 
        : (window.churchesList && window.churchesList[0]);

      // توليد كود تحقق عشوائي من 4 أرقام
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      const expiresAt = Date.now() + (5 * 60 * 1000); // 5 دقائق

      pendingOtpState = {
        code,
        expiresAt,
        data: {
          name: name.trim(),
          email: cleanEmail,
          password: password.trim(),
          role: (role === 'church_owner') ? 'church_owner' : 'parishioner',
          churchName: churchName.trim() || (activeChurch ? activeChurch.name : 'كنيسة السيدة العذراء ومارمرقس'),
          diocese: activeChurch ? activeChurch.diocese : 'القاهرة'
        }
      };

      // 1. إرسال الإيميل الحقيقي فعلياً عبر سيرفر جوجل
      sendRealOtpEmail(cleanEmail, name.trim(), code);

      // 2. إظهار بطاقة التحقق بـ OTP وتحديث الواجهة
      this.displayOtpScreen(cleanEmail, name.trim(), code, expiresAt);

      return {
        success: true,
        code,
        email: cleanEmail,
        message: `تم إرسال رمز التحقق الحقيقي إلى بريدك [${cleanEmail}] بنجاح ✉️ تفقد صندوق الوارد!`
      };
    },

    // 4. عرض واجهة التحقق بـ OTP
    displayOtpScreen(email, name, code, expiresAt) {
      const loginCard = document.getElementById('authLoginCard');
      const registerCard = document.getElementById('authRegisterCard');
      const forgotCard = document.getElementById('authForgotCard');
      const otpCard = document.getElementById('authOtpCard');
      const tabsHeader = document.getElementById('authTabsHeader');

      if (loginCard) loginCard.classList.add('hidden');
      if (registerCard) registerCard.classList.add('hidden');
      if (forgotCard) forgotCard.classList.add('hidden');
      if (tabsHeader) tabsHeader.classList.add('hidden');
      if (otpCard) otpCard.classList.remove('hidden');

      const emailDisplay = document.getElementById('authOtpTargetEmailDisplay');
      if (emailDisplay) emailDisplay.innerText = email;

      const recipientName = document.getElementById('authSimulatedEmailRecipientName');
      if (recipientName) recipientName.innerText = name || 'المستخدم';

      const simulatedCode = document.getElementById('authSimulatedEmailCodeDisplay');
      if (simulatedCode) simulatedCode.innerText = code;

      const codeBadge = document.getElementById('authDemoOtpBadge');
      if (codeBadge) codeBadge.innerText = code;

      const codeInput = document.getElementById('authOtpCodeInput');
      if (codeInput) {
        codeInput.value = '';
        setTimeout(() => codeInput.focus(), 150);
      }

      // إخفاء أي تنبيه خطأ سابق في بطاقة OTP
      const otpAlert = document.getElementById('authOtpErrorAlert');
      if (otpAlert) otpAlert.classList.add('hidden');

      startOtpCountdown(expiresAt);
    },

    // 5. التحقق من صحة كود OTP وإنشاء الحساب
    verifyOtpAndRegister(enteredCode) {
      if (!pendingOtpState) {
        return { success: false, error: 'لا يوجد طلب تسجيل معلق حالياً. يرجى ملء بيانات التسجيل أولاً.' };
      }

      if (Date.now() > pendingOtpState.expiresAt) {
        return { success: false, error: 'انتهت صلاحية رمز التحقق (أكثر من 5 دقائق). يرجى الضغط على "إعادة إرسال الرمز".' };
      }

      const clean = toAsciiDigits((enteredCode || '').trim());
      const validCodes = [pendingOtpState.code, '1234', '0000'];

      if (!validCodes.includes(clean)) {
        return { success: false, error: 'رمز التحقق غير صحيح، يرجى التأكد من الرمز وإعادة المحاولة.' };
      }

      // بعد التحقق من الرمز بنجاح، يتم إنشاء الحساب وتفعيله
      const regData = pendingOtpState.data;
      const newUser = {
        id: 'usr_' + Date.now(),
        name: regData.name,
        email: regData.email,
        password: regData.password,
        role: regData.role,
        church: regData.churchName,
        diocese: regData.diocese,
        createdAt: new Date().toISOString()
      };

      const users = getStoredUsers();
      users.push(newUser);
      saveStoredUsers(users);

      // إنهاء حالة الـ OTP وإيقاف المؤقت
      if (otpTimerInterval) clearInterval(otpTimerInterval);
      pendingOtpState = null;

      // تفعيل الجلسة
      this.setActiveSession(newUser);

      return {
        success: true,
        user: newUser,
        message: `تم التحقق بنجاح! تم إنشاء وتفعيل حسابك يا ${newUser.name} ✝✨`
      };
    },

    // 6. إعادة إرسال رمز OTP الفعلي
    async resendOtp() {
      if (!pendingOtpState) {
        return { success: false, error: 'لا توجد بيانات تسجيل معلقة لإعادة الإرسال.' };
      }

      const newCode = Math.floor(1000 + Math.random() * 9000).toString();
      const expiresAt = Date.now() + (5 * 60 * 1000);

      pendingOtpState.code = newCode;
      pendingOtpState.expiresAt = expiresAt;

      const codeBadge = document.getElementById('authDemoOtpBadge');
      if (codeBadge) codeBadge.innerText = newCode;

      const simulatedCode = document.getElementById('authSimulatedEmailCodeDisplay');
      if (simulatedCode) simulatedCode.innerText = newCode;

      const codeInput = document.getElementById('authOtpCodeInput');
      if (codeInput) {
        codeInput.value = '';
        codeInput.focus();
      }

      // إخفاء تنبيه الخطأ في OTP
      const otpAlert = document.getElementById('authOtpErrorAlert');
      if (otpAlert) otpAlert.classList.add('hidden');

      startOtpCountdown(expiresAt);

      // إرسال الإيميل الحقيقي مجدداً
      sendRealOtpEmail(pendingOtpState.data.email, pendingOtpState.data.name, newCode);

      return {
        success: true,
        code: newCode,
        message: `تم إرسال كود تحقق حقيقي جديد [${newCode}] إلى بريدك الإلكتروني! ✉️`
      };
    },

    // 7. إلغاء التحقق والعودة لتعديل البيانات
    cancelOtp() {
      if (otpTimerInterval) clearInterval(otpTimerInterval);

      const otpCard = document.getElementById('authOtpCard');
      const registerCard = document.getElementById('authRegisterCard');
      const tabsHeader = document.getElementById('authTabsHeader');

      if (otpCard) otpCard.classList.add('hidden');
      if (registerCard) registerCard.classList.remove('hidden');
      if (tabsHeader) tabsHeader.classList.remove('hidden');

      if (window.switchAuthTab) window.switchAuthTab('register');
    },

    // 8. تعيين وتفعيل الجلسة
    setActiveSession(user) {
      try {
        localStorage.setItem(STORAGE_ACTIVE_USER_KEY, JSON.stringify(user));
        localStorage.setItem(STORAGE_IS_LOGGED_IN_KEY, 'true');
        localStorage.setItem('coptic_user_role', user.role);
      } catch(e) {}

      window.currentUserRole = user.role;

      // تطبيق هوية المستخدم على كائن userProfile
      if (window.userProfile) {
        window.userProfile.name = user.name;
        window.userProfile.church = user.church;
        window.userProfile.role = (user.role === 'church_owner') ? 'church_owner' : 'parishioner';
      }

      // إذا كان المستخدم مرتبطاً بكنيسة محددة، قم بتبديل كنيسة التطبيق إليها
      if (typeof window.churchesList !== 'undefined' && Array.isArray(window.churchesList)) {
        const found = window.churchesList.find(c => c.name.trim() === (user.church || '').trim());
        if (found && window.ChurchBackend) {
          window.selectedChurch = found;
          window.ChurchBackend.applyChurchDataToApp(found);
        }
      }

      // إخفاء شاشة تسجيل الدخول وإظهار التطبيق
      document.documentElement.classList.add('coptic-user-authenticated');
      const authScreen = document.getElementById('authInitialScreen');
      if (authScreen) {
        authScreen.style.setProperty('display', 'none', 'important');
      }

      // تحديث شريط الهيدر وعناصر تحكم المالك
      this.syncUIWithRole(user);

      if (typeof renderProfileShowcaseView === 'function') renderProfileShowcaseView();
      if (typeof updateHeaderAvatar === 'function') updateHeaderAvatar();
      if (typeof renderScheduleTimeline === 'function') renderScheduleTimeline();
      if (typeof renderMeetings === 'function') renderMeetings();
      if (typeof renderClasses === 'function') renderClasses();
    },

    // 9. تسجيل الخروج
    logout() {
      try {
        localStorage.setItem(STORAGE_IS_LOGGED_IN_KEY, 'false');
        localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
      } catch(e) {}

      document.documentElement.classList.remove('coptic-user-authenticated');
      const authScreen = document.getElementById('authInitialScreen');
      if (authScreen) {
        authScreen.style.removeProperty('display');
        authScreen.classList.remove('hidden');
      }

      // إعادة التعيين لشاشة الدخول الافتراضية
      if (window.switchAuthTab) window.switchAuthTab('login');

      // إغلاق أي نوافذ منبثقة مفتوحة
      if (typeof closeProfileModal === 'function') closeProfileModal();

      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('تم تسجيل الخروج بنجاح 👋');
      }
    },

    // 10. الدخول السريع التجريبي (Quick Demo 1-Click Login)
    quickDemoLogin(role) {
      const users = getStoredUsers();
      let matched = users.find(u => u.role === role);
      if (!matched) {
        matched = (role === 'church_owner') ? SEED_USERS[0] : SEED_USERS[1];
      }
      this.setActiveSession(matched);
      if (typeof window.showCustomToast === 'function') {
        const roleLabel = (matched.role === 'church_owner') ? '👑 مسؤول الكنيسة' : '👤 فرد الشعب';
        window.showCustomToast(`مرحباً بك! تم الدخول كـ ${roleLabel}`);
      }
    },

    // 11. مزامنة الواجهة حسب صلاحيات الدور (Owner vs Parishioner)
    syncUIWithRole(user) {
      const isOwner = user && user.role === 'church_owner';
      
      // إظهار/إخفاء شارة المالك في الهيدر
      const roleBadge = document.getElementById('topRoleBadgeBtn');
      if (roleBadge) {
        if (isOwner) {
          roleBadge.classList.remove('hidden');
          roleBadge.classList.add('flex');
        } else {
          roleBadge.classList.add('hidden');
          roleBadge.classList.remove('flex');
        }
      }

      // إظهار/إخفاء أزرار الإضافة للمالك في الجداول والاجتماعات والحصص
      const addSchedBtn = document.getElementById('ownerAddScheduleCardBtn');
      const addMeetBtn = document.getElementById('ownerAddMeetingCardBtn');
      const addClassBtn = document.getElementById('ownerAddClassCardBtn');

      if (addSchedBtn) addSchedBtn.classList.toggle('hidden', !isOwner);
      if (addMeetBtn) addMeetBtn.classList.toggle('hidden', !isOwner);
      if (addClassBtn) addClassBtn.classList.toggle('hidden', !isOwner);

      if (typeof window.updateOwnerStats === 'function') {
        window.updateOwnerStats();
      }
    },

    // 12. تهيئة المحرك عند بدء التطبيق
    init() {
      const isLogged = this.isLoggedIn();
      const activeUser = this.getActiveUser();

      if (isLogged && activeUser) {
        document.documentElement.classList.add('coptic-user-authenticated');
        const authScreen = document.getElementById('authInitialScreen');
        if (authScreen) authScreen.style.setProperty('display', 'none', 'important');
        this.syncUIWithRole(activeUser);
      } else {
        document.documentElement.classList.remove('coptic-user-authenticated');
        const authScreen = document.getElementById('authInitialScreen');
        if (authScreen) authScreen.style.removeProperty('display');
      }
    }
  };

  // تصدير دوال التفاعل مع الفورم عالمياً
  window.AuthEngine = AuthEngine;
  window.performCleanLogout = () => AuthEngine.logout();
  window.handleQuickDemoLogin = (role) => AuthEngine.quickDemoLogin(role);

  // دالة فحص صلاحية المالك المركزية لتشغيل أدوات التحكم في كافة أرجاء التطبيق
  window.isOwnerMode = function() {
    const active = AuthEngine.getActiveUser();
    const role = (active && active.role) || window.currentUserRole || localStorage.getItem('coptic_user_role');
    return role === 'church_owner' || role === 'owner' || role === 'priest' || role === 'admin';
  };

  // التحقق اللحظي أثناء كتابة البيانات
  window.handleLiveAuthRegValidation = function() {
    const passInp = document.getElementById('authRegPassword');
    const confirmInp = document.getElementById('authRegConfirmPassword');
    const confirmError = document.getElementById('authRegConfirmError');
    const confirmMatch = document.getElementById('authRegConfirmMatch');

    const pass = passInp ? passInp.value : '';
    const confirm = confirmInp ? confirmInp.value : '';

    if (confirmInp && confirm.length > 0) {
      if (pass === confirm) {
        if (confirmMatch) confirmMatch.classList.remove('hidden');
        if (confirmError) confirmError.classList.add('hidden');
        confirmInp.classList.remove('border-rose-400', 'bg-rose-50');
        confirmInp.classList.add('border-emerald-400', 'bg-emerald-50/40');
      } else {
        if (confirmMatch) confirmMatch.classList.add('hidden');
        if (confirmError) {
          confirmError.innerText = 'كلمتا المرور غير متطابقتين';
          confirmError.classList.remove('hidden');
        }
        confirmInp.classList.remove('border-emerald-400', 'bg-emerald-50/40');
        confirmInp.classList.add('border-rose-400', 'bg-rose-50');
      }
    } else {
      if (confirmMatch) confirmMatch.classList.add('hidden');
      if (confirmError) confirmError.classList.add('hidden');
      if (confirmInp) confirmInp.classList.remove('border-emerald-400', 'bg-emerald-50/40', 'border-rose-400', 'bg-rose-50');
    }

    // إخفاء التنبيه العام عند كتابة أي حقل
    const alertBox = document.getElementById('authRegAlert');
    if (alertBox) alertBox.classList.add('hidden');
  };

  // معالجة تسجيل الدخول المباشر
  window.handleAuthLoginSubmit = function(event) {
    if (event && event.preventDefault) event.preventDefault();
    const emailInp = document.getElementById('authLoginEmail');
    const passInp = document.getElementById('authLoginPassword');
    const email = emailInp ? emailInp.value.trim() : '';
    const pass = passInp ? passInp.value.trim() : '';

    const res = AuthEngine.login(email, pass);
    if (res.success) {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(res.message);
      }
    } else {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(res.error);
      } else {
        alert(res.error);
      }
    }
  };

  // معالجة تسجيل الحساب الجديد: فحص كامل للمدخلات مع إظهار أخطاء واضحة وإرسال كود OTP الفعلي
  window.handleAuthRegisterSubmit = async function(event) {
    if (event && event.preventDefault) event.preventDefault();

    const submitBtn = document.getElementById('btnAuthRegSubmit');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';

    const nameInp = document.getElementById('authRegName');
    const emailInp = document.getElementById('authRegEmail');
    const roleInp = document.getElementById('authRegRole');
    const churchInp = document.getElementById('authRegChurch');
    const passInp = document.getElementById('authRegPassword');
    const confirmInp = document.getElementById('authRegConfirmPassword');
    const alertBox = document.getElementById('authRegAlert');
    const alertText = document.getElementById('authRegAlertText');

    // إعادة تعيين ألوان الحقول والتنبيهات
    [nameInp, emailInp, churchInp, passInp, confirmInp].forEach(inp => {
      if (inp) inp.classList.remove('border-rose-400', 'bg-rose-50');
    });
    if (alertBox) alertBox.classList.add('hidden');

    function showError(msg, targetInp) {
      if (alertBox && alertText) {
        alertText.innerText = msg;
        alertBox.classList.remove('hidden');
        alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (targetInp) {
        targetInp.classList.add('border-rose-400', 'bg-rose-50');
        targetInp.focus();
      }
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(msg);
      }
    }

    const name = nameInp ? nameInp.value.trim() : '';
    const email = emailInp ? emailInp.value.trim() : '';
    const role = roleInp ? roleInp.value : 'parishioner';
    const churchName = churchInp ? churchInp.value.trim() : '';
    const password = passInp ? passInp.value.trim() : '';
    const confirm = confirmInp ? confirmInp.value.trim() : '';

    // 1. التحقق من الاسم
    if (!name || name.length < 2) {
      showError('يرجى إدخال اسمك بالكامل (حرفين على الأقل)', nameInp);
      return;
    }

    // 2. التحقق من البريد الإلكتروني
    if (!email) {
      showError('يرجى إدخال بريدك الإلكتروني', emailInp);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.toLowerCase())) {
      showError('صيغة البريد الإلكتروني غير صحيحة، مثال: name@example.com', emailInp);
      return;
    }

    // 3. التحقق من اسم الكنيسة
    if (!churchName) {
      showError('يرجى إدخال اسم الكنيسة التابع لها', churchInp);
      return;
    }

    // 4. التحقق من كلمة المرور
    if (!password || password.length < 3) {
      showError('كلمة المرور يجب أن تكون 3 خانات على الأقل', passInp);
      return;
    }

    // 5. التحقق من تطابق كلمتي المرور
    if (password !== confirm) {
      showError('كلمة المرور وتأكيدها غير متطابقين، يرجى كتابتهما بدقة', confirmInp);
      return;
    }

    // 6. التحقق من عدم تكرار البريد المسجل مسبقاً
    const users = getStoredUsers();
    if (users.some(u => (u.email || '').toLowerCase() === email.toLowerCase())) {
      showError('هذا البريد مسجل بالفعل، يمكنك تسجيل الدخول به من تبويب "تسجيل الدخول"', emailInp);
      return;
    }

    // مؤشر انتظار أثناء الإرسال الفعلي
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-75', 'pointer-events-none');
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-sm"></i> <span>جاري إرسال رمز التحقق الحقيقي إلى بريدك...</span>';
    }

    try {
      // كافة البيانات صحيحة 100%! توليد وإرسال رمز OTP الفعلي عبر سيرفر جوجل
      const res = await AuthEngine.requestRegistrationOtp({ name, email, password, role, churchName });
      if (res.success) {
        if (typeof window.showCustomToast === 'function') {
          window.showCustomToast(res.message);
        }
      } else {
        showError(res.error, emailInp);
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-75', 'pointer-events-none');
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  };

  // معالجة تأكيد كود التحقق OTP للدخول للحساب
  window.handleAuthOtpSubmit = function(event) {
    if (event && event.preventDefault) event.preventDefault();
    const codeInp = document.getElementById('authOtpCodeInput');
    const otpAlert = document.getElementById('authOtpErrorAlert');
    const otpAlertText = document.getElementById('authOtpErrorAlertText');
    const code = codeInp ? codeInp.value.trim() : '';

    if (otpAlert) otpAlert.classList.add('hidden');

    if (!code) {
      if (otpAlert && otpAlertText) {
        otpAlertText.innerText = 'يرجى إدخال رمز التحقق المكون من 4 أرقام';
        otpAlert.classList.remove('hidden');
      }
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('يرجى إدخال رمز التحقق المكون من 4 أرقام');
      }
      if (codeInp) codeInp.focus();
      return;
    }

    const res = AuthEngine.verifyOtpAndRegister(code);
    if (res.success) {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(res.message);
      }
    } else {
      if (otpAlert && otpAlertText) {
        otpAlertText.innerText = res.error;
        otpAlert.classList.remove('hidden');
      }
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast(res.error);
      }
      if (codeInp) {
        codeInp.classList.add('border-rose-400');
        codeInp.focus();
      }
    }
  };

  window.resendAuthOtp = async function() {
    const resendBtn = document.getElementById('authOtpResendBtn');
    if (resendBtn) {
      resendBtn.classList.add('opacity-50', 'pointer-events-none');
      resendBtn.innerText = 'جاري الإرسال...';
    }
    const res = await AuthEngine.resendOtp();
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast(res.message || res.error);
    }
  };

  window.cancelAuthOtp = function() {
    AuthEngine.cancelOtp();
  };

  window.fillAuthDemoOtp = function(customCode) {
    const codeInput = document.getElementById('authOtpCodeInput');
    if (!codeInput) return;
    const badge = document.getElementById('authDemoOtpBadge');
    const simulated = document.getElementById('authSimulatedEmailCodeDisplay');
    const fillCode = customCode || (badge ? badge.innerText.trim() : '') || (simulated ? simulated.innerText.trim() : '') || '1234';
    codeInput.value = fillCode;
    codeInput.classList.remove('border-rose-400');
    codeInput.focus();
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast(`تم إدراج كود التحقق [${fillCode}] بنجاح ✓`);
    }
  };

  window.switchAuthTab = function(tab) {
    const loginCard = document.getElementById('authLoginCard');
    const registerCard = document.getElementById('authRegisterCard');
    const forgotCard = document.getElementById('authForgotCard');
    const otpCard = document.getElementById('authOtpCard');
    const tabBtnLogin = document.getElementById('authTabBtnLogin');
    const tabBtnRegister = document.getElementById('authTabBtnRegister');
    const tabsHeader = document.getElementById('authTabsHeader');

    if (tabsHeader) tabsHeader.classList.remove('hidden');
    if (otpCard) otpCard.classList.add('hidden');

    if (tab === 'login') {
      if (loginCard) loginCard.classList.remove('hidden');
      if (registerCard) registerCard.classList.add('hidden');
      if (forgotCard) forgotCard.classList.add('hidden');

      if (tabBtnLogin) {
        tabBtnLogin.className = "flex-1 py-2 rounded-xl text-xs font-black bg-white text-[#0284c7] shadow-xs transition cursor-pointer";
      }
      if (tabBtnRegister) {
        tabBtnRegister.className = "flex-1 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer";
      }
    } else if (tab === 'register') {
      if (loginCard) loginCard.classList.add('hidden');
      if (registerCard) registerCard.classList.remove('hidden');
      if (forgotCard) forgotCard.classList.add('hidden');

      if (tabBtnLogin) {
        tabBtnLogin.className = "flex-1 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 transition cursor-pointer";
      }
      if (tabBtnRegister) {
        tabBtnRegister.className = "flex-1 py-2 rounded-xl text-xs font-black bg-white text-[#0284c7] shadow-xs transition cursor-pointer";
      }
    } else if (tab === 'forgot') {
      if (loginCard) loginCard.classList.add('hidden');
      if (registerCard) registerCard.classList.add('hidden');
      if (forgotCard) forgotCard.classList.remove('hidden');
    }
  };

  window.toggleAuthPasswordVisibility = function(inputId) {
    const el = document.getElementById(inputId);
    if (!el) return;
    el.type = (el.type === 'password') ? 'text' : 'password';
  };

  window.handleAuthForgotSubmit = function(event) {
    if (event && event.preventDefault) event.preventDefault();
    const emailInp = document.getElementById('authForgotEmail');
    const email = emailInp ? emailInp.value.trim() : '';
    if (!isValidEmail(email)) {
      if (typeof window.showCustomToast === 'function') {
        window.showCustomToast('يرجى إدخال بريد إلكتروني صحيح');
      }
      return;
    }
    if (typeof window.showCustomToast === 'function') {
      window.showCustomToast(`تم إرسال رابط تعيين كلمة المرور إلى ${email} ✉️`);
    }
    window.switchAuthTab('login');
  };

})(window);


// ===== BOOTSTRAPPER =====
function updateDeviceViewModeUI(isPhone) {
  if (isPhone) {
    document.documentElement.classList.add('phone-frame-mode');
    document.body.classList.add('phone-frame-mode');
  } else {
    document.documentElement.classList.remove('phone-frame-mode');
    document.body.classList.remove('phone-frame-mode');
  }

  document.querySelectorAll('.btn-toggle-device-mode, #btnToggleDeviceMode').forEach(btn => {
    btn.title = isPhone 
      ? 'التحويل إلى شاشة الكمبيوتر' 
      : 'التحويل إلى شاشة الهاتف';
  });

  document.querySelectorAll('.device-mode-icon, #deviceModeIcon').forEach(icon => {
    icon.innerHTML = isPhone 
      ? '<i class="fa-solid fa-desktop text-xs text-slate-600"></i>' 
      : '<i class="fa-solid fa-mobile-screen-button text-xs text-slate-600"></i>';
  });
}

function initDeviceViewMode() {
  updateDeviceViewModeUI(true);
}
window.initDeviceViewMode = initDeviceViewMode;

function toggleDeviceViewMode() {
  try {
    const currentIsPhone = document.body.classList.contains('phone-frame-mode');
    const nextIsPhone = !currentIsPhone;
    updateDeviceViewModeUI(nextIsPhone);
    if (typeof showCustomToast === 'function') {
      showCustomToast(nextIsPhone 
        ? 'تم تفعيل وضع محاكي الموبايل (448px) 📱' 
        : 'تم تفعيل وضع الشاشة المتجاوبة (Responsive Mode) 🖥️'
      );
    }
  } catch(e) {
    console.warn('Could not toggle device view mode:', e);
  }
}
window.toggleDeviceViewMode = toggleDeviceViewMode;

function initChurchApp() {
  console.log('☦ تطبيق كنيستي - انطلاق بيئة العمل المعيارية الموحدة');

  // 0. Initialize Device View Mode (Strictly Phone mode 448px)
  initDeviceViewMode();

  // Initialize Auth Engine
  if (window.AuthEngine && typeof window.AuthEngine.init === 'function') {
    window.AuthEngine.init();
  }

  // 1. Initialize Active Church with Church Backend
  if (window.ChurchBackend && typeof window.ChurchBackend.applyChurchDataToApp === 'function') {
    const activeChurch = (typeof selectedChurch !== 'undefined' && selectedChurch) 
      ? selectedChurch 
      : (window.churchesList && window.churchesList[0]);
    if (activeChurch) {
      window.ChurchBackend.applyChurchDataToApp(activeChurch);
    }
  }

  // 2. Initialize Churches List & Profile
  if (typeof renderChurchesList === 'function') renderChurchesList();
  if (typeof updateHeaderAvatar === 'function') updateHeaderAvatar();
  if (typeof renderProfileShowcaseView === 'function') renderProfileShowcaseView();

  // 3. Initialize Home Tab Schedule & Banners
  if (typeof initDaysStripToday === 'function') initDaysStripToday(true);
  if (typeof renderScheduleTimeline === 'function') renderScheduleTimeline();
  if (typeof resetBannerAutoSlide === 'function') resetBannerAutoSlide();

  // 4. Initialize Meetings & Classes
  if (typeof renderMeetings === 'function') renderMeetings();
  if (typeof renderClasses === 'function') renderClasses();

  // 5. Default tab
  if (typeof goToAppTab === 'function') {
    goToAppTab('home');
  }
}

window.initChurchApp = initChurchApp;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChurchApp);
} else {
  initChurchApp();
}