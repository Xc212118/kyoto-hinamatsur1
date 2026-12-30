/* main.js - 京の雛 主要互動邏輯與 DOM 操作 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. 頁面載入動畫淡出
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 400);
  });

  // 2. 導覽列滾動樣式切換 & 回到頂部按鈕
  const header = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 60);
    backToTopBtn.classList.toggle('show', scrollY > 400);
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 3. 手機版漢堡選單開關
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // 4. 動態渲染雛人形圖鑑卡片
  const dollsContainer = document.getElementById('dolls-container');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderDolls(category = 'all') {
    const filtered = category === 'all'
      ? HINA_DATA
      : HINA_DATA.filter(item => item.category === category);

    dollsContainer.innerHTML = filtered.map(item => `
      <article class="doll-card" data-id="${item.id}" data-type="doll">
        <div class="doll-card-img">
          <img src="${item.image}" alt="${item.title}" title="${item.title}" loading="lazy">
          <span class="doll-badge">${item.badge}</span>
        </div>
        <div class="doll-card-body">
          <h3>${item.title}</h3>
          <p>${item.shortDesc}</p>
          <span class="card-link">查看文化典故 →</span>
        </div>
      </article>
    `).join('');

    bindCardModalEvents(dollsContainer);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderDolls(btn.dataset.filter);
    });
  });

  // 5. 動態渲染京都名所卡片
  const spotsContainer = document.getElementById('spots-container');
  spotsContainer.innerHTML = KYOTO_SPOTS.map(spot => `
    <article class="spot-card reveal" data-id="${spot.id}" data-type="spot">
      <img src="${spot.image}" alt="${spot.title}" title="${spot.title}" loading="lazy">
      <div class="spot-overlay">
        <span>${spot.area}</span>
        <h3>${spot.title}</h3>
        <p>${spot.desc}</p>
      </div>
    </article>
  `).join('');
  bindCardModalEvents(spotsContainer);

  // 6. 互動式詳情彈窗 (Modal / Lightbox)
  const modal = document.getElementById('detail-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');

  function bindCardModalEvents(container) {
    container.querySelectorAll('[data-id]').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const type = card.dataset.type;
        const data = type === 'doll'
          ? HINA_DATA.find(item => item.id === id)
          : KYOTO_SPOTS.find(item => item.id === id);

        if (!data) return;

        modalBody.innerHTML = `
          <img class="modal-img" src="${data.image}" alt="${data.title}">
          <div class="modal-text">
            <h3 id="modal-title">${data.title}</h3>
            <div class="modal-meta">
              ${data.meta.map(m => `<span>${m}</span>`).join('')}
            </div>
            <p>${data.detail}</p>
          </div>
        `;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  // 7. 滾動偵測漸入效果 (Intersection Observer)
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // 8. 互動表單驗證與送出回饋
  const tripForm = document.getElementById('trip-form');
  const formFeedback = document.getElementById('form-feedback');

  tripForm.addEventListener('submit', e => {
    e.preventDefault();

    const userName = document.getElementById('userName').value.trim();
    const userEmail = document.getElementById('userEmail').value.trim();
    const visitDate = document.getElementById('visitDate').value;

    if (!userName || !userEmail || !visitDate) {
      formFeedback.className = 'form-feedback error';
      formFeedback.textContent = '請完整填寫姓名、電子郵件與預計參訪日期。';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      formFeedback.className = 'form-feedback error';
      formFeedback.textContent = '電子郵件格式不正確，請重新輸入。';
      return;
    }

    formFeedback.className = 'form-feedback success';
    formFeedback.textContent = `感謝您，${userName}！我們已收到您 ${visitDate} 的京都賞雛行程預約申請，將寄送詳細規劃至 ${userEmail}。`;
    tripForm.reset();
  });

  // 9. 客服機器人互動邏輯
  const chatToggle = document.getElementById('chat-toggle');
  const chatWidget = document.getElementById('chat-widget');
  const chatClose = document.getElementById('chat-close');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');
  const quickBtns = document.querySelectorAll('.quick-btn');

  // 關鍵字知識庫（可自由擴充）
  const FAQ_LIST = [
    {
      keywords: ['京雛', '關東', '差異', '男右女左', '擺設', '左右'],
      answer: '京都傳統的「京雛」遵循古代「左上位」禮制，從觀賞者角度看是「男雛在右、女雛在左」；現代常見的「關東雛」則相反。'
    },
    {
      keywords: ['下鴨', '流雛', '祭典', '什麼時候', '日期', '3月3日', '三月'],
      answer: '下鴨神社的「流雛祭」於每年 3 月 3 日舉行，會將載有祈願的草編船人偶放入御手洗川隨水流送出，交通可搭京阪電車至「出町柳站」步行約 12 分鐘。'
    },
    {
      keywords: ['市比賣', '真人', '十二單'],
      answer: '市比賣神社在每年 3 月 3 日舉辦「ひいなまつり」，特色是由真人穿上華麗的十二單衣站上五層紅色舞台，重現雛人形場景。'
    },
    {
      keywords: ['町家', '展示', '古董', '展期'],
      answer: '二條城周邊與中京區的老字號町家，在 2 月中旬至 3 月上旬會期間限定開放私人珍藏的江戶與明治時期古董京雛展示。'
    },
    {
      keywords: ['點心', '食物', '吃', '菱餅', '引千切', '和菓子'],
      answer: '除了代表白雪、新綠與桃花的三色「菱餅」外，京都女兒節最具代表性的傳統和菓子是「引千切（ひちぎり）」，以艾草麻糬包覆甜豆沙，寓意牽引幸福與長壽。'
    },
    {
      keywords: ['官女', '三人官女', '第二層'],
      answer: '「三人官女」位於雛壇第二層，負責在宮廷婚禮中斟酒祝賀。中央坐姿的女官通常沒有眉毛且染黑牙齒，象徵已婚身分。'
    },
    {
      keywords: ['五人囃子', '樂隊', '第三層', '樂器'],
      answer: '「五人囃子」是演奏能樂的五位少年，由右至左為：歌詠者、笛子、小鼓、大鼓、太鼓，象徵歡樂與才藝精進。'
    },
    {
      keywords: ['雪洞', '櫻', '橘', '道具', '紫宸殿'],
      answer: '雛壇兩側的紙燈籠叫「雪洞」，下方的櫻花與橘樹則是仿照京都御所紫宸殿前的「左近之櫻、右近之橘」，寓意繁榮與長壽。'
    },
    {
      keywords: ['預約', '行程', '表單', '規劃', '報名', '導覽'],
      answer: '您可以直接滑動到頁面最下方的「預約京都賞雛文化體驗」表單（或點擊上方導覽列的「行程預約」），填寫日期與偏好即可送出申請！'
    }
  ];

  function addChatMessage(text, sender = 'bot') {
    const msgEl = document.createElement('div');
    msgEl.className = `chat-msg ${sender}`;
    msgEl.textContent = text;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotReply(question) {
    const normalized = question.toLowerCase();

    // 1. 優先比對 FAQ 關鍵字
    const matchedFaq = FAQ_LIST.find(item =>
      item.keywords.some(kw => normalized.includes(kw.toLowerCase()))
    );
    if (matchedFaq) return matchedFaq.answer;

    // 2. 若未命中，再從 data.js 動態搜尋標題與詳情
    const allItems = [...HINA_DATA, ...KYOTO_SPOTS];
    const matchedData = allItems.find(item =>
      normalized.includes(item.title.toLowerCase()) ||
      item.title.toLowerCase().includes(normalized)
    );
    if (matchedData) return `${matchedData.title}：${matchedData.detail}`;

    // 3. 預設引導回覆
    return '不好意思，我目前還不太確定這個問題的答案。您可以試著詢問「京雛差異」、「流雛祭」、「菱餅」、「三人官女」或「如何預約」喔！';
  }

  function handleUserQuestion(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    addChatMessage(trimmed, 'user');
    chatInput.value = '';

    setTimeout(() => {
      addChatMessage(getBotReply(trimmed), 'bot');
    }, 350);
  }

  chatToggle.addEventListener('click', () => {
    chatWidget.hidden = !chatWidget.hidden;
    if (!chatWidget.hidden) chatInput.focus();
  });

  chatClose.addEventListener('click', () => {
    chatWidget.hidden = true;
  });

  chatForm.addEventListener('submit', e => {
    e.preventDefault();
    handleUserQuestion(chatInput.value);
  });

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      handleUserQuestion(btn.dataset.q);
    });
  });

  // 初始化渲染雛人形圖鑑
  renderDolls('all');
});