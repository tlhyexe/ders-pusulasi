import React from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, CalendarDays, ChartNoAxesColumnIncreasing, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, CirclePlus, Clock3, Download, GraduationCap, Pencil, Plus, Printer, RotateCcw, Search, Settings2, Sparkles, Target, Trash2, X } from 'lucide-react';
import './style.css';

const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const EN = {
  'Pazartesi':'Monday','Salı':'Tuesday','Çarşamba':'Wednesday','Perşembe':'Thursday','Cuma':'Friday','Cumartesi':'Saturday','Pazar':'Sunday',
  'HAFTALIK TAKİP':'WEEKLY TRACKER','ÇALIŞMA ALANIN':'YOUR WORKSPACE','Haftalık program':'Weekly plan','Deneme sonuçları':'Mock exam results','Branşlar':'Subjects','HAFTALAR':'WEEKS','Yeni hafta ekle':'Add a week','Otomatik kaydediliyor':'Saving automatically','Yedek al':'Export backup','Yedekten yükle':'Import backup','Benim çalışma alanım':'My workspace','Bu cihazda saklanır':'Saved on this device','Çalışma alanın':'Your workspace','Kişisel çalışma alanı':'Personal workspace','Dil':'Language','Dil seçimi':'Language selection','Türkçe':'Turkish',
  'DÜZENLİ ÇALIŞ, İLERLEMENİ GÖR':'STUDY CONSISTENTLY, SEE YOUR PROGRESS','Haftalık programın':'Your weekly plan','Her gün çözdüğün soruları kaydet, ilerlemeni adım adım takip et.':'Log your daily questions and track your progress.','Hafta ekle':'Add week','ŞU AN GÖRÜNTÜLENEN':'CURRENTLY VIEWING','Önceki hafta':'Previous week','Sonraki hafta':'Next week','Hafta ayarları':'Week settings','BU HAFTA TOPLAM':'WEEKLY TOTAL','soru':'questions','gün çalışma kaydı':'days logged','GÜNLÜK ORTALAMA':'DAILY AVERAGE','Çalıştığın günlere göre':'Based on days you studied','AKTİF BRANŞ':'ACTIVE SUBJECTS','Bu hafta soru çözülen':'With questions this week','EN VERİMLİ GÜN':'MOST PRODUCTIVE DAY','soru çözüldü':'questions solved',
  'Günlük soru girişi':'Daily question log','Gün seç, her branş için çözdüğün soru sayısını yaz.':'Choose a day and enter questions solved for each subject.','CANLI KAYIT':'LIVE SAVING','GÜNLÜK KAYIT':'DAILY LOG','toplam soru':'total questions','Önce branşlarını ekle':'Add your subjects first','Derslerini eklediğinde günlük soru giriş alanları burada görünecek.':'Add subjects to see daily entry fields here.','Branş ekle':'Add subject','Girişlerin otomatik kaydedilir':'Your entries are saved automatically','Branşları düzenle':'Manage subjects','Branş istatistikleri':'Subject statistics','Bu haftaki soru dağılımın':'Your questions this week','Tüm branşlar':'All subjects','Branş eklediğinde istatistiklerin burada oluşacak.':'Your statistics will appear here after you add subjects.','Haftalık çalışma ritmi':'Weekly study rhythm','Günlere göre çözdüğün toplam soru sayısı':'Total questions solved by day','BU HAFTA':'THIS WEEK','Küçük adımlar, büyük ilerlemeler.':'Small steps, big progress.','Veriler bu tarayıcıda saklanır.':'Your data is stored in this browser.',
  'Bu branş zaten ekli.':'This subject is already on your list.','Branş eklendi.':'Subject added.','Bu hafta zaten ekli.':'This week already exists.','Yeni hafta hazır.':'New week is ready.','Branş ve ilgili kayıtları silindi.':'Subject and its entries deleted.','En az bir hafta kalmalı.':'At least one week must remain.','Hafta silindi.':'Week deleted.','Dosyada branş veya hafta bilgisi bulunamadı.':'The file does not contain subject or week data.','Bu yedek mevcut ders ve deneme kayıtlarının yerini alacak. Devam edilsin mi?':'This backup will replace your current study and exam records. Continue?','Yedek başarıyla yüklendi.':'Backup imported.','Yedek dosyası indirildi.':'Backup downloaded.','Yedek açılamadı: ':'Could not import backup: ','Sunucu yanıt vermedi.':'The local server did not respond.','Uygulama klasörüne kaydedilemedi: ':'Could not save to the app folder: ','Bu klasörde saklanır':'Saved in this folder','Veriler uygulama klasörüne kaydedilir.':'Data is saved in the app folder.',
  'Deneme performans takibi':'MOCK EXAM TRACKER','DENEME PERFORMANS TAKİBİ':'MOCK EXAM TRACKER','Deneme sonuçların':'Your mock exam results','TYT ve AYT denemelerindeki doğru, yanlış ve netlerini kaydet.':'Track correct answers, incorrect answers, and net scores for TYT and AYT exams.','DENEMESİ':'EXAM','kayıtlı deneme':'exams recorded','NET ORTALAMASI':'AVERAGE NET','deneme başına':'per exam','Yeni deneme sonucu':'New mock exam result','Doğru ve yanlış sayılarını gir; net ve boş sayıları otomatik hesaplanır.':'Enter correct and incorrect answers; net and blank counts are calculated automatically.','OTOMATİK HESAPLAMA':'AUTO CALCULATION','Deneme adı':'Exam name','Örn. Türkiye geneli 3. deneme':'e.g. National mock exam 3','Tarih alanı':'Date','Tarih':'History','Coğrafya':'Geography','BRANŞ':'SUBJECT','SORU':'QUESTIONS','DOĞRU':'CORRECT','YANLIŞ':'INCORRECT','BOŞ':'BLANK','NET':'NET','doğru':'correct','yanlış':'incorrect','Net hesabı: doğru − yanlış ÷ 4':'Net score: correct − incorrect ÷ 4','Sonucu kaydet':'Save result','Deneme geçmişi':'Exam history','deneme kaydı':'exam records','Henüz kaydedilmiş deneme yok':'No exams recorded yet','KAYIT':'RECORDS','İlk denemeni kaydet':'Record your first exam','TYT veya AYT deneme sonuçlarını yukarıdaki forma girince gelişimini burada takip edebilirsin.':'Enter your TYT or AYT results above to track your progress here.','TOPLAM NET':'TOTAL NET','Branş ayrıntılarını gör':'View subject details','net':'net','Düzenli deneme takibi gelişimini görünür kılar.':'Regular exam tracking makes your progress visible.','Verilerin bu cihazda saklanır; yedek alıp taşıyabilirsin.':'Your data is stored on this device; export a backup to move it.',
  'Yeni hafta oluştur':'Create a new week','İstersen haftanın başlangıç tarihini seç; günlerin tarihleri otomatik hesaplanır.':'Optionally choose the week start date; dates for each day will be calculated automatically.','Hafta adı':'Week name','Pazartesi tarihi':'Monday date','Oluştur':'Create','haftasını yönet.':'week settings.','Hafta adı ve tarihi güncellendi.':'Week name and date updated.','Kaydet':'Save','Bu haftayı ve kayıtlarını sil':'Delete this week and its entries','Branşlarını düzenle':'Manage subjects','Programında takip etmek istediğin dersleri ekle.':'Add the subjects you want to track.','Örn. Matematik':'e.g. Mathematics','Ekle':'Add','Henüz branş eklemedin.':'You have not added any subjects yet.','Hafta adı güncellendi.':'Week name updated.','Uygulama açılamadı':'Could not open the app','Sayfayı yenilemeyi dene. Sorun sürerse bu hata bilgisini paylaş:':'Try refreshing the page. If the problem continues, share this error:',
  'Türkçe':'Turkish','Sosyal Bilimler':'Social Sciences','Temel Matematik':'Basic Mathematics','Fen Bilimleri':'Science','Matematik':'Mathematics','Fizik':'Physics','Kimya':'Chemistry','Biyoloji':'Biology','Türk Dili ve Edebiyatı':'Turkish Language and Literature','Tarih-1':'History 1','Coğrafya-1':'Geography 1','Tarih-2':'History 2','Coğrafya-2':'Geography 2','Felsefe Grubu':'Philosophy Group','Din Kültürü':'Religious Culture','TYT Denemesi':'TYT Mock Exam','AYT Denemesi':'AYT Mock Exam','Konu defteri':'Topic notebook','Yanlış ve eksik konularını kaydet, tekrar durumunu takip et.':'Record missed and incomplete topics and track your review.','Konu ekle':'Add topic','Yanlış yaptım':'Answered incorrectly','Eksik konu':'Topic to study','Kısa not (isteğe bağlı)':'Short note (optional)','Notunu yaz...':'Add a note...','Kayıt türü':'Record type','Tekrar bekliyor':'Needs review','Tekrar edildi':'Reviewed','Açık kayıtlar':'Open items','Tamamlananlar':'Completed','Tümü':'All','Henüz konu kaydı yok':'No topics recorded yet','İlk konu kaydını ekle':'Add your first topic','Kaydı tamamlandı işaretle':'Mark this item as reviewed','Kaydı yeniden aç':'Reopen this item','Konu kaydını sil':'Delete topic record','Kayıt eklendi.':'Topic added.','Haftalık rapor':'Weekly report','PDF indir':'Print / save PDF','Excel raporu indir':'Download Excel report','Excel (CSV) raporu indir':'Download Excel report (CSV)','Branş / gün':'Subject / day','Haftalık toplam':'Weekly total','Günlük toplam':'Daily total','Excel ile açılabilen CSV dosyası':'CSV file that opens in Excel','NET GELİŞİMİ':'NET PROGRESS','Deneme ekledikçe net gelişimin burada görünür.':'Your net progress will appear here as you add mock exams.','Toplam net':'Total net','Felsefe':'Philosophy','Ders':'Exam','Konu adı':'Topic name','Konu kayıtların':'Your topic records','Filtrelerle eşleşen kayıt yok':'No matching records','Filtrelerini değiştir veya temizle.':'Change or clear your filters.','İlk kaydını ekle':'Add your first record','Ara':'Search','Yeni konu kaydı':'New topic record','Konu kaydını düzenle':'Edit topic record','Konuda veya notta ara...':'Search topics or notes...','Tüm sınavlar':'All exams','Tüm kayıt türleri':'All record types','Yanlış':'Incorrect','Eksik':'Incomplete','Tekrar edilecek':'To review','Üzerinde çalışıyorum':'In progress','Tamamlandı':'Completed','Açık konular':'Open topics','Aramada eşleşen kayıt yok':'No matching records','Henüz konu kaydı yok':'No topic records yet','Filtreleri temizle':'Clear filters','İptal':'Cancel','Düzenle':'Edit','Konu veya kazanım':'Topic or learning objective','Durum':'Status','Bekleyen':'Pending','Çalışılıyor':'In progress','Tamamlanan':'Completed','Uygulama başlatılamadı':'Could not start the app','Açılış dosyası yüklenemedi. Aşağıdaki hata bilgisini paylaş:':'The app could not load. Share this error message:',
  'Hafta seç':'Select week','soru sayısı':'question count','branşını sil':'Delete subject','Kapat':'Close','gün çalışma kaydı':'days logged','En az bir branş için doğru veya yanlış sayısı gir.':'Enter correct or incorrect answers for at least one subject.','doğru ve yanlış toplamı':'The correct and incorrect total for this subject must not exceed','soruyu geçemez.':'questions.','TYT DENEMESİ':'TYT EXAMS','TYT NET ORTALAMASI':'TYT AVERAGE NET','AYT DENEMESİ':'AYT EXAMS','AYT NET ORTALAMASI':'AYT AVERAGE NET','Girişlerin otomatik kaydedilir':'Your entries are saved automatically','Branş eklediğinde istatistiklerin burada oluşacak.':'Your statistics will appear here after you add subjects.','Veriler bu cihazda saklanır':'Data is saved on this device','Deneme kaydını sil':'Delete exam record','Branş ekle':'Add subject','Hafta ayarları':'Week settings','Branş adını gir':'Enter a subject name','Branş sil':'Delete subject'
};
const tr = (value, language) => language === 'en' ? (EN[value] ?? value) : value;
const LOCALE = { tr: 'tr-TR', en: 'en-US' };
const PALETTE = ['#658a72', '#c9875c', '#7e84bb', '#c26f73', '#69a0a0', '#b09a56', '#9c78a6', '#6689ad'];
const uid = () => globalThis.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const EXAM_SUBJECTS = {
  TYT: [
    { name: 'Türkçe', questions: 40, group: 'Türkçe' },
    { name: 'Tarih', questions: 5, group: 'Sosyal Bilimler' },
    { name: 'Coğrafya', questions: 5, group: 'Sosyal Bilimler' },
    { name: 'Felsefe', questions: 5, group: 'Sosyal Bilimler' },
    { name: 'Din Kültürü', questions: 5, group: 'Sosyal Bilimler' },
    { name: 'Temel Matematik', questions: 40, group: 'Temel Matematik' },
    { name: 'Fizik', questions: 7, group: 'Fen Bilimleri' },
    { name: 'Kimya', questions: 7, group: 'Fen Bilimleri' },
    { name: 'Biyoloji', questions: 6, group: 'Fen Bilimleri' }
  ],
  AYT: [{ name: 'Matematik', questions: 40 }, { name: 'Fizik', questions: 14 }, { name: 'Kimya', questions: 13 }, { name: 'Biyoloji', questions: 13 }, { name: 'Türk Dili ve Edebiyatı', questions: 24 }, { name: 'Tarih-1', questions: 10 }, { name: 'Coğrafya-1', questions: 6 }, { name: 'Tarih-2', questions: 11 }, { name: 'Coğrafya-2', questions: 11 }, { name: 'Felsefe Grubu', questions: 12 }, { name: 'Din Kültürü', questions: 6 }]
};
const initial = (language = 'tr') => {
  const weekId = uid();
  return { subjects: [], weeks: [{ id: weekId, name: language === 'en' ? 'Week 1' : '1. Hafta', start: '', end: '', entries: {} }], selected: weekId, examResults: [], topicNotes: [] };
};
const shiftDate = (value, amount) => {
  if (!value) return '';
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day + amount, 12);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
const formatWeekDate = (value, amount = 0, language = 'tr') => {
  if (!value) return '';
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(LOCALE[language], { day: 'numeric', month: 'short' }).format(new Date(year, month - 1, day + amount, 12));
};
function loadLanguage() { try { return globalThis.localStorage?.getItem('derspusulasi-publish-language') === 'en' ? 'en' : 'tr'; } catch { return 'tr'; } }
function normalizeData(input, message = 'Dosyada branş veya hafta bilgisi bulunamadı.') {
  const source = input?.app === 'Ders Pusulası' && input?.data && typeof input.data === 'object' ? input.data : input;
  if (!source || !Array.isArray(source.weeks) || source.weeks.length === 0 || !Array.isArray(source.subjects)) {
    throw new Error(message);
  }
  return {
    ...source,
    examResults: Array.isArray(source.examResults) ? source.examResults : [],
    topicNotes: Array.isArray(source.topicNotes) ? source.topicNotes.filter(note => note && typeof note === 'object').map(note => { const status = ['todo', 'doing', 'done'].includes(note.status) ? note.status : note.done ? 'done' : 'todo'; return { ...note, status, done: status === 'done' }; }) : [],
    selected: source.weeks.some(w => w.id === source.selected) ? source.selected : source.weeks[0].id
  };
}
function loadData(language = 'tr') {
  try {
    const saved = JSON.parse(globalThis.localStorage?.getItem('derspusulasi-publish-v1') || 'null');
    if (saved?.weeks?.length) return normalizeData(saved);
  } catch {}
  return initial(language);
}
const format = (n, language = 'tr') => new Intl.NumberFormat(LOCALE[language]).format(n || 0);

function App() {
  const [language, setLanguage] = React.useState(loadLanguage);
  const t = value => tr(value, language);
  const number = value => format(value, language);
  const [data, setData] = React.useState(() => loadData(language));
  const [portableMode, setPortableMode] = React.useState(false);
  const [page, setPage] = React.useState('weekly');
  const [dialog, setDialog] = React.useState(null);
  const [subjectDraft, setSubjectDraft] = React.useState('');
  const [weekDraft, setWeekDraft] = React.useState('');
  const [weekStartDraft, setWeekStartDraft] = React.useState('');
  const [toast, setToast] = React.useState('');
  const importRef = React.useRef(null);
  const [activeDay, setActiveDay] = React.useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);
  const week = data.weeks.find(w => w.id === data.selected) || data.weeks[0];
  React.useEffect(() => {
    if (window.location.protocol === 'file:') return;
    let cancelled = false;
    fetch('/api/data', { cache: 'no-store' }).then(async response => {
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return;
      const saved = await response.json();
      if (cancelled) return;
      if (saved === null) {
        setData(initial(language));
        setPortableMode(true);
        return;
      }
      const normalized = normalizeData(saved, t('Dosyada branş veya hafta bilgisi bulunamadı.'));
      setData(normalized);
      setPortableMode(true);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);
  React.useEffect(() => { try { globalThis.localStorage?.setItem('derspusulasi-publish-v1', JSON.stringify(data)); } catch {} }, [data]);
  React.useEffect(() => {
    if (!portableMode) return;
    const timer = setTimeout(() => fetch('/api/data', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(response => { if (!response.ok) throw new Error(t('Sunucu yanıt vermedi.')); }).catch(error => setToast(`${t('Uygulama klasörüne kaydedilemedi: ')}${error.message}`)), 250);
    return () => clearTimeout(timer);
  }, [data, portableMode, language]);
  React.useEffect(() => { try { globalThis.localStorage?.setItem('derspusulasi-publish-language', language); } catch {} }, [language]);
  React.useEffect(() => { document.documentElement.lang = language; document.title = 'Ders Pusulası'; }, [language]);
  React.useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2400); return () => clearTimeout(t); } }, [toast]);
  const update = fn => setData(prev => fn(prev));
  const addSubject = e => {
    e?.preventDefault(); const name = subjectDraft.trim(); if (!name) return;
    if (data.subjects.some(s => s.name.toLocaleLowerCase(language === 'tr' ? 'tr' : 'en') === name.toLocaleLowerCase(language === 'tr' ? 'tr' : 'en'))) { setToast(t('Bu branş zaten ekli.')); return; }
    update(d => ({ ...d, subjects: [...d.subjects, { id: uid(), name, color: PALETTE[d.subjects.length % PALETTE.length] }] }));
    setSubjectDraft(''); setDialog(null); setToast(t('Branş eklendi.'));
  };
  const addWeek = e => {
    e?.preventDefault(); const name = weekDraft.trim() || (language === 'en' ? `Week ${data.weeks.length + 1}` : `${data.weeks.length + 1}. Hafta`);
    if (data.weeks.some(w => w.name.toLocaleLowerCase(language === 'tr' ? 'tr' : 'en') === name.toLocaleLowerCase(language === 'tr' ? 'tr' : 'en'))) { setToast(t('Bu hafta zaten ekli.')); return; }
    const w = { id: uid(), name, start: weekStartDraft, end: shiftDate(weekStartDraft, 6), entries: {} };
    update(d => ({ ...d, weeks: [...d.weeks, w], selected: w.id })); setWeekDraft(''); setWeekStartDraft(''); setDialog(null); setToast(t('Yeni hafta hazır.'));
  };
  const setCount = (day, subjectId, value) => {
    const count = value === '' ? '' : Math.max(0, Math.min(99999, Number.parseInt(value, 10) || 0));
    update(d => ({ ...d, weeks: d.weeks.map(w => w.id !== week.id ? w : { ...w, entries: { ...w.entries, [day]: { ...(w.entries[day] || {}), [subjectId]: count } } }) }));
  };
  const removeSubject = id => {
    update(d => ({ ...d, subjects: d.subjects.filter(s => s.id !== id), weeks: d.weeks.map(w => ({ ...w, entries: Object.fromEntries(Object.entries(w.entries).map(([day, vals]) => [day, Object.fromEntries(Object.entries(vals).filter(([sid]) => sid !== id))])) })) }));
    setDialog(null); setToast(t('Branş ve ilgili kayıtları silindi.'));
  };
  const removeWeek = id => {
    if (data.weeks.length === 1) { setToast(t('En az bir hafta kalmalı.')); return; }
    const weeks = data.weeks.filter(w => w.id !== id);
    update(d => ({ ...d, weeks, selected: d.selected === id ? weeks[0].id : d.selected })); setDialog(null); setToast(t('Hafta silindi.'));
  };
  const subjectTotals = data.subjects.map(s => ({ ...s, total: DAYS.reduce((sum, day) => sum + (Number(week.entries[day]?.[s.id]) || 0), 0) }));
  const dayTotals = DAYS.map(day => data.subjects.reduce((sum, s) => sum + (Number(week.entries[day]?.[s.id]) || 0), 0));
  const total = subjectTotals.reduce((sum, s) => sum + s.total, 0);
  const activeTotal = dayTotals[activeDay] || 0;
  const maxSubject = Math.max(1, ...subjectTotals.map(s => s.total));
  const maxDay = Math.max(1, ...dayTotals);
  const doneDays = dayTotals.filter(n => n > 0).length;
  const changeWeek = direction => { const idx = data.weeks.findIndex(w => w.id === week.id); const next = data.weeks[Math.max(0, Math.min(data.weeks.length - 1, idx + direction))]; if (next) update(d => ({ ...d, selected: next.id })); };
  const exportWeekCsv = () => {
    const rows = [
      [t('Haftalık rapor'), week.name],
      [t(language === 'en' ? 'Tarih alanı' : 'Tarih'), week.start ? formatWeekDate(week.start, 0, language) + ' – ' + formatWeekDate(week.start, 6, language) : ''],
      [t('Branş / gün'), ...DAYS.map(day => t(day)), t('Haftalık toplam')],
      ...subjectTotals.map(subject => [subject.name, ...DAYS.map(day => Number(week.entries[day]?.[subject.id]) || 0), subject.total]),
      [t('Günlük toplam'), ...dayTotals, total]
    ];
    const csv = '\uFEFF' + rows.map(row => row.map(value => '"' + String(value ?? '').replaceAll('"', '""') + '"').join(';')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ders-Pusulasi-' + week.name.replace(/[^a-z0-9_-]+/gi, '-') + '-raporu.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ders-Pusulasi-Yedek-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setToast(t('Yedek dosyası indirildi.'));
  };
  const importData = async e => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const incoming = normalizeData(JSON.parse(await file.text()), t('Dosyada branş veya hafta bilgisi bulunamadı.'));
      if (!window.confirm(t('Bu yedek mevcut ders ve deneme kayıtlarının yerini alacak. Devam edilsin mi?'))) return;
      setData(incoming);
      setToast(t('Yedek başarıyla yüklendi.'));
    } catch (error) { setToast(t('Yedek açılamadı: ') + error.message); }
  };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><GraduationCap size={20}/></div><div><b>DERS PUSULASI</b><span>{t('HAFTALIK TAKİP')}</span><small className="version-badge">BETA 1.0</small></div></div>
      <div className="side-section"><span className="section-label">{t('ÇALIŞMA ALANIN')}</span><button className={`side-link ${page === 'weekly' ? 'selected' : ''}`} onClick={() => setPage('weekly')}><CalendarDays size={17}/> {t('Haftalık program')}</button><button className={`side-link ${page === 'exams' ? 'selected' : ''}`} onClick={() => setPage('exams')}><ChartNoAxesColumnIncreasing size={17}/> {t('Deneme sonuçları')} <span className="side-count">{(data.examResults || []).length}</span></button><button className={page === 'topics' ? 'side-link selected' : 'side-link'} onClick={() => setPage('topics')}><BookOpen size={17}/> {t('Konu defteri')} <span className="side-count">{(data.topicNotes || []).filter(note => !note.done).length}</span></button><button className="side-link" onClick={() => { setPage('weekly'); setDialog('subjects'); }}><BookOpen size={17}/> {t('Branşlar')} <span className="side-count">{data.subjects.length}</span></button></div>
      {page === 'weekly' && <div className="week-nav"><div className="section-label week-label">{t('HAFTALAR')} <button className="icon-button tiny" aria-label={t('Hafta ekle')} onClick={() => { setWeekStartDraft(''); setDialog('addWeek'); }}><Plus size={16}/></button></div>
        {data.weeks.map((w, i) => <button key={w.id} className={`week-link ${w.id === week.id ? 'current' : ''}`} onClick={() => update(d => ({ ...d, selected: w.id }))}><span className="week-index">{String(i + 1).padStart(2, '0')}</span><span>{w.name}{w.start && <small className="week-nav-date">{formatWeekDate(w.start, 0, language)} – {formatWeekDate(w.start, 6, language)}</small>}</span></button>)}
        <button className="add-week-link" onClick={() => { setWeekDraft(language === 'en' ? `Week ${data.weeks.length + 1}` : `${data.weeks.length + 1}. Hafta`); setWeekStartDraft(''); setDialog('addWeek'); }}><CirclePlus size={15}/> {t('Yeni hafta ekle')}</button>
      </div>}
      <div className="sidebar-bottom"><div className="save-mark"><span className="save-dot"/> {t('Otomatik kaydediliyor')}</div><button className="side-link" onClick={exportData}><Settings2 size={17}/> {t('Yedek al')}</button><button className="side-link import-link" onClick={() => importRef.current?.click()}><BookOpen size={17}/> {t('Yedekten yükle')}</button><input ref={importRef} hidden type="file" accept=".json,application/json" onChange={importData}/><div className="profile"><div className="profile-avatar">D</div><div><b>{t('Benim çalışma alanım')}</b><span>{portableMode ? t('Bu klasörde saklanır') : t('Bu cihazda saklanır')}</span></div><Sparkles size={15} className="profile-spark"/></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumbs">{t('Çalışma alanın')} <ChevronRight size={14}/> <b>{page === 'weekly' ? t('Haftalık program') : page === 'exams' ? t('Deneme sonuçları') : t('Konu defteri')}</b></div><div className="topbar-tools"><label className="language-picker"><span>{t('Dil')}</span><select value={language} onChange={e => setLanguage(e.target.value)} aria-label={t('Dil seçimi')}><option value="tr">Türkçe</option><option value="en">English</option></select></label><div className="local-badge"><span/> {t('Kişisel çalışma alanı')}</div></div></header>
      <div className="page-wrap">
        {page === 'exams' ? <ExamPage results={data.examResults || []} language={language} t={t} onAdd={result => update(d => ({ ...d, examResults: [result, ...(d.examResults || [])] }))} onDelete={id => update(d => ({ ...d, examResults: (d.examResults || []).filter(r => r.id !== id) }))}/> : page === 'topics' ? <TopicPage notes={data.topicNotes || []} language={language} t={t} onSave={note => update(d => ({ ...d, topicNotes: (d.topicNotes || []).some(item => item.id === note.id) ? (d.topicNotes || []).map(item => item.id === note.id ? note : item) : [note, ...(d.topicNotes || [])] }))} onStatus={(id, status) => update(d => ({ ...d, topicNotes: (d.topicNotes || []).map(note => note.id === id ? { ...note, status, done: status === 'done' } : note) }))} onDelete={id => update(d => ({ ...d, topicNotes: (d.topicNotes || []).filter(note => note.id !== id) }))}/> : <>
        <section className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> {t('DÜZENLİ ÇALIŞ, İLERLEMENİ GÖR')}</div><h1>{t('Haftalık programın')}</h1><p>{t('Her gün çözdüğün soruları kaydet, ilerlemeni adım adım takip et.')}</p></div><div className="weekly-report-actions"><button className="outline-button" onClick={() => window.print()}><Printer size={15}/> {t('PDF indir')}</button><button className="outline-button" onClick={exportWeekCsv}><Download size={15}/> {t('Excel (CSV) raporu indir')}</button><button className="primary-button" onClick={() => { setWeekDraft(language === 'en' ? 'Week ' + (data.weeks.length + 1) : (data.weeks.length + 1) + '. Hafta'); setWeekStartDraft(''); setDialog('addWeek'); }}><Plus size={17}/> {t('Hafta ekle')}</button></div></section>
        <section className="week-toolbar"><div className="week-title"><div className="week-cal-icon"><CalendarDays size={19}/></div><div><span>{t('ŞU AN GÖRÜNTÜLENEN')}</span><select aria-label={t('Hafta seç')} value={week.id} onChange={e => update(d => ({ ...d, selected: e.target.value }))}>{data.weeks.map(w => <option value={w.id} key={w.id}>{w.name}</option>)}</select>{week.start && <small className="week-range">{formatWeekDate(week.start, 0, language)} – {formatWeekDate(week.start, 6, language)}</small>}</div><ChevronDown size={15} className="select-chevron"/></div><div className="week-actions"><button className="icon-button" onClick={() => changeWeek(-1)} disabled={data.weeks.findIndex(w => w.id === week.id) === 0} aria-label={t('Önceki hafta')}><ChevronLeft size={18}/></button><span>{data.weeks.findIndex(w => w.id === week.id) + 1} / {data.weeks.length}</span><button className="icon-button" onClick={() => changeWeek(1)} disabled={data.weeks.findIndex(w => w.id === week.id) === data.weeks.length - 1} aria-label={t('Sonraki hafta')}><ChevronRight size={18}/></button><i/><button className="icon-button" title={t('Hafta ayarları')} onClick={() => { setWeekDraft(week.name); setWeekStartDraft(week.start || ''); setDialog('weekSettings'); }}><Settings2 size={17}/></button></div></section>
        <section className="stats-grid"><article className="stat-card total-card"><div className="stat-top"><span>{t('BU HAFTA TOPLAM')}</span><div className="stat-icon green"><Target size={17}/></div></div><div className="stat-value">{number(total, language)} <small>{t('soru')}</small></div><div className="stat-foot"><span className="stat-dot green-dot"/> {number(doneDays, language)} {t('gün çalışma kaydı')}</div><div className="total-decoration"/></article><article className="stat-card"><div className="stat-top"><span>{t('GÜNLÜK ORTALAMA')}</span><div className="stat-icon orange"><ChartNoAxesColumnIncreasing size={17}/></div></div><div className="stat-value">{number(doneDays ? Math.round(total / doneDays) : 0, language)} <small>{t('soru')}</small></div><div className="stat-foot">{t('Çalıştığın günlere göre')}</div></article><article className="stat-card"><div className="stat-top"><span>{t('AKTİF BRANŞ')}</span><div className="stat-icon purple"><BookOpen size={17}/></div></div><div className="stat-value">{number(subjectTotals.filter(s => s.total > 0).length, language)} <small>/ {number(data.subjects.length, language)}</small></div><div className="stat-foot">{t('Bu hafta soru çözülen')}</div></article><article className="stat-card"><div className="stat-top"><span>{t('EN VERİMLİ GÜN')}</span><div className="stat-icon blue"><Clock3 size={17}/></div></div><div className="stat-value day-value">{total ? t(DAYS[dayTotals.indexOf(Math.max(...dayTotals))]) : '—'}</div><div className="stat-foot">{number(Math.max(...dayTotals), language)} {t('soru çözüldü')}</div></article></section>
        <section className="work-grid"><article className="panel daily-panel"><div className="panel-heading"><div><h2>{t('Günlük soru girişi')}</h2><p>{t('Gün seç, her branş için çözdüğün soru sayısını yaz.')}</p></div><span className="entry-pill"><span/> {t('CANLI KAYIT')}</span></div><div className="day-tabs">{DAYS.map((day, i) => <button key={day} onClick={() => setActiveDay(i)} className={activeDay === i ? 'active' : ''}><span className="day-short">{t(day).slice(0, 3)}</span><span className="day-calendar-date">{formatWeekDate(week.start, i, language) || '—'}</span><span className="day-number">{dayTotals[i] ? number(dayTotals[i], language) : '—'}</span>{dayTotals[i] > 0 && <i/>}</button>)}</div><div className="selected-day"><div><span className="day-kicker">{t('GÜNLÜK KAYIT')}</span><h3>{t(DAYS[activeDay])}{week.start && <small className="selected-date"> · {formatWeekDate(week.start, activeDay, language)}</small>}</h3></div><div className="day-total"><b>{number(activeTotal, language)}</b><span>{t('toplam soru')}</span></div></div>
          {data.subjects.length === 0 ? <div className="empty-state"><div className="empty-icon"><BookOpen size={21}/></div><b>{t('Önce branşlarını ekle')}</b><p>{t('Derslerini eklediğinde günlük soru giriş alanları burada görünecek.')}</p><button className="outline-button" onClick={() => setDialog('subjects')}><Plus size={15}/> {t('Branş ekle')}</button></div> : <div className="subject-entry-list">{data.subjects.map((s, i) => <label className="subject-entry" key={s.id}><span className="subject-color" style={{ background: s.color }}/><span className="subject-name">{s.name}</span><span className="number-wrap"><input type="number" inputMode="numeric" min="0" max="99999" placeholder="0" aria-label={`${t(DAYS[activeDay])} ${s.name} ${t('soru sayısı')}`} value={week.entries[DAYS[activeDay]]?.[s.id] ?? ''} onChange={e => setCount(DAYS[activeDay], s.id, e.target.value)}/><span>{t('soru')}</span></span></label>)}</div>}
          <div className="daily-footer"><span><span className="keyboard-hint">↵</span> {t('Girişlerin otomatik kaydedilir')}</span><button onClick={() => setDialog('subjects')}><Settings2 size={14}/> {t('Branşları düzenle')}</button></div></article>
          <article className="panel subject-panel"><div className="panel-heading"><div><h2>{t('Branş istatistikleri')}</h2><p>{t('Bu haftaki soru dağılımın')}</p></div><button className="icon-button" aria-label={t('Branş ekle')} onClick={() => setDialog('subjects')}><Plus size={17}/></button></div>{subjectTotals.length ? <><div className="subject-stats">{subjectTotals.map(s => <div className="subject-stat" key={s.id}><div className="subject-stat-top"><span><i style={{ background: s.color }}/>{s.name}</span><b>{number(s.total)} <small>{t('soru')}</small></b></div><div className="progress-track"><div style={{ width: `${s.total ? Math.max(3, s.total / maxSubject * 100) : 0}%`, background: s.color }}/></div></div>)}</div><div className="subject-total-foot"><span>{t('Tüm branşlar')}</span><b>{number(total)} <small>{t('soru')}</small></b></div></> : <div className="empty-compact"><BookOpen size={19}/><span>{t('Branş eklediğinde istatistiklerin burada oluşacak.')}</span><button onClick={() => setDialog('subjects')}>{t('Branş ekle')} <ChevronRight size={14}/></button></div>}</article></section>
        <section className="panel chart-panel"><div className="panel-heading chart-heading"><div><h2>{t('Haftalık çalışma ritmi')}</h2><p>{t('Günlere göre çözdüğün toplam soru sayısı')}</p></div><div className="chart-total"><b>{number(total)}</b><span>{t('BU HAFTA')}</span></div></div><div className="bar-chart">{DAYS.map((day, i) => <button key={day} className={`bar-column ${activeDay === i ? 'chosen' : ''}`} onClick={() => setActiveDay(i)} title={`${t(day)}: ${number(dayTotals[i])} ${t('soru')}`}><div className="bar-area"><span className="bar-value">{dayTotals[i] ? number(dayTotals[i]) : ''}</span><div className="bar-track"><i style={{ height: `${dayTotals[i] ? Math.max(5, dayTotals[i] / maxDay * 100) : 3}%` }}/></div></div><span className="bar-label">{t(day)}</span></button>)}</div></section>
        <footer className="page-footer"><span><span className="footer-leaf">✳</span> {t('Küçük adımlar, büyük ilerlemeler.')}</span><span>{portableMode ? t('Veriler uygulama klasörüne kaydedilir.') : t('Veriler bu tarayıcıda saklanır.')}</span></footer>
        <section className="weekly-print-report" aria-hidden="true"><h1>Ders Pusulası · {week.name}</h1><p>{t('Haftalık rapor')}{week.start ? ' · ' + formatWeekDate(week.start, 0, language) + ' – ' + formatWeekDate(week.start, 6, language) : ''}</p><table><thead><tr><th>{t('Branş / gün')}</th>{DAYS.map(day => <th key={day}>{t(day)}</th>)}<th>{t('Haftalık toplam')}</th></tr></thead><tbody>{subjectTotals.map(subject => <tr key={subject.id}><th>{subject.name}</th>{DAYS.map(day => <td key={day}>{number(Number(week.entries[day]?.[subject.id]) || 0)}</td>)}<td><b>{number(subject.total)}</b></td></tr>)}<tr className="print-total"><th>{t('Günlük toplam')}</th>{dayTotals.map((dayTotal, i) => <td key={i}>{number(dayTotal)}</td>)}<td><b>{number(total)}</b></td></tr></tbody></table></section>
        </>}
      </div>
    </main>
    {dialog && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setDialog(null); }}><section className="modal-card"><button className="modal-close icon-button" onClick={() => setDialog(null)} aria-label={t('Kapat')}><X size={18}/></button>{dialog === 'subjects' ? <><div className="modal-icon"><BookOpen size={20}/></div><h2>{t('Branşlarını düzenle')}</h2><p className="modal-desc">{t('Programında takip etmek istediğin dersleri ekle.')}</p><form className="add-form" onSubmit={addSubject}><input autoFocus value={subjectDraft} onChange={e => setSubjectDraft(e.target.value)} placeholder={t('Örn. Matematik')}/><button className="primary-button" type="submit"><Plus size={16}/> {t('Ekle')}</button></form>{data.subjects.length ? <div className="manage-list">{data.subjects.map(s => <div key={s.id}><span className="subject-color" style={{ background: s.color }}/><span>{s.name}</span><button className="icon-button danger" title={`${s.name} ${t('branşını sil')}`} onClick={() => removeSubject(s.id)}><Trash2 size={15}/></button></div>)}</div> : <div className="modal-empty">{t('Henüz branş eklemedin.')}</div>}</> : dialog === 'addWeek' ? <><div className="modal-icon"><CalendarDays size={20}/></div><h2>{t('Yeni hafta oluştur')}</h2><p className="modal-desc">{t('İstersen haftanın başlangıç tarihini seç; günlerin tarihleri otomatik hesaplanır.')}</p><form className="week-add-form" onSubmit={addWeek}><label>{t('Hafta adı')}<input autoFocus value={weekDraft} onChange={e => setWeekDraft(e.target.value)} placeholder={language === 'en' ? `Week ${data.weeks.length + 1}` : `${data.weeks.length + 1}. Hafta`}/></label><label>{t('Pazartesi tarihi')}<input type="date" value={weekStartDraft} onChange={e => setWeekStartDraft(e.target.value)}/></label><button className="primary-button" type="submit"><Plus size={16}/> {t('Oluştur')}</button></form></> : <><div className="modal-icon"><Settings2 size={20}/></div><h2>{t('Hafta ayarları')}</h2><p className="modal-desc">{language === 'en' ? `${week.name} settings.` : `${week.name} haftasını yönet.`}</p><form className="week-rename" onSubmit={e => { e.preventDefault(); const v = weekDraft.trim(); update(d => ({ ...d, weeks: d.weeks.map(w => w.id === week.id ? { ...w, name: v || w.name, start: weekStartDraft, end: shiftDate(weekStartDraft, 6) } : w) })); setDialog(null); setToast(t('Hafta adı ve tarihi güncellendi.')); }}><label>{t('Hafta adı')}</label><input value={weekDraft} onChange={e => setWeekDraft(e.target.value)} /><label>{t('Pazartesi tarihi')}</label><input type="date" value={weekStartDraft} onChange={e => setWeekStartDraft(e.target.value)}/><button className="primary-button" type="submit">{t('Kaydet')}</button></form><button className="delete-week" onClick={() => removeWeek(week.id)}><Trash2 size={15}/> {t('Bu haftayı ve kayıtlarını sil')}</button></>}</section></div>}
    {toast && <div className="toast">{toast}</div>}
  </div>;
}

function ExamPage({ results, onAdd, onDelete, language, t }) {
  const number = value => format(value, language);
  const [type, setType] = React.useState('TYT');
  const [examName, setExamName] = React.useState('');
  const [date, setDate] = React.useState(new Date().toISOString().slice(0, 10));
  const [answers, setAnswers] = React.useState({});
  const [error, setError] = React.useState('');
  const subjects = EXAM_SUBJECTS[type];
  const setAnswer = (subject, key, value) => setAnswers(prev => ({ ...prev, [subject]: { ...(prev[subject] || {}), [key]: value === '' ? '' : Math.max(0, Number.parseInt(value, 10) || 0) } }));
  const sumNets = result => (Array.isArray(result.scores) ? result.scores : []).reduce((sum, score) => sum + (Number(score.correct) || 0) - (Number(score.wrong) || 0) / 4, 0);
  const save = e => {
    e.preventDefault();
    const scores = subjects.map(subject => ({ name: subject.name, questions: subject.questions, correct: Number(answers[subject.name]?.correct) || 0, wrong: Number(answers[subject.name]?.wrong) || 0 }));
    if (scores.every(score => score.correct === 0 && score.wrong === 0)) { setError(t('En az bir branş için doğru veya yanlış sayısı gir.')); return; }
    const invalid = scores.find(score => score.correct + score.wrong > score.questions);
    if (invalid) { setError(language === 'en' ? `${t(invalid.name)}: correct and incorrect answers cannot exceed ${invalid.questions}.` : `${invalid.name} için doğru ve yanlış toplamı ${invalid.questions} soruyu geçemez.`); return; }
    onAdd({ id: uid(), type, name: examName.trim() || t(`${type} Denemesi`), date, scores });
    setExamName(''); setAnswers({}); setError('');
  };
  const sorted = [...results].sort((a, b) => b.date.localeCompare(a.date));
  const avg = typeKey => { const selected = results.filter(r => r.type === typeKey); return selected.length ? (selected.reduce((sum, r) => sum + sumNets(r), 0) / selected.length).toLocaleString(LOCALE[language], { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : '—'; };
  const [chartType, setChartType] = React.useState('TYT');
  const trend = results.filter(result => result.type === chartType).sort((a, b) => a.date.localeCompare(b.date));
  const chartWidth = Math.max(640, trend.length * 76 + 80);
  const trendValues = trend.map(sumNets);
  const minNet = Math.min(0, ...trendValues);
  const maxNet = Math.max(minNet + 1, ...trendValues);
  const chartPoints = trend.map((result, index) => ({ x: trend.length === 1 ? chartWidth / 2 : 55 + index * (chartWidth - 95) / (trend.length - 1), y: 205 - (sumNets(result) - minNet) / (maxNet - minNet) * 165 }));
  const linePoints = chartPoints.map(point => point.x + ',' + point.y).join(' ');
  return <>
    <section className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> {t('DENEME PERFORMANS TAKİBİ')}</div><h1>{t('Deneme sonuçların')}</h1><p>{t('TYT ve AYT denemelerindeki doğru, yanlış ve netlerini kaydet.')}</p></div></section>
    <section className="exam-overview"><article><span>{t('TYT DENEMESİ')}</span><b>{number(results.filter(r => r.type === 'TYT').length, language)}</b><small>{t('kayıtlı deneme')}</small></article><article><span>{t('TYT NET ORTALAMASI')}</span><b>{avg('TYT')}</b><small>{t('deneme başına')}</small></article><article><span>{t('AYT DENEMESİ')}</span><b>{number(results.filter(r => r.type === 'AYT').length, language)}</b><small>{t('kayıtlı deneme')}</small></article><article><span>{t('AYT NET ORTALAMASI')}</span><b>{avg('AYT')}</b><small>{t('deneme başına')}</small></article></section>
    <section className="panel exam-form-panel"><div className="panel-heading"><div><h2>{t('Yeni deneme sonucu')}</h2><p>{t('Doğru ve yanlış sayılarını gir; net ve boş sayıları otomatik hesaplanır.')}</p></div><span className="entry-pill"><span/> {t('OTOMATİK HESAPLAMA')}</span></div>
      <form onSubmit={save}>
        <div className="exam-meta"><div className="exam-type-toggle"><button type="button" className={type === 'TYT' ? 'active' : ''} onClick={() => { setType('TYT'); setAnswers({}); }}>TYT</button><button type="button" className={type === 'AYT' ? 'active' : ''} onClick={() => { setType('AYT'); setAnswers({}); }}>AYT</button></div><label className="exam-name-field">{t('Deneme adı')}<input value={examName} onChange={e => setExamName(e.target.value)} placeholder="Örn. Türkiye geneli 3. deneme"/></label><label className="exam-date-field">{t(language === 'en' ? 'Tarih alanı' : 'Tarih')}<input type="date" value={date} onChange={e => setDate(e.target.value)}/></label></div>
        <div className="exam-table-wrap"><div className="exam-table-head"><span>{t('BRANŞ')}</span><span>{t('SORU')}</span><span>{t('DOĞRU')}</span><span>{t('YANLIŞ')}</span><span>{t('BOŞ')}</span><span>{t('NET')}</span></div>{subjects.map((subject, index) => { const correct = Number(answers[subject.name]?.correct) || 0; const wrong = Number(answers[subject.name]?.wrong) || 0; return <React.Fragment key={subject.name}>{subject.group && (index === 0 || subjects[index - 1].group !== subject.group) && <div className="exam-section-label">{t(subject.group)}</div>}<div className="exam-row"><b>{t(subject.name)}</b><span className="question-count">{subject.questions}</span><input type="number" min="0" max={subject.questions} value={answers[subject.name]?.correct ?? ''} onChange={e => setAnswer(subject.name, 'correct', e.target.value)} aria-label={`${t(subject.name)} ${t('doğru')}`}/><input type="number" min="0" max={subject.questions} value={answers[subject.name]?.wrong ?? ''} onChange={e => setAnswer(subject.name, 'wrong', e.target.value)} aria-label={`${t(subject.name)} ${t('yanlış')}`}/><span className="blank-count">{Math.max(0, subject.questions - correct - wrong)}</span><strong>{(correct - wrong / 4).toLocaleString(LOCALE[language], { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</strong></div></React.Fragment>; })}</div>
        <div className="exam-form-footer">{error && <span className="exam-error">{error}</span>}<span className="net-note">{t('Net hesabı: doğru − yanlış ÷ 4')}</span><button className="primary-button" type="submit"><Plus size={16}/> {t('Sonucu kaydet')}</button></div>
      </form>
    </section>
    <section className="panel net-chart-panel"><div className="history-heading"><div><h2>{t('NET GELİŞİMİ')}</h2><p>{t('Toplam net')}</p></div><div className="exam-type-toggle"><button type="button" className={chartType === 'TYT' ? 'active' : ''} onClick={() => setChartType('TYT')}>TYT</button><button type="button" className={chartType === 'AYT' ? 'active' : ''} onClick={() => setChartType('AYT')}>AYT</button></div></div>{trend.length ? <div className="net-chart-scroll"><svg className="net-chart-svg" width={chartWidth} height="260" viewBox={'0 0 ' + chartWidth + ' 260'} role="img" aria-label={t('NET GELİŞİMİ')}><line x1="48" y1="25" x2="48" y2="218" className="net-axis"/><line x1="48" y1="218" x2={chartWidth - 18} y2="218" className="net-axis"/>{[0,1,2,3].map(i => { const y = 30 + i * 58; const value = maxNet - (maxNet - minNet) * i / 3; return <g key={i}><line x1="48" y1={y} x2={chartWidth - 18} y2={y} className="net-gridline"/><text x="40" y={y + 3} textAnchor="end" className="net-axis-label">{value.toLocaleString(LOCALE[language], { maximumFractionDigits: 1 })}</text></g>; })}<polyline points={linePoints} className="net-line"/>{trend.map((record, index) => <g key={record.id || index}><circle cx={chartPoints[index].x} cy={chartPoints[index].y} r="4.5" className="net-point"><title>{record.name}: {sumNets(record).toLocaleString(LOCALE[language], { maximumFractionDigits: 2 })}</title></circle><text x={chartPoints[index].x} y="240" textAnchor="middle" className="net-date-label">{new Intl.DateTimeFormat(LOCALE[language], { day: 'numeric', month: 'short' }).format(new Date(record.date + 'T12:00:00'))}</text></g>)}</svg></div> : <div className="net-chart-empty"><ChartNoAxesColumnIncreasing size={19}/><span>{t('Deneme ekledikçe net gelişimin burada görünür.')}</span></div>}</section>
    <section className="exam-history"><div className="history-heading"><div><h2>{t('Deneme geçmişi')}</h2><p>{results.length ? `${number(results.length)} ${t('deneme kaydı')}` : t('Henüz kaydedilmiş deneme yok')}</p></div><div className="history-tabs"><span>{number(results.length)} {t('KAYIT')}</span></div></div>
      {!sorted.length ? <div className="exam-empty"><div className="empty-icon"><ChartNoAxesColumnIncreasing size={21}/></div><b>{t('İlk denemeni kaydet')}</b><p>{t('TYT veya AYT deneme sonuçlarını yukarıdaki forma girince gelişimini burada takip edebilirsin.')}</p></div> : <div className="exam-result-list">{sorted.map(result => { const net = sumNets(result); return <article className="exam-result-card" key={result.id}><div className="result-main"><span className={`exam-chip ${result.type.toLowerCase()}`}>{result.type}</span><div className="result-name"><b>{result.name}</b><span>{new Intl.DateTimeFormat(LOCALE[language], { dateStyle: 'medium' }).format(new Date(`${result.date}T12:00:00`))}</span></div><div className="result-net"><b>{net.toLocaleString(LOCALE[language], { maximumFractionDigits: 2 })}</b><span>{t('TOPLAM NET')}</span></div><button className="icon-button danger" title={t('Deneme kaydını sil')} onClick={() => onDelete(result.id)}><Trash2 size={15}/></button></div><details className="result-details"><summary>{t('Branş ayrıntılarını gör')}</summary><div>{result.scores.map(score => <span key={score.name}><b>{t(score.name)}</b><i>{score.correct}D · {score.wrong}Y · {(score.correct - score.wrong / 4).toLocaleString(LOCALE[language], { maximumFractionDigits: 2 })} {t('net')}</i></span>)}</div></details></article>; })}</div>}
    </section>
    <footer className="page-footer"><span><span className="footer-leaf">✳</span> {t('Düzenli deneme takibi gelişimini görünür kılar.')}</span><span>{t('Verilerin bu cihazda saklanır; yedek alıp taşıyabilirsin.')}</span></footer>
  </>;
}

function TopicPage({ notes, onSave, onStatus, onDelete, language, t }) {
  const freshDraft = () => ({ id: uid(), type: 'TYT', subject: EXAM_SUBJECTS.TYT[0].name, topic: '', kind: 'Yanlış yaptım', note: '', date: new Date().toISOString().slice(0, 10), status: 'todo', done: false });
  const statusOf = item => ['todo', 'doing', 'done'].includes(item.status) ? item.status : item.done ? 'done' : 'todo';
  const [draft, setDraft] = React.useState(freshDraft);
  const [formOpen, setFormOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState('all');
  const [kindFilter, setKindFilter] = React.useState('all');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const statusLabels = { todo: 'Tekrar edilecek', doing: 'Üzerinde çalışıyorum', done: 'Tamamlandı' };
  const statusCounts = notes.reduce((counts, item) => { const status = statusOf(item); counts[status] = (counts[status] || 0) + 1; return counts; }, { todo: 0, doing: 0, done: 0 });
  const localeLower = value => String(value || '').toLocaleLowerCase(language === 'tr' ? 'tr-TR' : 'en-US');
  const normalizedQuery = localeLower(query.trim());
  const visible = [...notes].filter(item => {
    const status = statusOf(item);
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesKind = kindFilter === 'all' || item.kind === kindFilter;
    const matchesStatus = statusFilter === 'all' || status === statusFilter;
    const haystack = localeLower([item.topic, item.note, item.subject, item.type, item.kind].join(' '));
    return matchesType && matchesKind && matchesStatus && (!normalizedQuery || haystack.includes(normalizedQuery));
  }).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const openNew = () => { setDraft(freshDraft()); setFormOpen(true); };
  const openEdit = item => { const status = statusOf(item); setDraft({ ...item, status, done: status === 'done' }); setFormOpen(true); };
  const save = event => {
    event.preventDefault();
    const topicName = draft.topic.trim();
    if (!topicName) return;
    const status = statusOf(draft);
    onSave({ ...draft, id: draft.id || uid(), topic: topicName, note: String(draft.note || '').trim(), status, done: status === 'done' });
    setFormOpen(false);
  };
  const resetFilters = () => { setQuery(''); setTypeFilter('all'); setKindFilter('all'); setStatusFilter('all'); };
  const dateLabel = item => item.date ? new Intl.DateTimeFormat(LOCALE[language], { dateStyle: 'medium' }).format(new Date(item.date + 'T12:00:00')) : '';
  return <>
    <section className="page-heading topic-page-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> {t('Konu defteri')}</div><h1>{t('Konu defteri')}</h1><p>{t('Yanlış ve eksik konularını kaydet, tekrar durumunu takip et.')}</p></div><button className="primary-button" onClick={openNew}><Plus size={16}/> {t('Yeni konu kaydı')}</button></section>
    <section className="topic-metrics">{[['todo', 'Tekrar edilecek'], ['doing', 'Üzerinde çalışıyorum'], ['done', 'Tamamlandı']].map(([status, label]) => <button type="button" key={status} className={'topic-metric ' + (statusFilter === status ? 'active' : '')} onClick={() => setStatusFilter(statusFilter === status ? 'all' : status)}><span>{t(label)}</span><b>{format(statusCounts[status], language)}</b></button>)}</section>
    {formOpen && <section className="panel topic-editor"><div className="topic-editor-heading"><div><h2>{t(draft.id && notes.some(item => item.id === draft.id) ? 'Konu kaydını düzenle' : 'Yeni konu kaydı')}</h2><p>{t('Yanlış ve eksik konularını kaydet, tekrar durumunu takip et.')}</p></div><button type="button" className="icon-button" onClick={() => setFormOpen(false)} aria-label={t('Kapat')}><X size={17}/></button></div><form onSubmit={save}><div className="topic-form-grid"><label>{t('Ders')}<select value={draft.type} onChange={event => { const type = event.target.value; setDraft(current => ({ ...current, type, subject: EXAM_SUBJECTS[type][0].name })); }}><option value="TYT">TYT</option><option value="AYT">AYT</option></select></label><label>{t('BRANŞ')}<select value={draft.subject} onChange={event => setDraft(current => ({ ...current, subject: event.target.value }))}>{EXAM_SUBJECTS[draft.type].map(item => <option key={item.name} value={item.name}>{t(item.name)}</option>)}</select></label><label>{t('Kayıt türü')}<select value={draft.kind} onChange={event => setDraft(current => ({ ...current, kind: event.target.value }))}><option value="Yanlış yaptım">{t('Yanlış yaptım')}</option><option value="Eksik konu">{t('Eksik konu')}</option></select></label><label>{t('Durum')}<select value={statusOf(draft)} onChange={event => setDraft(current => ({ ...current, status: event.target.value, done: event.target.value === 'done' }))}><option value="todo">{t('Tekrar edilecek')}</option><option value="doing">{t('Üzerinde çalışıyorum')}</option><option value="done">{t('Tamamlandı')}</option></select></label><label>{t('Konu veya kazanım')}<input required value={draft.topic} onChange={event => setDraft(current => ({ ...current, topic: event.target.value }))} placeholder={t('Konu adı')}/></label><label>{t(language === 'en' ? 'Tarih alanı' : 'Tarih')}<input type="date" value={draft.date} onChange={event => setDraft(current => ({ ...current, date: event.target.value }))}/></label><label className="topic-note-field">{t('Kısa not (isteğe bağlı)')}<input value={draft.note || ''} onChange={event => setDraft(current => ({ ...current, note: event.target.value }))} placeholder={t('Notunu yaz...')}/></label></div><div className="topic-submit-row"><button type="button" className="outline-button" onClick={() => setFormOpen(false)}>{t('İptal')}</button><button className="primary-button" type="submit"><CircleCheck size={15}/> {t('Kaydet')}</button></div></form></section>}
    <section className="panel topic-filter-panel"><label className="topic-search"><Search size={16}/><span className="sr-only">{t('Ara')}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t('Konuda veya notta ara...')}/></label><div className="topic-filter-selects"><label>{t('Ders')}<select value={typeFilter} onChange={event => setTypeFilter(event.target.value)}><option value="all">{t('Tüm sınavlar')}</option><option value="TYT">TYT</option><option value="AYT">AYT</option></select></label><label>{t('Kayıt türü')}<select value={kindFilter} onChange={event => setKindFilter(event.target.value)}><option value="all">{t('Tüm kayıt türleri')}</option><option value="Yanlış yaptım">{t('Yanlış yaptım')}</option><option value="Eksik konu">{t('Eksik konu')}</option></select></label><label>{t('Durum')}<select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option value="all">{t('Tümü')}</option><option value="todo">{t('Tekrar edilecek')}</option><option value="doing">{t('Üzerinde çalışıyorum')}</option><option value="done">{t('Tamamlandı')}</option></select></label></div></section>
    <section className="topic-list-section"><div className="history-heading"><div><h2>{t('Konu kayıtların')}</h2><p>{format(visible.length, language)} / {format(notes.length, language)} {t('KAYIT')}</p></div>{(query || typeFilter !== 'all' || kindFilter !== 'all' || statusFilter !== 'all') && <button className="topic-clear-button" onClick={resetFilters}>{t('Filtreleri temizle')}</button>}</div>
      {!visible.length ? <div className="topic-empty"><div className="empty-icon"><BookOpen size={20}/></div><b>{notes.length ? t('Filtrelerle eşleşen kayıt yok') : t('Henüz konu kaydı yok')}</b><p>{notes.length ? t('Filtrelerini değiştir veya temizle.') : t('Yanlış ve eksik konularını buradan düzenli olarak takip edebilirsin.')}</p>{notes.length ? <button className="outline-button" onClick={resetFilters}>{t('Filtreleri temizle')}</button> : <button className="primary-button" onClick={openNew}><Plus size={15}/> {t('İlk kaydını ekle')}</button>}</div> : <div className="topic-list">{visible.map(item => { const status = statusOf(item); return <article className={'topic-card topic-card--' + status} key={item.id}><div className="topic-card-main"><div className="topic-card-content"><div className="topic-card-meta"><span className="topic-exam-badge">{item.type}</span><span className={'topic-kind-badge ' + (item.kind === 'Eksik konu' ? 'missing' : '')}>{t(item.kind)}</span><span className="topic-subject-label">{t(item.subject)}</span><time>{dateLabel(item)}</time></div><h3>{item.topic}</h3>{item.note && <p className="topic-card-note">{item.note}</p>}</div><div className="topic-card-tools"><label><span>{t('Durum')}</span><select value={status} onChange={event => onStatus(item.id, event.target.value)}><option value="todo">{t('Tekrar edilecek')}</option><option value="doing">{t('Üzerinde çalışıyorum')}</option><option value="done">{t('Tamamlandı')}</option></select></label><button type="button" className="icon-button" title={t('Düzenle')} onClick={() => openEdit(item)}><Pencil size={15}/></button><button type="button" className="icon-button danger" title={t('Konu kaydını sil')} onClick={() => onDelete(item.id)}><Trash2 size={15}/></button></div></div></article>; })}</div>}
    </section>
    <footer className="page-footer"><span><span className="footer-leaf">✳</span> {t('Yanlış ve eksik konularını kaydet, tekrar durumunu takip et.')}</span><span>{t('Veriler bu cihazda saklanır.')}</span></footer>
  </>;
}

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error('Ders Pusulası açılış hatası:', error); }
  render() {
    if (this.state.error) return <main className="startup-error"><div><div className="brand-icon"><GraduationCap size={20}/></div><h1>{tr('Uygulama açılamadı', loadLanguage())}</h1><p>{tr('Sayfayı yenilemeyi dene. Sorun sürerse bu hata bilgisini paylaş:', loadLanguage())}</p><code>{this.state.error.message || String(this.state.error)}</code></div></main>;
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(<AppErrorBoundary><App/></AppErrorBoundary>);
