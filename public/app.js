(() => {
  const DEFAULT_COUNTDOWN_SECONDS = 20;
  const LAYOUT_SLOTS = { '1x4': 4, '2x2': 4, '1x3': 3, '1x2': 2, '1x1': 1 };
  const LAYOUT_LABELS = {
    '1x4': '1×4 Vertical Strip • 4 Photos',
    '2x2': '2×2 Grid Collage • 4 Photos',
    '1x3': '3-Shot Polaroid Collage • 3 Photos',
    '1x2': '1×2 Duo Strip • 2 Photos',
    '1x1': '1×1 Single Frame • 1 Photo'
  };
  const RING_CIRCUMFERENCE = 2 * Math.PI * 52; // 326.73

  const FILTER_CSS = {
    normal: 'none',
    bw: 'grayscale(100%) contrast(1.15)',
    vintage: 'sepia(0.45) contrast(1.05) brightness(0.96) saturate(1.15)',
    warm: 'sepia(0.22) saturate(1.3) brightness(1.05)',
    cool: 'hue-rotate(15deg) saturate(1.1) brightness(1.02) contrast(1.04)',
    dreamy: 'brightness(1.08) contrast(0.92) saturate(1.2) blur(0.4px)',
    cyber: 'contrast(1.22) saturate(1.55) hue-rotate(-14deg)',
    golden: 'sepia(0.32) saturate(1.45) brightness(1.08) contrast(1.06)',
    matte: 'contrast(0.86) brightness(1.08) saturate(0.88) sepia(0.14)',
    rose: 'sepia(0.24) saturate(1.32) hue-rotate(-18deg) brightness(1.06)',
    polaroid: 'contrast(0.92) sepia(0.28) brightness(1.06) saturate(1.12)',
    emerald: 'contrast(1.1) saturate(1.18) hue-rotate(38deg) brightness(0.98)'
  };

  // State
  const state = {
    stream: null,
    currentSlot: 0,
    photos: [null, null, null, null], // HTMLImageElement[]
    pendingCaptureDataUrl: null,
    pendingCaptureImg: null,
    templateId: 'rainbow-stars',
    layout: '1x4',
    filter: 'normal',
    mirrored: true,
    timerId: null,
    countdownDuration: DEFAULT_COUNTDOWN_SECONDS,
    secondsLeft: DEFAULT_COUNTDOWN_SECONDS,
    isCounting: false,
    captionEdited: false
  };

  // DOM
  const el = {
    video: document.getElementById('cameraVideo'),
    reviewImg: document.getElementById('reviewImage'),
    captureCanvas: document.getElementById('captureCanvas'),
    stripCanvas: document.getElementById('stripCanvas'),
    cameraOverlayMsg: document.getElementById('cameraOverlayMsg'),
    cameraMsgTitle: document.getElementById('cameraMsgTitle'),
    cameraMsgDesc: document.getElementById('cameraMsgDesc'),
    retryCameraBtn: document.getElementById('retryCameraBtn'),

    countdownOverlay: document.getElementById('countdownOverlay'),
    countdownNumber: document.getElementById('countdownNumber'),
    ringProgress: document.getElementById('ringProgress'),
    flashOverlay: document.getElementById('flashOverlay'),
    reviewBadge: document.getElementById('reviewBadge'),
    reviewSlotNum: document.getElementById('reviewSlotNum'),

    shotBadge: document.getElementById('shotBadge'),
    statusText: document.getElementById('statusText'),
    slotDots: Array.from(document.querySelectorAll('.slot-dot')),

    soundMode: document.getElementById('soundMode'),
    filterPills: document.getElementById('filterPills'),
    mirrorBtn: document.getElementById('mirrorBtn'),

    shootControls: document.getElementById('shootControls'),
    countingControls: document.getElementById('countingControls'),
    reviewControls: document.getElementById('reviewControls'),
    completeControls: document.getElementById('completeControls'),

    startTimerBtn: document.getElementById('startTimerBtn'),
    snapNowBtn: document.getElementById('snapNowBtn'),
    cancelTimerBtn: document.getElementById('cancelTimerBtn'),
    snapEarlyBtn: document.getElementById('snapEarlyBtn'),
    retakeBtn: document.getElementById('retakeBtn'),
    nextSlotBtn: document.getElementById('nextSlotBtn'),
    newTripBtn: document.getElementById('newTripBtn'),
    resetTripBtn: document.getElementById('resetTripBtn'),

    templateGrid: document.getElementById('templateGrid'),
    activeTemplateLabel: document.getElementById('activeTemplateLabel'),
    stripCaption: document.getElementById('stripCaption'),

    downloadBtn: document.getElementById('downloadBtn'),
    saveServerBtn: document.getElementById('saveServerBtn'),
    printBtn: document.getElementById('printBtn'),
    exportHint: document.getElementById('exportHint'),

    openGalleryBtn: document.getElementById('openGalleryBtn'),
    closeGalleryBtn: document.getElementById('closeGalleryBtn'),
    closeGalleryBackdrop: document.getElementById('closeGalleryBackdrop'),
    galleryModal: document.getElementById('galleryModal'),
    galleryGrid: document.getElementById('galleryGrid'),
    galleryCount: document.getElementById('galleryCount'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 3000);
  }

  // Camera Setup
  async function initCamera() {
    el.cameraOverlayMsg.classList.add('hidden');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      el.cameraMsgTitle.textContent = 'Camera Not Supported';
      el.cameraMsgDesc.textContent = 'Your browser does not support webcam capture.';
      el.cameraOverlayMsg.classList.remove('hidden');
      return;
    }

    try {
      if (state.stream) {
        state.stream.getTracks().forEach((t) => t.stop());
      }
      state.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 960 },
          facingMode: { ideal: state.facingMode || 'user' }
        },
        audio: false
      });
      el.video.srcObject = state.stream;
      updateMirrorUI();
    } catch (err) {
      el.cameraMsgTitle.textContent = 'Camera Access Needed';
      el.cameraMsgDesc.textContent = err.message || 'Please allow camera permission and click Enable Camera.';
      el.cameraOverlayMsg.classList.remove('hidden');
    }
  }

  function updateMirrorUI() {
    el.video.classList.toggle('mirrored', state.mirrored);
    el.mirrorBtn.textContent = `🪞 Mirror: ${state.mirrored ? 'ON' : 'OFF'}`;
  }

  function setModeUI(mode) {
    // mode: 'shoot' | 'counting' | 'review' | 'complete'
    state.uiMode = mode;
    el.shootControls.classList.toggle('hidden', mode !== 'shoot');
    el.countingControls.classList.toggle('hidden', mode !== 'counting');
    el.reviewControls.classList.toggle('hidden', mode !== 'review');
    el.completeControls.classList.toggle('hidden', mode !== 'complete');

    const isReview = mode === 'review';
    el.video.classList.toggle('hidden', isReview);
    el.reviewImg.classList.toggle('hidden', !isReview);
    el.reviewBadge.classList.toggle('hidden', !isReview);
  }

  function getTotalSlots() {
    if (state.activeTemplateSlotBoxes && Array.isArray(state.activeTemplateSlotBoxes.slots)) {
      return state.activeTemplateSlotBoxes.slots.length;
    }
    return LAYOUT_SLOTS[state.layout] || 4;
  }

  function updateSlotUI() {
    const totalSlots = getTotalSlots();
    const activePhotos = state.photos.slice(0, totalSlots);
    const filledCount = activePhotos.filter(Boolean).length;
    const allDone = filledCount === totalSlots;

    if (allDone) {
      el.shotBadge.textContent = `${totalSlots} of ${totalSlots} Complete ✨`;
      el.statusText.textContent = 'Your strip is ready! Download, save, or start another trip.';
    } else {
      el.shotBadge.textContent = `Slot ${state.currentSlot + 1} of ${totalSlots}`;
      el.statusText.textContent = `Ready for ${state.countdownDuration}s timer • Unlimited retakes`;
    }
    el.startTimerBtn.textContent = `⏱️ Start ${state.countdownDuration}s Shot`;

    // Dynamically rebuild clickable slot buttons for 1, 2, 3, or 4 slots
    // Clicking any slot lets the user jump to & retake that specific photo anytime!
    const dotsWrap = document.getElementById('slotDots');
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      for (let idx = 0; idx < totalSlots; idx++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slot-dot';
        dot.dataset.slot = String(idx);
        dot.textContent = String(idx + 1);
        dot.title = state.photos[idx]
          ? `Click to retake Slot ${idx + 1}`
          : `Go to Slot ${idx + 1}`;
        dot.classList.toggle('done', Boolean(state.photos[idx]));
        dot.classList.toggle('active', idx === state.currentSlot && state.uiMode !== 'complete');
        dot.addEventListener('click', () => {
          stopCountdown();
          state.pendingCaptureDataUrl = null;
          state.pendingCaptureImg = null;
          state.currentSlot = idx;
          setModeUI('shoot');
          updateSlotUI();
          showToast(
            state.photos[idx]
              ? `Ready to retake Slot ${idx + 1}!`
              : `Switched to Slot ${idx + 1}`
          );
        });
        dotsWrap.appendChild(dot);
      }
    }

    el.downloadBtn.disabled = !allDone;
    el.saveServerBtn.disabled = !allDone;
    el.printBtn.disabled = !allDone;
    el.exportHint.textContent = allDone
      ? `All ${totalSlots} photo${totalSlots > 1 ? 's' : ''} captured! Switch templates anytime or export.`
      : `Capture ${totalSlots - filledCount} more photo${totalSlots - filledCount > 1 ? 's' : ''} to unlock download & save.`;

    el.nextSlotBtn.textContent =
      state.currentSlot >= totalSlots - 1 ? '✨ Finish Strip →' : '✅ Next Slot →';
  }

  function renderStrip() {
    const opts = {
      templateId: state.templateId,
      photos: state.photos,
      caption: el.stripCaption.value,
      layout: state.layout,
      overlayImageUrl: state.activeTemplateOverlayUrl || null,
      slotBoxes: state.activeTemplateSlotBoxes || null,
      onOverlayLoaded: () => renderStrip()
    };
    window.renderPhotoStrip(el.stripCanvas, opts);

    const previewCanvas = document.getElementById('welcomePreviewCanvas');
    if (previewCanvas) {
      window.renderPhotoStrip(previewCanvas, {
        ...opts,
        photos: []
      });
    }
    const previewMeta = document.getElementById('welcomePreviewMeta');
    if (previewMeta) {
      previewMeta.textContent = state.activeTemplateSlotBoxes
        ? `Fixed Artwork • ${getTotalSlots()} Photos`
        : LAYOUT_LABELS[state.layout] || LAYOUT_LABELS['1x4'];
    }
    const captionFieldWrap = document.getElementById('captionFieldWrap');
    if (captionFieldWrap) {
      captionFieldWrap.classList.toggle('hidden', Boolean(state.activeTemplateSlotBoxes));
    }
    const previewTitle = document.getElementById('welcomePreviewTitle');
    if (previewTitle) {
      previewTitle.textContent = el.activeTemplateLabel.textContent;
    }
  }

  // Countdown Logic (customizable seconds with device voice + beep)
  function startCountdown(customSeconds) {
    if (state.isCounting) return;
    if (!state.stream) {
      showToast('Please enable your camera first!');
      initCamera();
      return;
    }

    window.soundEngine.unlockAll();
    window.soundEngine.setDucked(true);
    state.isCounting = true;
    const activeTotal = typeof customSeconds === 'number' ? customSeconds : state.countdownDuration;
    state.secondsLeft = activeTotal;

    setModeUI('counting');
    window.soundEngine.announceSecond(state.secondsLeft, activeTotal);
    el.statusText.textContent = 'Strike a pose! Listening to countdown...';

    state.timerId = setInterval(() => {
      state.secondsLeft -= 1;
      if (state.secondsLeft <= 0) {
        stopCountdown();
        capturePhoto();
        return;
      }
      window.soundEngine.announceSecond(state.secondsLeft, activeTotal);
    }, 1000);
  }

  function updateCountdownVisual(sec) {
    el.countdownNumber.textContent = sec;
    const progress = (state.countdownDuration - sec) / state.countdownDuration;
    el.ringProgress.style.strokeDasharray = RING_CIRCUMFERENCE;
    el.ringProgress.style.strokeDashoffset = RING_CIRCUMFERENCE * progress;
  }

  function stopCountdown() {
    clearInterval(state.timerId);
    state.timerId = null;
    state.isCounting = false;
    el.countdownOverlay.classList.add('hidden');
    window.soundEngine.stopCountdownSpeech();
  }

  function cancelCountdown() {
    stopCountdown();
    setModeUI('shoot');
    updateSlotUI();
  }

  function capturePhoto() {
    if (!state.stream || !el.video.videoWidth) {
      showToast('Camera is not ready yet.');
      setModeUI('shoot');
      return;
    }

    stopCountdown();
    window.soundEngine.playShutter();

    // Flash animation
    el.flashOverlay.classList.remove('flash');
    void el.flashOverlay.offsetWidth;
    el.flashOverlay.classList.add('flash');

    const w = el.video.videoWidth;
    const h = el.video.videoHeight;
    el.captureCanvas.width = w;
    el.captureCanvas.height = h;

    const ctx = el.captureCanvas.getContext('2d');
    ctx.save();
    ctx.filter = FILTER_CSS[state.filter] || 'none';
    if (state.mirrored) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(el.video, 0, 0, w, h);
    ctx.restore();

    const dataUrl = el.captureCanvas.toDataURL('image/png');
    const img = new Image();
    img.onload = () => {
      state.pendingCaptureDataUrl = dataUrl;
      state.pendingCaptureImg = img;
      el.reviewImg.src = dataUrl;
      el.reviewSlotNum.textContent = String(state.currentSlot + 1);
      el.statusText.textContent = `Reviewing Slot ${state.currentSlot + 1} — Retake or press Next!`;
      setModeUI('review');
    };
    img.src = dataUrl;
  }

  function retakeCurrentSlot() {
    state.pendingCaptureDataUrl = null;
    state.pendingCaptureImg = null;
    setModeUI('shoot');
    updateSlotUI();
    showToast('Retake ready — unlimited chances!');
  }

  function acceptAndNextSlot() {
    if (!state.pendingCaptureImg) return;
    state.photos[state.currentSlot] = state.pendingCaptureImg;
    state.pendingCaptureDataUrl = null;
    state.pendingCaptureImg = null;

    renderStrip();

    const totalSlots = getTotalSlots();
    const allFilled = state.photos.slice(0, totalSlots).every(Boolean);
    if (allFilled) {
      setModeUI('complete');
      updateSlotUI();
      showToast(`All ${totalSlots} photo${totalSlots > 1 ? 's' : ''} ready! Click any slot (1–${totalSlots}) to retake.`);
    } else {
      // Advance to the next empty slot
      let nextIdx = state.currentSlot + 1;
      while (nextIdx < totalSlots && state.photos[nextIdx]) {
        nextIdx += 1;
      }
      if (nextIdx >= totalSlots) {
        nextIdx = state.photos.slice(0, totalSlots).findIndex((p) => !p);
      }
      state.currentSlot = nextIdx;
      setModeUI('shoot');
      updateSlotUI();
      showToast(`Photo saved! Ready for Slot ${state.currentSlot + 1}.`);
    }
  }

  function startNewTrip() {
    stopCountdown();
    state.currentSlot = 0;
    state.photos = [null, null, null, null];
    state.pendingCaptureDataUrl = null;
    state.pendingCaptureImg = null;
    setModeUI('shoot');
    updateSlotUI();
    renderStrip();
    showToast('Started a fresh 4-shot trip!');
  }

  // Supabase Template & Category Workflow
  const SUPABASE_URL = 'https://uimvrskcqpectjumsoio.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_-lLxqJqdFeCV-Publc0-CQ_wnyLptvV';
  const categoryPillsEl = document.getElementById('categoryPills');
  const dbStatusBadge = document.getElementById('dbStatusBadge');

  let activeCategory = 'all';
  let loadedTemplates = [...window.STRIP_TEMPLATES];

  function isLocalExpressServer() {
    return (
      location.protocol.startsWith('http') &&
      !location.hostname.endsWith('github.io') &&
      location.hostname !== ''
    );
  }

  async function fetchCategoriesFromDb() {
    if (isLocalExpressServer()) {
      const res = await fetch('/api/categories');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.categories) && data.categories.length) {
          return data.categories;
        }
      }
    }
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/template_categories?select=*&order=sort_order.asc`,
      { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
    );
    if (!res.ok) throw new Error('Category fetch failed');
    return res.json();
  }

  async function fetchTemplatesFromDb(categorySlug) {
    if (isLocalExpressServer()) {
      const qs = categorySlug && categorySlug !== 'all'
        ? `?category=${encodeURIComponent(categorySlug)}`
        : '';
      const res = await fetch(`/api/templates${qs}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.templates)) {
          return data.templates;
        }
      }
    }
    const filter =
      categorySlug && categorySlug !== 'all'
        ? `category_slug=eq.${encodeURIComponent(categorySlug)}&`
        : '';
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/templates?${filter}is_active=eq.true&order=sort_order.asc`,
      { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
    );
    if (!res.ok) throw new Error('Template fetch failed');
    return res.json();
  }

  function normalizeDbTemplate(row) {
    return {
      id: row.slug || row.id,
      name: row.name,
      tag: row.tag || 'Supabase Template',
      swatch: row.swatch || 'linear-gradient(135deg, #ec4899, #8b5cf6)',
      defaultCaption: row.default_caption || 'FLASHIFY',
      overlayImageUrl: row.overlay_image_url || null,
      slotBoxes: row.slot_boxes || null,
      layoutType: row.layout_type || '1x4',
      categorySlug: row.category_slug || 'all'
    };
  }

  function renderCategoryPills(categories) {
    if (!categoryPillsEl) return;
    categoryPillsEl.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `category-pill ${activeCategory === 'all' ? 'active' : ''}`;
    allBtn.dataset.category = 'all';
    allBtn.textContent = '✨ All Templates';
    categoryPillsEl.appendChild(allBtn);

    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-pill ${activeCategory === cat.slug ? 'active' : ''}`;
      btn.dataset.category = cat.slug;
      btn.textContent = `${cat.icon || '✨'} ${cat.name}`;
      categoryPillsEl.appendChild(btn);
    });

    categoryPillsEl.querySelectorAll('.category-pill').forEach((btn) => {
      btn.addEventListener('click', async () => {
        activeCategory = btn.dataset.category;
        categoryPillsEl.querySelectorAll('.category-pill').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        await loadTemplatesForCategory(activeCategory);
      });
    });
  }

  async function loadTemplatesForCategory(categorySlug) {
    try {
      const rows = await fetchTemplatesFromDb(categorySlug);
      loadedTemplates = rows.map(normalizeDbTemplate);
      if (dbStatusBadge) {
        dbStatusBadge.textContent = `🟢 Live Supabase (${loadedTemplates.length} templates)`;
        dbStatusBadge.classList.remove('offline');
      }
      buildTemplateCards(loadedTemplates);
    } catch {
      loadedTemplates = [...window.STRIP_TEMPLATES];
      if (dbStatusBadge) {
        dbStatusBadge.textContent = '🟡 Offline fallback templates';
        dbStatusBadge.classList.add('offline');
      }
      buildTemplateCards(loadedTemplates);
    }
  }

  async function initSupabaseWorkflow() {
    try {
      const categories = await fetchCategoriesFromDb();
      renderCategoryPills(categories);
      await loadTemplatesForCategory('all');
    } catch {
      if (dbStatusBadge) {
        dbStatusBadge.textContent = '🟡 Offline fallback templates';
        dbStatusBadge.classList.add('offline');
      }
      buildTemplateCards(window.STRIP_TEMPLATES);
    }
  }

  // Templates UI — Split into Fixed Artwork vs Flexible Layout sections
  function createTemplateCard(tpl) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `template-card ${tpl.id === state.templateId ? 'active' : ''}`;
    btn.dataset.id = tpl.id;
    const swatchStyle = tpl.overlayImageUrl
      ? `background-image: url('${tpl.overlayImageUrl}'); background-size: cover; background-position: center;`
      : `background: ${tpl.swatch};`;
    btn.innerHTML = `
      <div class="template-swatch" style="${swatchStyle}"></div>
      <div>
        <div class="template-name">${tpl.name}</div>
        <div class="template-tag">${tpl.tag}</div>
      </div>
    `;
    btn.addEventListener('click', () => {
      state.templateId = tpl.id;
      state.activeTemplateOverlayUrl = tpl.overlayImageUrl || null;
      state.activeTemplateSlotBoxes = tpl.slotBoxes || null;

      const layoutEl = document.getElementById('layoutMode');
      if (state.activeTemplateSlotBoxes) {
        // Fixed artwork template: keep its exact native layout locked
        state.layout = tpl.layoutType || '2x2';
        if (layoutEl) layoutEl.disabled = true;
      } else {
        if (layoutEl) layoutEl.disabled = false;
        if (tpl.layoutType && LAYOUT_SLOTS[tpl.layoutType]) {
          state.layout = tpl.layoutType;
          if (layoutEl) layoutEl.value = state.layout;
        }
      }

      if (state.currentSlot >= getTotalSlots()) {
        state.currentSlot = 0;
      }
      el.activeTemplateLabel.textContent = tpl.name;
      const welcomeNameEl = document.getElementById('welcomeSelectedName');
      if (welcomeNameEl) welcomeNameEl.textContent = tpl.name;
      if (!state.captionEdited) {
        el.stripCaption.value = tpl.defaultCaption;
      }
      document.querySelectorAll('.template-card').forEach((c) => {
        c.classList.toggle('active', c.dataset.id === tpl.id);
      });
      updateSlotUI();
      renderStrip();
      showToast(
        state.activeTemplateSlotBoxes
          ? `Fixed template selected: ${tpl.name}`
          : `Template selected: ${tpl.name}`
      );
    });
    return btn;
  }

  function buildTemplateCards(list = loadedTemplates) {
    const fixedSection = document.getElementById('fixedTemplatesSection');
    const fixedGrid = document.getElementById('fixedTemplateGrid');
    const flexibleSection = document.getElementById('flexibleTemplatesSection');
    const flexibleGrid = el.templateGrid;

    if (fixedGrid) fixedGrid.innerHTML = '';
    flexibleGrid.innerHTML = '';

    const fixedItems = list.filter((tpl) => Boolean(tpl.slotBoxes && tpl.overlayImageUrl));
    const flexibleItems = list.filter((tpl) => !(tpl.slotBoxes && tpl.overlayImageUrl));

    if (fixedSection && fixedGrid) {
      fixedSection.classList.toggle('hidden', fixedItems.length === 0);
      fixedItems.forEach((tpl) => fixedGrid.appendChild(createTemplateCard(tpl)));
    }

    if (flexibleSection) {
      flexibleSection.classList.toggle('hidden', flexibleItems.length === 0);
      flexibleItems.forEach((tpl) => flexibleGrid.appendChild(createTemplateCard(tpl)));
    }

    if (!fixedItems.length && !flexibleItems.length) {
      flexibleSection?.classList.remove('hidden');
      flexibleGrid.innerHTML = '<p class="empty-gallery">No templates in this category yet.</p>';
    }
  }

  // Export & Backend Gallery
  function downloadStrip() {
    const link = document.createElement('a');
    link.download = `mood-shot-${state.templateId}-${Date.now()}.png`;
    link.href = el.stripCanvas.toDataURL('image/png');
    link.click();
    showToast('Photo strip downloaded!');
  }

  async function saveStripToServer() {
    const tpl = window.STRIP_TEMPLATES.find((t) => t.id === state.templateId);
    el.saveServerBtn.disabled = true;
    el.saveServerBtn.textContent = 'Saving...';

    try {
      const res = await fetch('/api/strips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageData: el.stripCanvas.toDataURL('image/png'),
          templateId: state.templateId,
          templateName: tpl ? tpl.name : state.templateId,
          caption: el.stripCaption.value,
          filter: state.filter
        })
      });

      if (!res.ok) throw new Error('Server save failed');
      await loadGallery();
      showToast('Saved to Mood Shot Gallery!');
    } catch {
      showToast('Could not save to server.');
    } finally {
      el.saveServerBtn.disabled = false;
      el.saveServerBtn.textContent = '☁️ Save to Gallery';
    }
  }

  async function loadGallery() {
    try {
      const res = await fetch('/api/strips');
      const data = await res.json();
      const strips = data.strips || [];
      el.galleryCount.textContent = String(strips.length);

      if (!strips.length) {
        el.galleryGrid.innerHTML =
          '<p class="empty-gallery">No saved strips yet. Complete a 4-shot trip and click "Save to Gallery"!</p>';
        return;
      }

      el.galleryGrid.innerHTML = '';
      strips.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'gallery-item';
        const dateStr = new Date(item.createdAt).toLocaleString();
        card.innerHTML = `
          <img src="${item.url}" alt="${item.templateName}" loading="lazy" />
          <div class="gallery-meta">
            <strong>${item.templateName}</strong><br />
            <span>${dateStr}</span>
          </div>
          <div class="gallery-actions">
            <a class="btn btn-secondary btn-sm" href="${item.url}" download="${item.filename}">⬇️ Download</a>
            <button class="btn btn-ghost btn-sm delete-strip-btn" data-id="${item.id}" type="button">🗑️ Delete</button>
          </div>
        `;
        el.galleryGrid.appendChild(card);
      });

      el.galleryGrid.querySelectorAll('.delete-strip-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.dataset.id;
          await fetch(`/api/strips/${id}`, { method: 'DELETE' });
          await loadGallery();
          showToast('Strip deleted from gallery.');
        });
      });
    } catch {
      // Ignore if offline
    }
  }

  // Event Bindings
  const bgEffectSelect = document.getElementById('bgEffect');
  const bgEffectsLayer = document.getElementById('bgEffectsLayer');
  if (bgEffectSelect && bgEffectsLayer) {
    bgEffectSelect.addEventListener('change', (e) => {
      bgEffectsLayer.className = `bg-effects-layer bg-${e.target.value}`;
    });
  }

  const layoutModeSelect = document.getElementById('layoutMode');
  if (layoutModeSelect) {
    layoutModeSelect.addEventListener('change', (e) => {
      const nextLayout = e.target.value;
      if (LAYOUT_SLOTS[nextLayout]) {
        state.layout = nextLayout;
        state.activeTemplateSlotBoxes = null;
        if (state.currentSlot >= getTotalSlots()) {
          state.currentSlot = 0;
        }
        updateSlotUI();
        renderStrip();
        showToast(`Layout set to ${nextLayout.replace('x', '×')}`);
      }
    });
  }

  const timerDurationSelect = document.getElementById('timerDuration');
  const studioTimerSelect = document.getElementById('studioTimerDuration');

  function setShotTimer(secs) {
    if (Number.isNaN(secs) || secs <= 0) return;
    state.countdownDuration = secs;
    if (timerDurationSelect) timerDurationSelect.value = String(secs);
    if (studioTimerSelect) studioTimerSelect.value = String(secs);
    updateSlotUI();
    showToast(`Shot timer set to ${secs} seconds`);
  }

  if (timerDurationSelect) {
    timerDurationSelect.addEventListener('change', (e) => {
      setShotTimer(parseInt(e.target.value, 10));
    });
  }
  if (studioTimerSelect) {
    studioTimerSelect.addEventListener('change', (e) => {
      setShotTimer(parseInt(e.target.value, 10));
    });
  }

  const switchCameraBtn = document.getElementById('switchCameraBtn');
  if (switchCameraBtn) {
    switchCameraBtn.addEventListener('click', async () => {
      state.facingMode = state.facingMode === 'environment' ? 'user' : 'environment';
      // Auto-unmirror back camera so scenes & text aren't flipped backwards
      state.mirrored = state.facingMode !== 'environment';
      switchCameraBtn.textContent =
        state.facingMode === 'environment' ? '🔄 Cam: Back' : '🔄 Cam: Front';
      updateMirrorUI();
      await initCamera();
      showToast(
        state.facingMode === 'environment'
          ? 'Switched to Back Camera'
          : 'Switched to Front Camera'
      );
    });
  }

  el.retryCameraBtn.addEventListener('click', initCamera);
  el.soundMode.addEventListener('change', (e) => {
    window.soundEngine.setMode(e.target.value);
  });

  el.mirrorBtn.addEventListener('click', () => {
    state.mirrored = !state.mirrored;
    updateMirrorUI();
  });

  el.filterPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    el.filterPills.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p === btn);
    });
    el.video.className = `filter-${state.filter} ${state.mirrored ? 'mirrored' : ''}`;
  });

  el.startTimerBtn.addEventListener('click', startCountdown);
  el.snapNowBtn.addEventListener('click', capturePhoto);
  el.cancelTimerBtn.addEventListener('click', cancelCountdown);
  el.snapEarlyBtn.addEventListener('click', capturePhoto);
  el.retakeBtn.addEventListener('click', retakeCurrentSlot);
  el.nextSlotBtn.addEventListener('click', acceptAndNextSlot);
  el.newTripBtn.addEventListener('click', startNewTrip);
  el.resetTripBtn.addEventListener('click', startNewTrip);

  el.stripCaption.addEventListener('input', () => {
    state.captionEdited = true;
    renderStrip();
  });

  el.downloadBtn.addEventListener('click', downloadStrip);
  el.saveServerBtn.addEventListener('click', saveStripToServer);
  el.printBtn.addEventListener('click', () => window.print());

  el.openGalleryBtn.addEventListener('click', () => {
    loadGallery();
    el.galleryModal.classList.remove('hidden');
  });
  el.closeGalleryBtn.addEventListener('click', () => el.galleryModal.classList.add('hidden'));
  el.closeGalleryBackdrop.addEventListener('click', () => el.galleryModal.classList.add('hidden'));

  // Hands-Free Palm Gesture & Voice Assistant
  const palmToggleBtn = document.getElementById('palmToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const handsfreePill = document.getElementById('handsfreePill');

  function refreshHandsfreePill() {
    if (!handsfreePill || !handsFree) return;
    const parts = [];
    if (handsFree.palmEnabled) parts.push('🖐️ Raise palm');
    if (handsFree.voiceEnabled) parts.push('🎙️ Say "Start / Stop / Retake / Next"');
    if (!parts.length) {
      handsfreePill.classList.add('hidden');
    } else {
      handsfreePill.classList.remove('hidden', 'detecting');
      handsfreePill.textContent = parts.join(' • ');
    }
  }

  const handsFree = new window.HandsFreeController({
    videoEl: el.video,
    canStartFn: () => Boolean(state.stream) && state.uiMode === 'shoot' && !state.isCounting,
    onPalmStart: () => {
      showToast('🖐️ Palm raised! Starting timer...');
      startCountdown();
    },
    onVoiceCommand: (cmd) => {
      if (cmd === 'start' && state.uiMode === 'shoot') {
        showToast('🎙️ Voice: Start!');
        startCountdown();
      } else if ((cmd === 'stop' || cmd === 'cancel') && state.uiMode === 'counting') {
        showToast(`🎙️ Voice: ${cmd === 'stop' ? 'Stopped' : 'Cancelled'}!`);
        cancelCountdown();
      } else if (cmd === 'snap' && (state.uiMode === 'shoot' || state.uiMode === 'counting')) {
        showToast('🎙️ Voice: Snap! Get in pose (5s)...');
        stopCountdown();
        startCountdown(5);
      } else if (cmd === 'retake' && state.uiMode === 'review') {
        showToast('🎙️ Voice: Retaking photo!');
        retakeCurrentSlot();
      } else if (cmd === 'next' && state.uiMode === 'review') {
        showToast('🎙️ Voice: Next slot!');
        acceptAndNextSlot();
      }
    },
    onStatus: (type, status) => {
      if (type === 'palm' && handsfreePill) {
        if (status === 'detecting') {
          handsfreePill.classList.add('detecting');
          handsfreePill.textContent = '🖐️ Hold palm steady...';
        } else if (status === 'ready') {
          refreshHandsfreePill();
        }
      }
      if (type === 'voice' && status === 'denied' && voiceToggleBtn) {
        voiceToggleBtn.textContent = '🎙️ Voice: OFF';
        voiceToggleBtn.classList.remove('toggle-active');
        refreshHandsfreePill();
        showToast('Microphone permission denied for Voice Assistant.');
      }
    }
  });

  if (palmToggleBtn) {
    palmToggleBtn.addEventListener('click', () => {
      const next = !handsFree.palmEnabled;
      handsFree.setPalmEnabled(next);
      palmToggleBtn.textContent = `🖐️ Palm: ${next ? 'ON' : 'OFF'}`;
      palmToggleBtn.classList.toggle('toggle-active', next);
      refreshHandsfreePill();
    });
  }

  if (voiceToggleBtn) {
    voiceToggleBtn.addEventListener('click', () => {
      const next = !handsFree.voiceEnabled;
      handsFree.setVoiceEnabled(next);
      voiceToggleBtn.textContent = `🎙️ Voice: ${next ? 'ON' : 'OFF'}`;
      voiceToggleBtn.classList.toggle('toggle-active', next);
      refreshHandsfreePill();
    });
  }

  // Two-Step Navigation: Welcome & Setup -> Camera Studio
  const welcomeScreen = document.getElementById('welcomeScreen');
  const studioScreen = document.getElementById('studioScreen');
  const enterStudioBtn = document.getElementById('enterStudioBtn');
  const backToSetupBtn = document.getElementById('backToSetupBtn');

  const musicToggleBtn = document.getElementById('musicToggleBtn');
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      const next = !window.soundEngine.musicEnabled;
      window.soundEngine.setMusicEnabled(next);
      const label = musicToggleBtn.querySelector('span');
      if (label) label.textContent = `Music: ${next ? 'ON' : 'OFF'}`;
      musicToggleBtn.classList.toggle('toggle-active', next);
      showToast(next ? 'Soft background melody ON' : 'Background melody OFF');
    });
  }

  function openCameraStudio() {
    // User gesture unlocks mobile TTS, soft melody, and voice recognition reliably!
    window.soundEngine.unlockAll();
    if (welcomeScreen) welcomeScreen.classList.add('hidden');
    if (studioScreen) studioScreen.classList.remove('hidden');
    if (backToSetupBtn) backToSetupBtn.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderStrip();
    if (!state.stream) {
      initCamera();
    }
    handsFree.ensureListening();
    refreshHandsfreePill();
  }

  function backToSetupScreen() {
    stopCountdown();
    if (studioScreen) studioScreen.classList.add('hidden');
    if (backToSetupBtn) backToSetupBtn.classList.add('hidden');
    if (welcomeScreen) welcomeScreen.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (enterStudioBtn) {
    enterStudioBtn.addEventListener('click', openCameraStudio);
  }
  if (backToSetupBtn) {
    backToSetupBtn.addEventListener('click', backToSetupScreen);
  }

  // Boot (stays on Welcome/Setup screen first; camera starts when user clicks Next)
  buildTemplateCards();
  updateSlotUI();
  setModeUI('shoot');
  renderStrip();
  loadGallery();
  refreshHandsfreePill();
  initSupabaseWorkflow();
})();
