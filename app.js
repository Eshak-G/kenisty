// =========================================================================
// تطبيق كنيستي - نقطة انطلاق التطبيق الرئيسية (Main Bootstrapper)
// =========================================================================

// Responsive Device View Mode Controller (وضع الشاشة المتجاوبة vs محاكي الموبايل)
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
  console.log('☦ تطبيق كنيستي - انطلاق بيئة العمل المعيارية');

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
