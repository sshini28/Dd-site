const CASES = [
  {
    id: 'blackwood',
    ref: 'CASE FILE / 001',
    location: 'BLACKWOOD ESTATE · ENGLAND',
    titleHtml: 'The Blackwood<br><em>Silence</em>',
    shortTitle: 'The Blackwood Silence',
    summary: 'Lord Alistair Blackwood, fırtınalı bir gecede kilitli çalışma odasında ölü bulundu. Masadaki durmuş cep saati ve kayıp vasiyetname üç kişiyi işaret ediyor.',
    intro: '14 Kasım gecesi saat 23:47 civarında Blackwood Malikânesi\'nin çalışma odasından gelen boğuk bir gürültünün ardından Lord Alistair Blackwood masasının başında ölü bulundu. Kapı içeriden kilitliydi ve şöminede yanmış kâğıt külleri vardı.',
    victim: 'Lord Alistair Blackwood',
    date: '14 NOV 2026',
    coverImg: 'mansion.jpg',
    sceneImg: 'study.jpg',
    difficulty: 'ZORLUK: ORTA',
    timeline: [
      { time: '21:15', text: 'Akşam yemeği sona erdi. Alistair, akşam saatlerinde önemli bir duyuru yapacağını söyledi.' },
      { time: '22:30', text: 'Hizmetli, çalışma odasına bir kadeh viski bıraktı. Kapı o sırada açıktı.' },
      { time: '23:10', text: 'Bahçe kapısı gıcırtısı duyuldu; yağmur şiddetini artırdı.' },
      { time: '23:47', text: 'Çalışma odasındaki gümüş cep saati yere düşerek durdu.' },
      { time: '00:05', text: 'Kilitli kapı kırıldı ve Alistair\'ın cansız bedeni bulundu.' }
    ],
    evidence: [
      {
        id: 'ev1',
        icon: '⌚',
        title: 'Durmuş Cep Saati',
        desc: 'Yerde bulunan gümüş cep saati tam 23:47\'de durmuş. Camında hafif bir is lekesi var.',
        detail: 'Saat mekanizması darbe sonucu değil, arka kapağına sıkışan küçük bir pirinç anahtar parçası yüzünden durmuş.'
      },
      {
        id: 'ev2',
        icon: '🔑',
        title: 'Pirinç Kasa Anahtarı',
        desc: 'Çalışma masasının altında bulunan eski anahtar. Üzerinde kırmızı mum lekesi görülüyor.',
        detail: 'Bu anahtar yalnızca Alistair\'ın özel evrak çekmecesini açıyor. Mum lekesi Vivian\'ın mühür mumuyla aynı.'
      },
      {
        id: 'ev3',
        icon: '🥃',
        title: 'Yarım Kalmış Viski Kadehi',
        desc: 'Kadehin kenarında koyu bordo ruj izi yok; ancak dibinde acı badem kokusunu bastıran yoğun tarçın tortusu var.',
        detail: 'Zehirlenme değil; uyku verici bir tentür karıştırılmış. Asıl ölüm nedeni şömine demiriyle alınan darbe.'
      },
      {
        id: 'ev4',
        icon: '📜',
        title: 'Yırtık El Yazısı Not',
        desc: 'Şömine kenarında yanmaktan kurtulmuş parça: "...yarın sabah avukat geldiğinde her şey değişecek, özellikle Julian..."',
        detail: 'El yazısı Lord Alistair\'a ait. Miras dağılımını yeniden düzenlediğini gösteriyor.'
      },
      {
        id: 'ev5',
        icon: '🥀',
        title: 'Ezilmiş Koyu Gül',
        desc: 'Pencere pervazının dış kısmında ıslak çamur ve ezilmiş bir gül yaprağı bulundu.',
        detail: 'Malikânenin kış bahçesinde yetişen nadir bir tür. Bahçeye son giren kişi Arthur Hale idi.'
      },
      {
        id: 'ev6',
        icon: '🕯️',
        title: 'İçeriden Kilitli Kapı',
        desc: 'Kapı kilidi içeriden çevrilmiş görünse de anahtar deliğinde ince tel çizikleri mevcut.',
        detail: 'Katil odadan balkona açılan pencereden değil, kapıyı dışarıdan özel bir kancayla kilitleyerek ayrılmış.'
      }
    ],
    suspects: [
      {
        id: 'hale',
        name: 'Arthur Hale',
        role: 'AİLE AVUKATI · 54',
        img: 'suspect_hale.jpg',
        bio: 'Yirmi yıldır Blackwood ailesinin tüm mali işlerini ve vakıf hesaplarını yönetiyor.',
        motive: 'Alistair, son denetimde vakıf fonlarındaki 400.000 sterlinlik açığı fark etmişti.'
      },
      {
        id: 'vivian',
        name: 'Vivian Vance',
        role: 'ESKİ ORTAK · 36',
        img: 'suspect_vivian.jpg',
        bio: 'Alistair\'ın sanat koleksiyonu ortaklarından. Gece malikâneye davetli olarak geldi.',
        motive: 'Sahte tablo skandalını örtbas eden belgeler Alistair\'ın kasasındaydı.'
      },
      {
        id: 'julian',
        name: 'Julian Blackwood',
        role: 'YEĞEN · 27',
        img: 'suspect_julian.jpg',
        bio: 'Kumar borçları yüzünden amcasıyla sık sık tartışan tek varis.',
        motive: 'Yırtık notta adı geçiyor; mirastan tamamen çıkarılmak üzereydi.'
      }
    ],
    interviews: [
      {
        suspect: 'Arthur Hale',
        time: 'KAYIT #01 · 01:15',
        quote: '“Saat 23:30\'dan sonra kütüphaneden hiç çıkmadım. Yağmur dinince bahçeye hava almaya indim, hepsi bu.”',
        questions: [
          { q: 'Vakıf hesaplarındaki açık hakkında ne biliyorsunuz?', a: '“Bu yalnızca geçici bir muhasebe aktarımıydı. Alistair\'a pazartesi günü belgeleri sunacaktım; onu öldürmem borcu silmezdi.”' },
          { q: 'Kış bahçesine neden uğradınız?', a: '“Puro içmek için verandaya çıktım. Pencere pervazına yaklaşmadım ama saat 23:45 civarı koridorda aceleyle yürüyen bir gölge gördüm.”' }
        ]
      },
      {
        suspect: 'Vivian Vance',
        time: 'KAYIT #02 · 01:40',
        quote: '“Alistair bana sadece bir kadeh viski ikram etti ve 22:45\'te odasından ayrıldım. Kasasıyla hiçbir ilgim yok.”',
        questions: [
          { q: 'Anahtar üzerindeki kırmızı mühür mumu size mi ait?', a: '“O mumu mektuplarımda kullanırım, evet. Ama gün içinde mührümü çalışma masasında unutmuştum. Biri bilerek kullanmış olmalı.”' },
          { q: '23:47\'de neredeydiniz?', a: '“Misafir odasında şömine başındaydım. Fakat kapı altından gelen rüzgâr sesini duydum; koridor kapısı sertçe kapandı.”' }
        ]
      },
      {
        suspect: 'Julian Blackwood',
        time: 'KAYIT #03 · 02:05',
        quote: '“Amcamla tartıştık ama ona el kaldırmadım. Saat 23:40\'ta odama çekildim ve sabah polis gelene kadar uyumuşum.”',
        questions: [
          { q: 'Kilitli kapıdaki tel çiziklerini nasıl açıklıyorsunuz?', a: '“Çocukken bu evin tüm kilitlerini telle açmayı öğrenmiştim, bunu inkâr etmem. Ama bu gece çalışma odasına girmedim!”' },
          { q: 'Amcanızın notunda neden sizin adınız var?', a: '“Bana son bir şans vereceğini söylemişti. Borçlarımı kapatmak için yeni bir fon kuracaktı, beni mirastan çıkarmayacaktı.”' }
        ]
      }
    ],
    culpritId: 'hale',
    solution: '<h3>Gerçek Fail: Arthur Hale</h3><p>Arthur Hale, saat 23:45\'te koridorda bir gölge gördüğünü söyleyerek yalan söyledi; o saatte koridorda olan bizzat kendisiydi. Kış bahçesinden geçip pencere pervazına gül yaprağı ve çamur izi bıraktıktan sonra içeri girdi. Vivian\'ın masada unuttuğu mühür mumunu anahtara bulaştırarak suçu Vivian\'a, kapı kilidindeki tel izleriyle de Julian\'a yönlendirmeye çalıştı. Ancak vakıf fonlarındaki zimmet belgeleri pazartesi ortaya çıkacağı için tek gerçek zaman baskısı Arthur Hale\'in üzerindeydi.</p>'
  },
  {
    id: 'midnight-express',
    ref: 'CASE FILE / 002',
    location: 'ORIENT LINE · CARRIAGE 4',
    titleHtml: 'Velvet<br><em>Alibi</em>',
    shortTitle: 'Velvet Alibi',
    summary: 'Gece yarısı ekspresinin 4 numaralı kompartımanında ünlü kriptograf Dr. Emil Vane kayboldu; geriye sadece şifreli bir telgraf kaldı.',
    intro: 'Sisli bir gece yolculuğunda tren tünelden çıkarken 4 numaralı özel kompartımanın camı açık bulundu. Dr. Emil Vane ortada yoktu ve çantasındaki mikrofilm silindiri boştu.',
    victim: 'Dr. Emil Vane',
    date: '22 NOV 2026',
    coverImg: 'evidence.jpg',
    sceneImg: 'study.jpg',
    difficulty: 'ZORLUK: KOLAY',
    timeline: [
      { time: '22:00', text: 'Tren sınır istasyonundan hareket etti.' },
      { time: '23:15', text: 'Dr. Vane yemekli vagonda kahve içip kompartımanına döndü.' },
      { time: '23:50', text: 'Tren 4 dakikalık uzun dağ tüneline girdi.' },
      { time: '23:55', text: 'Kondüktör açık pencereyi fark etti; kompartıman boştu.' }
    ],
    evidence: [
      {
        id: 'm1',
        icon: '📨',
        title: 'Şifreli Telgraf',
        desc: 'Masanın üzerinde bırakılmış kâğıt: “Kuzey rüzgârı durduğunda paket vagonda olacak.”',
        detail: 'Telgraf istasyon mührü taşımıyor; tren içindeki daktilolardan biriyle yazılmış.'
      },
      {
        id: 'm2',
        icon: '🧤',
        title: 'Tek Kadife Eldiven',
        desc: 'Yük vagonu geçiş kapısının menteşesine takılmış siyah kadın eldiveni.',
        detail: 'Eldivenin iç etiketinde parfüm izi ve gümüş iplik işlemesi var.'
      },
      {
        id: 'm3',
        icon: '⏱️',
        title: 'Kondüktör Feneri',
        desc: '4 numaralı vagon koridorunda kırık camlı bir hizmet feneri bulundu.',
        detail: 'Fenerin yağ haznesi henüz soğumamıştı; tünel geçişi sırasında düşürülmüş.'
      }
    ],
    suspects: [
      {
        id: 'vivian',
        name: 'Vivian Vance',
        role: 'SANAT DANIŞMANI · 36',
        img: 'suspect_vivian.jpg',
        bio: '3 numaralı kompartımanda seyahat eden gizemli yolcu.',
        motive: 'Mikrofilmdeki diplomatik sanat listesi kendi koleksiyonunu tehlikeye atıyordu.'
      },
      {
        id: 'hale',
        name: 'Arthur Hale',
        role: 'DİPLOMATİK KURYE · 54',
        img: 'suspect_hale.jpg',
        bio: 'Aynı vagonda seyahat eden eski hukuk müşaviri.',
        motive: 'Belgelerin bakanlığa ulaşmasını engellemek için görevlendirilmiş olabilir.'
      },
      {
        id: 'julian',
        name: 'Julian Blackwood',
        role: 'GAZETECİ · 27',
        img: 'suspect_julian.jpg',
        bio: 'Dr. Vane ile röportaj yapmak için trene binen genç muhabir.',
        motive: 'Özel haberi ele geçirip büyük borçlarını kapatmak istiyordu.'
      }
    ],
    interviews: [
      {
        suspect: 'Vivian Vance',
        time: 'KAYIT #01 · 00:30',
        quote: '“Eldivenim çantamdan çalınmış. Tünel boyunca kompartımanımdan çıkmadım.”',
        questions: [
          { q: 'Daktilo şeridi mürekkebi parmaklarınızda neden var?', a: '“Günlüğümü daktiloyla yazıyorum, bunun telgrafla hiçbir ilgisi yok.”' }
        ]
      },
      {
        suspect: 'Arthur Hale',
        time: 'KAYIT #02 · 00:45',
        quote: '“Tünelde ışıklar kesilince koridorda sadece kondüktörün bağırdığını duydum.”',
        questions: [
          { q: 'Yük vagonu anahtarı neden cebinizde?', a: '“Valizlerimi kontrol etmek için kondüktörden ödünç almıştım.”' }
        ]
      },
      {
        suspect: 'Julian Blackwood',
        time: 'KAYIT #03 · 01:00',
        quote: '“Dr. Vane bana belgeleri sabah göstereceğini söylemişti, ona zarar vermem saçma olurdu.”',
        questions: [
          { q: 'Kırık fenerin yanında ne arıyordunuz?', a: '“Sesi duyup koridora fırladım, karanlıkta ayağım takıldı.”' }
        ]
      }
    ],
    culpritId: 'vivian',
    solution: '<h3>Gerçek Fail: Vivian Vance</h3><p>Vivian, tünel karanlığından yararlanarak mikrofilmi aldı ve Dr. Vane\'i yük vagonunda kilitli tutarak pencereden atlamış süsü verdi. Parmaklarındaki daktilo mürekkebi sahte telgrafı bizzat yazdığını kanıtladı.</p>'
  },
  {
    id: 'glass-archive',
    ref: 'CASE FILE / 003',
    location: 'ROYAL ARCHIVE · LONDON',
    titleHtml: 'Ashes of<br><em>Tomorrow</em>',
    shortTitle: 'Ashes of Tomorrow',
    summary: 'Kapalı devre kameraların 12 dakika boyunca karardığı gece, müzenin kilitli mahzeninden paha biçilemez bir günlük çalındı.',
    intro: 'Gece yarısı alarm sisteminin devre dışı kalmasıyla birlikte Kraliyet Arşivi\'nin en eski el yazması kayboldu. İçeride yalnızca üç görevli vardı.',
    victim: 'Curator Henry Finch',
    date: '03 DEC 2026',
    coverImg: 'study.jpg',
    sceneImg: 'mansion.jpg',
    difficulty: 'ZORLUK: YÜKSEK',
    timeline: [
      { time: '00:10', text: 'Güvenlik kameraları bakım moduna geçti.' },
      { time: '00:18', text: 'Mahzen kapısı kartlı geçişle açıldı.' },
      { time: '00:22', text: 'Alarm yeniden devreye girdi; küratör baygın halde bulundu.' }
    ],
    evidence: [
      {
        id: 'g1',
        icon: '💳',
        title: 'Klonlanmış Erişim Kartı',
        desc: 'Mahzen okuyucusunda küratörün yedek kartının sinyali kaydedilmiş.',
        detail: 'Kart yalnızca teknik odadaki terminalden kopyalanabiliyor.'
      },
      {
        id: 'g2',
        icon: '🧪',
        title: 'Kloroform Mendili',
        desc: 'Çöp kutusunda hafif kimyasal kokulu beyaz bir mendil bulundu.',
        detail: 'Üzerinde müzenin restorasyon laboratuvarına ait damga var.'
      },
      {
        id: 'g3',
        icon: '🕰️',
        title: 'Yanlış Ayarlı Sistem Saati',
        desc: 'Kamera kayıt sunucusunun saati 12 dakika ileri alınmış.',
        detail: 'Bunu yapabilmek için yönetici şifresi gerekiyor.'
      }
    ],
    suspects: [
      {
        id: 'julian',
        name: 'Julian Blackwood',
        role: 'ARŞİV ASİSTANI · 27',
        img: 'suspect_julian.jpg',
        bio: 'Gece vardiyasında restorasyon ve dijitalleştirme bölümünden sorumluydu.',
        motive: 'Laboratuvar erişimi ve teknik terminal yetkisi olan tek kişi.'
      },
      {
        id: 'hale',
        name: 'Arthur Hale',
        role: 'MÜZE MÜTEVELLİSİ · 54',
        img: 'suspect_hale.jpg',
        bio: 'Bağış kayıtlarını incelemek için geç saate kadar binadaydı.',
        motive: 'El yazmasındaki aile geçmişiyle ilgili bölümleri gizlemek istiyordu.'
      },
      {
        id: 'vivian',
        name: 'Vivian Vance',
        role: 'RESTORATÖR · 36',
        img: 'suspect_vivian.jpg',
        bio: 'El yazmasının bakımını yürüten baş uzman.',
        motive: 'Eserin sahte olduğunu fark etmişti ve itibarını korumak istiyordu.'
      }
    ],
    interviews: [
      {
        suspect: 'Julian Blackwood',
        time: 'KAYIT #01 · 01:10',
        quote: '“Teknik odaya kahve almak için uğradım, sunucuya dokunmadım.”',
        questions: [
          { q: 'Kart klonlama yazılımı neden sizin hesabınızdan çalıştırılmış?', a: '“Bilgisayarımı kilitlemeden masadan kalkmıştım, biri kullanmış olmalı!”' }
        ]
      },
      {
        suspect: 'Arthur Hale',
        time: 'KAYIT #02 · 01:25',
        quote: '“Üst kattaki toplantı odasından hiç ayrılmadım.”',
        questions: [
          { q: 'Ayakkabınızdaki mahzen tozu nereden geliyor?', a: '“Öğleden sonra küratörle birlikte aşağı inmiştik.”' }
        ]
      },
      {
        suspect: 'Vivian Vance',
        time: 'KAYIT #03 · 01:40',
        quote: '“Laboratuvar dolabının anahtarı akşamdan beri kayıptı.”',
        questions: [
          { q: 'Neden bunu güvenliğe bildirmediniz?', a: '“Önemsiz bir şey sandım, sabah rapor edecektim.”' }
        ]
      }
    ],
    culpritId: 'julian',
    solution: '<h3>Gerçek Fail: Julian Blackwood</h3><p>Julian hem laboratuvar kimyasallarına hem de teknik sunucuya erişimi olan tek kişiydi. Sistem saatini 12 dakika ileri alarak kendi vardiya girişini olay saatinden sonraya çekmeye çalıştı.</p>'
  }
];

const state = {
  currentCase: null,
  currentTab: 'overview',
  foundEvidence: JSON.parse(localStorage.getItem('tle_evidence') || '{}'),
  notes: JSON.parse(localStorage.getItem('tle_notes') || '{}'),
  noirSound: false
};

const homeView = document.getElementById('homeView');
const caseView = document.getElementById('caseView');
const resultView = document.getElementById('resultView');
const caseGrid = document.getElementById('caseGrid');
const tabContent = document.getElementById('tabContent');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

function switchView(view) {
  [homeView, caseView, resultView].forEach(v => v.classList.remove('active'));
  view.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCases() {
  caseGrid.innerHTML = CASES.map((c, idx) => `
    <article class="case-card" data-case="${c.id}">
      <div class="case-thumb">
        <img src="${c.coverImg}" alt="${c.shortTitle}">
        <span class="case-number">0${idx + 1}</span>
      </div>
      <div class="case-card-body">
        <span class="eyebrow">${c.location}</span>
        <h3>${c.shortTitle}</h3>
        <p>${c.summary}</p>
        <div class="card-foot">
          <span>${c.difficulty}</span>
          <b>DOSYAYI AÇ →</b>
        </div>
      </div>
    </article>
  `).join('');

  caseGrid.querySelectorAll('.case-card').forEach(card => {
    card.addEventListener('click', () => openCase(card.dataset.case));
  });
}

function openCase(caseId) {
  const found = CASES.find(c => c.id === caseId);
  if (!found) return;
  state.currentCase = found;
  state.currentTab = 'overview';

  document.getElementById('caseRef').textContent = found.ref;
  document.getElementById('caseLocation').textContent = found.location;
  document.getElementById('caseTitle').innerHTML = found.titleHtml;
  document.getElementById('caseIntro').textContent = found.intro;
  document.getElementById('victimName').textContent = found.victim;
  document.getElementById('caseDate').textContent = found.date;

  updateEvidenceCounter();
  setActiveTab('overview');
  switchView(caseView);
}

function updateEvidenceCounter() {
  const c = state.currentCase;
  if (!c) return;
  const collected = state.foundEvidence[c.id] || [];
  document.getElementById('evidenceCount').textContent = `${collected.length}/${c.evidence.length}`;
}

function setActiveTab(tabName) {
  state.currentTab = tabName;
  document.querySelectorAll('.tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  renderTab();
}

function renderTab() {
  const c = state.currentCase;
  if (!c) return;

  if (state.currentTab === 'overview') {
    tabContent.innerHTML = `
      <div class="overview-grid">
        <div class="panel">
          <h3 class="content-title">Olay Yeri Raporu</h3>
          <p class="subtext">${c.intro}</p>
          <img class="scene-img" src="${c.sceneImg}" alt="Olay yeri">
          <p class="subtext">Tüm kanıtları incelemek için <b>KANITLAR</b> sekmesine geç ve kartlara tıklayarak bulguları dosyana ekle.</p>
        </div>
        <div class="panel">
          <h3>Zaman Çizelgesi</h3>
          <div class="timeline">
            ${c.timeline.map(item => `
              <div class="timeline-item">
                <b>${item.time}</b>
                <p>${item.text}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (state.currentTab === 'evidence') {
    const collected = state.foundEvidence[c.id] || [];
    tabContent.innerHTML = `
      <h3 class="content-title">Toplanan Kanıtlar</h3>
      <p class="subtext">İncelemek ve dosyaya kaydetmek istediğin kanıt kartının üzerine tıkla.</p>
      <div class="evidence-grid">
        ${c.evidence.map(ev => {
          const isFound = collected.includes(ev.id);
          return `
            <div class="evidence-card ${isFound ? 'found' : ''}" data-ev="${ev.id}">
              ${isFound ? '<span class="found-tag">● İNCELENDİ</span>' : ''}
              <div class="ev-icon">${ev.icon}</div>
              <h3>${ev.title}</h3>
              <p>${ev.desc}</p>
              ${isFound ? `<p style="margin-top:10px;color:#d7c4a8;border-top:1px solid #39322c;padding-top:8px;"><b>Laboratuvar Notu:</b> ${ev.detail}</p>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    tabContent.querySelectorAll('.evidence-card').forEach(card => {
      card.addEventListener('click', () => {
        const evId = card.dataset.ev;
        const list = state.foundEvidence[c.id] || [];
        if (!list.includes(evId)) {
          list.push(evId);
          state.foundEvidence[c.id] = list;
          localStorage.setItem('tle_evidence', JSON.stringify(state.foundEvidence));
          updateEvidenceCounter();
          renderTab();
          showToast('Kanıt inceleme dosyasına eklendi.');
        }
      });
    });
  } else if (state.currentTab === 'suspects') {
    tabContent.innerHTML = `
      <h3 class="content-title">Şüpheli Profilleri</h3>
      <p class="subtext">Herkesin bir gerekçesi var, ancak yalnızca birinin hikâyesi zaman çizelgesiyle çelişiyor.</p>
      <div class="suspect-grid">
        ${c.suspects.map(s => `
          <div class="suspect-card">
            <img src="${s.img}" alt="${s.name}">
            <span class="suspect-role">${s.role}</span>
            <h3>${s.name}</h3>
            <p>${s.bio}</p>
            <p class="motive"><b>Olası Motivasyon:</b> ${s.motive}</p>
          </div>
        `).join('')}
      </div>
    `;
  } else if (state.currentTab === 'interviews') {
    tabContent.innerHTML = `
      <h3 class="content-title">Sorgu Kayıtları</h3>
      <p class="subtext">Çelişkileri yakalamak için şüphelilere ek sorular yönelt.</p>
      <div class="interview-list">
        ${c.interviews.map((iv, iIdx) => `
          <div class="interview">
            <div class="interview-head">
              <b>${iv.suspect}</b>
              <span>${iv.time}</span>
            </div>
            <div class="interview-body">
              <p class="quote">${iv.quote}</p>
              <div class="question-row">
                ${iv.questions.map((qObj, qIdx) => `
                  <button class="question-btn" data-iv="${iIdx}" data-q="${qIdx}">${qObj.q}</button>
                `).join('')}
              </div>
              <div class="answer" id="ans-${iIdx}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    tabContent.querySelectorAll('.question-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const iIdx = Number(btn.dataset.iv);
        const qIdx = Number(btn.dataset.q);
        const ansEl = document.getElementById(`ans-${iIdx}`);
        ansEl.textContent = c.interviews[iIdx].questions[qIdx].a;
        ansEl.classList.add('show');
      });
    });
  } else if (state.currentTab === 'notes') {
    const savedNote = state.notes[c.id] || '';
    tabContent.innerHTML = `
      <h3 class="content-title">Dedektif Notları & Nihai Karar</h3>
      <p class="subtext">İpuçlarını buraya not al ve hazır olduğunda faili suçla.</p>
      <textarea class="notes-area" id="detectiveNotes" placeholder="Şüpheli çelişkilerini, saatleri ve kanıt bağlantılarını buraya yaz...">${savedNote}</textarea>
      <div>
        <button class="btn btn-quiet save-note" id="saveNoteBtn">NOTLARI KAYDET</button>
      </div>

      <div class="accuse-box">
        <h3>Dosyayı Kapat: Faili Suçla</h3>
        <p>Kararını vermeden önce kanıtları ve ifadeleri karşılaştırdığından emin ol.</p>
        <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <select id="suspectSelect">
            <option value="">— Bir şüpheli seç —</option>
            ${c.suspects.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
          </select>
          <button class="btn btn-primary" id="accuseBtn">SUÇLAMAYI ONAYLA</button>
        </div>
      </div>
    `;

    document.getElementById('saveNoteBtn').addEventListener('click', () => {
      state.notes[c.id] = document.getElementById('detectiveNotes').value;
      localStorage.setItem('tle_notes', JSON.stringify(state.notes));
      showToast('Dedektif notları kaydedildi.');
    });

    document.getElementById('accuseBtn').addEventListener('click', () => {
      const selected = document.getElementById('suspectSelect').value;
      if (!selected) {
        showToast('Önce bir şüpheli seçmelisin.');
        return;
      }
      evaluateCase(selected);
    });
  }
}

function evaluateCase(selectedId) {
  const c = state.currentCase;
  const isCorrect = selectedId === c.culpritId;
  const chosenSuspect = c.suspects.find(s => s.id === selectedId);
  const solutionBox = document.getElementById('solutionBox');

  solutionBox.classList.add('hidden');
  solutionBox.innerHTML = c.solution;

  if (isCorrect) {
    document.getElementById('resultTitle').textContent = 'Doğru Tespit, Dedektif.';
    document.getElementById('resultText').textContent = `${chosenSuspect.name} hakkındaki suçlaman tüm kanıtlarla örtüştü. Dosya başarıyla kapatıldı.`;
  } else {
    document.getElementById('resultTitle').textContent = 'Yanlış İz.';
    document.getElementById('resultText').textContent = `${chosenSuspect.name} üzerindeki şüpheler yetersiz kaldı; gerçek fail karanlıkta kayboldu.`;
  }

  switchView(resultView);
}

document.querySelectorAll('[data-home]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    switchView(homeView);
  });
});

document.getElementById('openFirst').addEventListener('click', () => {
  openCase(CASES[0].id);
});

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
});

document.getElementById('revealBtn').addEventListener('click', () => {
  document.getElementById('solutionBox').classList.toggle('hidden');
});

document.getElementById('soundToggle').addEventListener('click', e => {
  state.noirSound = !state.noirSound;
  e.target.textContent = state.noirSound ? 'NOIR MODE: ON' : 'NOIR MODE';
  showToast(state.noirSound ? 'Noir atmosfer modu etkin.' : 'Noir atmosfer modu standart.');
});

renderCases();
