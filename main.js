// ============================================================================
// 이준희 개인 포트폴리오 리브랜딩 V3 인터랙션 (main.js)
// ============================================================================

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // 1. 실시간 서울(KST) 타임코드
  const krClock = document.getElementById('krClock');
  function updateClock() {
    if (!krClock) return;
    const now = new Date();
    krClock.textContent = new Intl.DateTimeFormat('ko-KR', {
      timeZone: 'Asia/Seoul',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(now);
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 2. Hero 프로필·이미지·쇼릴(챕터 점프)·3축 정체성 렌더링
  const heroPortrait = document.getElementById('heroPortrait');
  const aboutPortrait = document.getElementById('aboutPortrait');
  if (heroPortrait && data.profile.portrait) heroPortrait.src = data.profile.portrait;
  if (aboutPortrait && data.profile.portrait) aboutPortrait.src = data.profile.portrait;

  const heroSubcopy = document.getElementById('heroSubcopy');
  if (heroSubcopy) heroSubcopy.textContent = data.profile.subcopy;

  const heroMiniVideo = document.getElementById('heroMiniVideo');
  const reelChaptersEl = document.getElementById('reelChapters');
  const reelChapterLabel = document.getElementById('reelChapterLabel');
  const reelPlayToggle = document.getElementById('reelPlayToggle');
  const reelMuteToggle = document.getElementById('reelMuteToggle');

  if (heroMiniVideo) {
    heroMiniVideo.poster = data.profile.reel.poster;
    heroMiniVideo.src = data.profile.reel.video;

    if (reelPlayToggle) {
      reelPlayToggle.addEventListener('click', () => {
        if (heroMiniVideo.paused) {
          heroMiniVideo.play().catch(() => {});
          reelPlayToggle.textContent = '❚❚';
        } else {
          heroMiniVideo.pause();
          reelPlayToggle.textContent = '▶';
        }
      });
    }
    if (reelMuteToggle) {
      reelMuteToggle.addEventListener('click', () => {
        heroMiniVideo.muted = !heroMiniVideo.muted;
        reelMuteToggle.textContent = heroMiniVideo.muted ? '🔇' : '🔊';
      });
    }

    const chapters = data.profile.reel.chapters || [];
    if (reelChaptersEl && chapters.length > 0) {
      reelChaptersEl.innerHTML = chapters
        .map((c, idx) => `<button type="button" class="reel-chap-btn ${idx === 0 ? 'is-active' : ''}" data-start="${c.start}" data-idx="${idx}">${c.label}</button>`)
        .join('');
      const chapBtns = Array.from(reelChaptersEl.querySelectorAll('.reel-chap-btn'));
      chapBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          heroMiniVideo.currentTime = Number(btn.dataset.start);
          heroMiniVideo.play().catch(() => {});
          if (reelPlayToggle) reelPlayToggle.textContent = '❚❚';
        });
      });

      heroMiniVideo.addEventListener('timeupdate', () => {
        const t = heroMiniVideo.currentTime || 0;
        const activeIdx = Math.min(chapters.length - 1, Math.floor(t / 4));
        chapBtns.forEach((b, i) => b.classList.toggle('is-active', i === activeIdx));
        if (reelChapterLabel && chapters[activeIdx]) {
          const sec = String(Math.floor(t)).padStart(2, '0');
          reelChapterLabel.textContent = `${chapters[activeIdx].label} · 00:${sec} / 00:32`;
        }
      });
    }
  }

  const pillarsGrid = document.getElementById('pillarsGrid');
  if (pillarsGrid) {
    pillarsGrid.innerHTML = data.profile.pillars
      .map(
        (p) => `
        <div class="pillar-item">
          <span class="pillar-label">${p.label}</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>`
      )
      .join('');
  }

  // 3. 4단계 시그니처 인터랙티브 스텝퍼
  const sigBtns = Array.from(document.querySelectorAll('.sig-btn'));
  const sigDetail = document.getElementById('signatureDetail');

  function renderSignature(index) {
    const step = data.signatureSteps[index] || data.signatureSteps[0];
    sigBtns.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (sigDetail) {
      sigDetail.innerHTML = `
        <h4>${step.code} · ${step.label} — ${step.title}</h4>
        <p>${step.desc}</p>
        <div class="sig-ex">${step.example}</div>
      `;
    }
  }
  sigBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderSignature(Number(btn.dataset.step)));
  });
  renderSignature(0);

  // 4. 대표작 5편 (1+2+2 배치: 1번 Featured 풀와이드 + 2~5번 2x2 지그재그)
  const worksGrid = document.getElementById('featuredWorksGrid');
  if (worksGrid) {
    worksGrid.innerHTML = data.featuredWorks
      .map((w, idx) => {
        const layoutClass = idx === 0 ? 'is-featured' : (idx % 2 === 0 ? 'is-staggered' : '');
        const compareBadge = w.compare ? `<span class="work-badge-compare">BEFORE / AFTER</span>` : '';
        const videoTag = w.previewVideo
          ? `<video muted loop playsinline preload="none" data-src="${w.previewVideo}"></video>`
          : '';
        return `
          <article class="work-card ${layoutClass}" data-work-id="${w.id}" tabindex="0" role="button" aria-label="${w.title} 상세 보기">
            <div class="work-media">
              <span class="work-badge-num">${w.num}</span>
              ${compareBadge}
              <img src="${w.thumb}" alt="${w.title} 대표 이미지" loading="lazy" />
              ${videoTag}
            </div>
            <div class="work-body">
              <div class="work-cat">${w.category}</div>
              <h3 class="work-title">${w.title}</h3>
              <p class="work-summary">${w.summary}</p>
              <div class="work-foot">
                <span>${w.spec}</span>
                <a href="${w.externalUrl}" class="work-cta" data-direct-detail>제작 과정 보기 →</a>
              </div>
            </div>
          </article>`;
      })
      .join('');

    worksGrid.querySelectorAll('.work-card').forEach((card) => {
      const video = card.querySelector('video');
      if (video) {
        card.addEventListener('mouseenter', () => {
          if (!video.src) video.src = video.dataset.src;
          video.classList.add('is-ready');
          video.play().catch(() => {});
        });
        card.addEventListener('mouseleave', () => {
          video.pause();
          video.classList.remove('is-ready');
        });
      }
      const detailLink = card.querySelector('[data-direct-detail]');
      if (detailLink) {
        detailLink.addEventListener('click', (e) => e.stopPropagation());
      }
      const open = () => openWorkModal(card.dataset.workId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // 5. 아카이브 리스트 렌더링 (미니 썸네일 + 클릭 시 컴팩트 팝업)
  const archiveList = document.getElementById('archiveWorksList');
  const archiveModal = document.getElementById('archiveModal');
  const closeArchiveModalBtn = document.getElementById('closeArchiveModal');

  function openArchiveModal(archId) {
    const a = data.archiveWorks.find((item) => item.id === archId);
    if (!a || !archiveModal) return;
    document.getElementById('archModalMeta').textContent = `${a.num} · ${a.category}`;
    document.getElementById('archModalTitle').textContent = a.title;
    document.getElementById('archModalSpec').textContent = `${a.year} · ${a.spec || ''}`;
    const img = document.getElementById('archModalImg');
    const vid = document.getElementById('archModalVideo');
    const yt = document.getElementById('archYoutubeFrame');
    if (a.youtubeId && yt) {
      yt.src = `https://www.youtube.com/embed/${a.youtubeId}?rel=0`;
      yt.hidden = false;
      if (vid) { vid.pause(); vid.hidden = true; }
      img.hidden = true;
    } else if (a.previewVideo && vid) {
      if (yt) { yt.src = ''; yt.hidden = true; }
      vid.poster = a.thumb;
      vid.src = a.previewVideo;
      vid.hidden = false;
      img.hidden = true;
      vid.play().catch(() => {});
    } else {
      if (yt) { yt.src = ''; yt.hidden = true; }
      if (vid) { vid.pause(); vid.removeAttribute('src'); vid.hidden = true; }
      img.src = a.thumb;
      img.alt = a.title;
      img.hidden = false;
    }
    document.getElementById('archModalSummary').textContent = a.summary || '';
    const link = document.getElementById('archModalLink');
    if (a.url) {
      link.href = a.url;
      link.hidden = false;
    } else {
      link.hidden = true;
    }
    archiveModal.hidden = false;
    archiveModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeArchiveModal() {
    if (!archiveModal) return;
    const vid = document.getElementById('archModalVideo');
    const yt = document.getElementById('archYoutubeFrame');
    if (vid) vid.pause();
    if (yt) yt.src = '';
    archiveModal.hidden = true;
    archiveModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeArchiveModalBtn) closeArchiveModalBtn.addEventListener('click', closeArchiveModal);
  if (archiveModal) {
    archiveModal.addEventListener('click', (e) => {
      if (e.target === archiveModal) closeArchiveModal();
    });
  }

  if (archiveList) {
    archiveList.innerHTML = data.archiveWorks
      .map(
        (a) => `
        <li class="archive-item">
          <button type="button" data-arch-id="${a.id}" aria-label="${a.title} 미리보기 열기">
            <span class="arch-num">${a.num}</span>
            <img class="arch-thumb" src="${a.thumb}" alt="${a.title} 미리보기" loading="lazy" />
            <span class="arch-title">${a.title}</span>
            <span class="arch-cat">${a.category}</span>
            <span class="arch-year">${a.year}</span>
          </button>
        </li>`
      )
      .join('');
    archiveList.querySelectorAll('button[data-arch-id]').forEach((btn) => {
      btn.addEventListener('click', () => openWorkModal(btn.dataset.archId));
    });
  }

  // 6. 작품 상세 3단 모달 + 즉시 영상 재생 + Before/After 비교 슬라이더
  const workModal = document.getElementById('workModal');
  const closeWorkModalBtn = document.getElementById('closeWorkModal');
  const modalModeTabs = document.getElementById('modalModeTabs');
  const modalVideoWrap = document.getElementById('modalVideoWrap');
  const modalYoutubeFrame = document.getElementById('modalYoutubeFrame');
  const modalVideoPlayer = document.getElementById('modalVideoPlayer');
  const compareWrap = document.getElementById('modalCompareWrap');
  const mediaWrap = document.getElementById('modalMediaWrap');
  const compareRange = document.getElementById('compareRange');
  const compareBeforeLayer = document.getElementById('compareBeforeLayer');
  const compareDivider = document.getElementById('compareDivider');

  function setComparePercent(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    compareBeforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    compareDivider.style.left = `${pct}%`;
  }

  function setWorkModalMode(mode) {
    const btns = modalModeTabs ? modalModeTabs.querySelectorAll('.modal-mode-btn') : [];
    btns.forEach((b) => b.classList.toggle('is-active', b.dataset.modalMode === mode));
    if (mode === 'compare') {
      if (modalVideoPlayer) modalVideoPlayer.pause();
      if (modalVideoWrap) modalVideoWrap.hidden = true;
      if (compareWrap) compareWrap.hidden = false;
    } else {
      if (compareWrap) compareWrap.hidden = true;
      if (modalVideoWrap) modalVideoWrap.hidden = false;
      if (modalVideoPlayer) modalVideoPlayer.play().catch(() => {});
    }
  }

  if (modalModeTabs) {
    modalModeTabs.querySelectorAll('.modal-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => setWorkModalMode(btn.dataset.modalMode));
    });
  }

  if (compareRange) {
    compareRange.addEventListener('input', (e) => setComparePercent(e.target.value));
  }

  function openWorkModal(workId) {
    const allWorks = [...data.featuredWorks, ...data.archiveWorks];
    const w = allWorks.find((item) => item.id === workId);
    if (!w || !workModal) return;

    document.getElementById('modalMeta').textContent = `${w.num} · ${w.category}`;
    document.getElementById('modalTitle').textContent = w.title;
    document.getElementById('modalSpec').textContent = `${w.year} · ${w.spec}`;
    document.getElementById('modalWhatIf').textContent = w.whatIf || '';
    document.getElementById('modalToolChoice').textContent = w.toolChoice || '';
    document.getElementById('modalHumanEdit').textContent = w.humanEdit || '';
    document.getElementById('modalExternalLink').href = w.externalUrl || w.url || '#';

    const videoSrc = w.modalVideo || w.previewVideo;
    const hasVideo = Boolean(w.youtubeId || videoSrc);

    if (w.youtubeId && modalYoutubeFrame) {
      modalYoutubeFrame.src = `https://www.youtube.com/embed/${w.youtubeId}?rel=0`;
      modalYoutubeFrame.hidden = false;
      if (modalVideoPlayer) { modalVideoPlayer.pause(); modalVideoPlayer.hidden = true; }
    } else if (videoSrc && modalVideoPlayer) {
      if (modalYoutubeFrame) { modalYoutubeFrame.src = ''; modalYoutubeFrame.hidden = true; }
      modalVideoPlayer.poster = w.thumb;
      modalVideoPlayer.src = videoSrc;
      modalVideoPlayer.currentTime = 0;
      modalVideoPlayer.hidden = false;
    } else {
      if (modalYoutubeFrame) { modalYoutubeFrame.src = ''; modalYoutubeFrame.hidden = true; }
      if (modalVideoPlayer) { modalVideoPlayer.pause(); modalVideoPlayer.removeAttribute('src'); modalVideoPlayer.hidden = true; }
    }

    if (w.compare && hasVideo) {
      if (modalModeTabs) modalModeTabs.hidden = false;
      mediaWrap.hidden = true;
      document.getElementById('compareBeforeLabel').textContent = w.compare.beforeLabel;
      document.getElementById('compareAfterLabel').textContent = w.compare.afterLabel;
      document.getElementById('compareBeforeImg').src = w.compare.beforeImg;
      document.getElementById('compareAfterImg').src = w.compare.afterImg;
      compareRange.value = 50;
      setComparePercent(50);
      setWorkModalMode('video');
    } else if (hasVideo) {
      if (modalModeTabs) modalModeTabs.hidden = true;
      compareWrap.hidden = true;
      mediaWrap.hidden = true;
      modalVideoWrap.hidden = false;
      if (!w.youtubeId && modalVideoPlayer) modalVideoPlayer.play().catch(() => {});
    } else {
      if (modalModeTabs) modalModeTabs.hidden = true;
      compareWrap.hidden = true;
      modalVideoWrap.hidden = true;
      mediaWrap.hidden = false;
      const img = document.getElementById('modalThumbImg');
      img.src = w.thumb;
      img.alt = w.title;
    }

    workModal.hidden = false;
    workModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeWorkModal() {
    if (!workModal) return;
    if (modalVideoPlayer) modalVideoPlayer.pause();
    if (modalYoutubeFrame) modalYoutubeFrame.src = '';
    workModal.hidden = true;
    workModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeWorkModalBtn) closeWorkModalBtn.addEventListener('click', closeWorkModal);
  if (workModal) {
    workModal.addEventListener('click', (e) => {
      if (e.target === workModal) closeWorkModal();
    });
  }

  // 7. 32초 쇼릴 전체 화면 모달
  const reelModal = document.getElementById('reelModal');
  const reelFullVideo = document.getElementById('reelFullVideo');
  const closeReelBtn = document.getElementById('closeReelModal');

  function openReelModal() {
    if (!reelModal || !reelFullVideo) return;
    if (!reelFullVideo.src) reelFullVideo.src = data.profile.reel.video;
    reelModal.hidden = false;
    reelModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    reelFullVideo.play().catch(() => {});
  }

  function closeReelModal() {
    if (!reelModal || !reelFullVideo) return;
    reelFullVideo.pause();
    reelModal.hidden = true;
    reelModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-reel]').forEach((el) => {
    el.addEventListener('click', openReelModal);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openReelModal();
      }
    });
  });
  if (closeReelBtn) closeReelBtn.addEventListener('click', closeReelModal);
  if (reelModal) {
    reelModal.addEventListener('click', (e) => {
      if (e.target === reelModal) closeReelModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeWorkModal();
      closeArchiveModal();
      closeReelModal();
    }
  });

  // 모달 키보드 접근성: 열리면 닫기 버튼으로 포커스 이동, Tab은 모달 안에서만 순환, 닫히면 연 요소로 복귀
  [workModal, archiveModal, reelModal].filter(Boolean).forEach((modal) => {
    let opener = null;
    const focusables = () => Array.from(
      modal.querySelectorAll('button, a[href], input, select, textarea, iframe, video[controls], [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.hidden && !el.closest('[hidden]') && el.offsetParent !== null);

    new MutationObserver(() => {
      if (!modal.hidden) {
        opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
      } else if (opener && document.contains(opener)) {
        opener.focus();
        opener = null;
      }
    }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });

    modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || modal.hidden) return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  });

  // 8. 02 SYSTEM 탭 전환 (인포스낵 대시보드 vs 영상 제작 파이프라인)
  const sysTabs = document.querySelectorAll('[data-sys-tab]');
  sysTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.sysTab;
      sysTabs.forEach((t) => {
        const active = t.dataset.sysTab === target;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.sys-panel').forEach((p) => {
        p.classList.toggle('is-active', p.id === `panel-${target}`);
      });
    });
  });

  // 9. 03 TOOLKIT 14종 공식 아이콘 2줄 마키 + 인스펙터
  function renderMarquee(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const doubled = [...items, ...items];
    el.innerHTML = doubled
      .map(
        (t) => `
        <button type="button" class="tool-pill" data-role="${t.role}" data-name="${t.name}" data-desc="${t.desc}">
          ${t.icon ? `<img src="${t.icon}" alt="" loading="lazy" />` : ''}
          ${t.name} <span>${t.role}</span>
        </button>`
      )
      .join('');

    el.querySelectorAll('.tool-pill').forEach((btn) => {
      const updateInspector = () => {
        document.getElementById('inspectorRole').textContent = btn.dataset.role;
        document.getElementById('inspectorName').textContent = btn.dataset.name;
        document.getElementById('inspectorDesc').textContent = btn.dataset.desc;
      };
      btn.addEventListener('mouseenter', updateInspector);
      btn.addEventListener('click', updateInspector);
    });
  }
  renderMarquee('marqueeRow1', data.toolkitRow1);
  renderMarquee('marqueeRow2', data.toolkitRow2);

  // 10. 좌측 사이드바 WORKS 하위 메뉴 + 스크롤 스파이 + 상단 타임라인 Playhead
  const sidebarSub = document.getElementById('sidebarWorksSubmenu');
  const mobileSub = document.getElementById('mobileWorksSubmenu');
  const worksSubToggle = document.getElementById('worksSubToggle');

  const allSidebarWorks = [...data.featuredWorks, ...data.archiveWorks];
  const subLinksHtml = allSidebarWorks
    .map(
      (w) => `<li><a href="${w.externalUrl || w.url}"><span>${w.num} ${w.title}</span><span class="sub-arrow">→</span></a></li>`
    )
    .join('');
  if (sidebarSub) sidebarSub.innerHTML = subLinksHtml;
  if (mobileSub) {
    mobileSub.innerHTML = allSidebarWorks
      .map((w) => `<a href="${w.externalUrl || w.url}">↳ ${w.num} ${w.title} →</a>`)
      .join('');
  }

  if (worksSubToggle && sidebarSub) {
    worksSubToggle.addEventListener('click', () => {
      const nextOpen = sidebarSub.hidden;
      sidebarSub.hidden = !nextOpen;
      worksSubToggle.setAttribute('aria-expanded', String(nextOpen));
    });
  }

  const navLinks = document.querySelectorAll('.nav-link');
  const tlClips = document.querySelectorAll('.tl-clip');
  const tlCurrent = document.getElementById('timelineCurrent');
  const tlPlayhead = document.getElementById('timelinePlayhead');
  const sectionLabels = {
    'who-i-am': '00 WHO I AM',
    works: '01 SELECTED WORKS',
    system: '02 INFOSNACK & SYSTEM',
    toolkit: '03 TOOLKIT',
    about: '04 ABOUT & CONTACT'
  };

  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.spy === id));
          tlClips.forEach((c) => c.classList.toggle('is-active', c.dataset.clip === id));
          if (tlCurrent && sectionLabels[id]) tlCurrent.textContent = sectionLabels[id];
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((s) => observer.observe(s));

  function updatePlayhead() {
    if (!tlPlayhead || sections.length === 0) return;
    // 각 섹션의 실제 화면 위치를 5개 클립 칸(각 20%)에 정확히 매핑
    const probeY = window.scrollY + window.innerHeight * 0.32;
    const count = sections.length;
    const segWidth = 100 / count;
    let pct = 0;

    for (let i = 0; i < count; i++) {
      const sec = sections[i];
      const top = sec.offsetTop;
      const height = Math.max(1, sec.offsetHeight);
      if (probeY < top) {
        pct = i * segWidth;
        break;
      }
      if (probeY >= top && probeY <= top + height) {
        const localRatio = Math.min(1, Math.max(0, (probeY - top) / height));
        pct = i * segWidth + localRatio * segWidth;
        break;
      }
      if (i === count - 1) pct = 100;
    }
    tlPlayhead.style.left = `${Math.min(100, Math.max(0, pct))}%`;
  }
  window.addEventListener('scroll', updatePlayhead, { passive: true });
  window.addEventListener('resize', updatePlayhead);
  updatePlayhead();

  // 11. 이메일 복사 버튼
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(data.profile.email).catch(() => {});
      copyEmailBtn.textContent = '복사됨 ✓';
      copyEmailBtn.classList.add('is-copied');
      setTimeout(() => {
        copyEmailBtn.textContent = '이메일 복사';
        copyEmailBtn.classList.remove('is-copied');
      }, 2000);
    });
  }

  // 12. 04 ABOUT 디렉터 뷰파인더 카드 (원본 2분할 이미지 고정 + 데스크톱 호버 틸트)
  const vfCard = document.getElementById('directorFrameCard');
  if (vfCard && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    vfCard.addEventListener('mousemove', (e) => {
      const r = vfCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      vfCard.style.transform = `perspective(700px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    vfCard.addEventListener('mouseleave', () => {
      vfCard.style.transform = '';
    });
  }

  // 13. 빨간색 점 커스텀 커서 (데스크톱 전용)
  const redCursor = document.getElementById('redCursor');
  if (redCursor && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)').matches) {
    document.addEventListener('mousemove', (e) => {
      redCursor.style.left = `${e.clientX}px`;
      redCursor.style.top = `${e.clientY}px`;
      redCursor.classList.add('is-visible');
    });
    document.addEventListener('mouseleave', () => {
      redCursor.classList.remove('is-visible');
    });
    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, [role="button"], summary, input');
      redCursor.classList.toggle('is-hover', Boolean(interactive));
    });
  }

  const mobileHeader = document.querySelector('.mobile-header');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    const setDrawerOpen = (open) => {
      mobileDrawer.classList.toggle('is-open', open);
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      mobileMenuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      mobileMenuBtn.textContent = open ? 'CLOSE' : 'MENU';
    };
    mobileMenuBtn.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setDrawerOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
    document.addEventListener('click', (e) => {
      if (!mobileDrawer.classList.contains('is-open')) return;
      if (mobileDrawer.contains(e.target) || (mobileHeader && mobileHeader.contains(e.target))) return;
      setDrawerOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }
})();
