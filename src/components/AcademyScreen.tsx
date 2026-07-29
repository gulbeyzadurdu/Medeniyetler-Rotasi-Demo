import React, { useState } from 'react';
import { X, ChevronRight, BookOpen, CheckCircle2, Circle, Trophy, Lock, Star } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

// ── Course content ─────────────────────────────────────────────
const COURSES = [
  {
    id: 'trekking101',
    title: 'Trekking 101',
    subtitle: 'Doğru yürüyüş teknikleri & güvenlik',
    icon: '🥾',
    color: '#1B4332',
    badge: { id: 'conscious_hiker', icon: '🎓', label: 'Bilinçli Yürüyüşçü' },
    estimatedMin: 8,
    chapters: [
      {
        title: 'Baton Kullanımı',
        content: [
          '**Doğru Boy:** Düz zeminde dirseğiniz 90° açıda olacak şekilde ayarlayın.',
          '**İniş Tekniği:** Batonları önünüze uzatarak vücudu frenleyin. Diz yükü %30 azalır.',
          '**Çıkış Tekniği:** Batonları kısa tutun, beden ağırlığını ileriye aktarın.',
          '**Kayalık arazide:** Her iki batonu aynı anda değil, dönüşümlü kullanın.',
        ],
      },
      {
        title: 'Tempo Yönetimi',
        content: [
          '**"Nabız testi":** Yanınızdakiyle rahatça konuşabiliyorsanız doğru tempodaysınız.',
          '**İlk 20 dakika:** Isınma için ağır başlayın, son 20 dakika güç rezervi bırakın.',
          '**Molalar:** Her 45-60 dakikada 5-10 dakika oturmadan ayakta dinlenin.',
          '**Rakım artışı:** Her 300m yükseldikçe temponu %10 düşür.',
        ],
      },
      {
        title: 'Harita & Pusula',
        content: [
          '**Kuzey Bulma:** Pusulanın kırmızı iğnesi manyetik kuzeyi gösterir.',
          '**Kontur Okuma:** Sık kontur çizgileri = dik yokuş. Seyrek = düz arazi.',
          '**Konum Sabitleme:** Etrafındaki 3 belirgin noktayı haritada bul, kesişim noktanı tespit et.',
          '**GPS Pil Bitti?** Güneş doğudan doğar — sabah gölgen batıya düşer.',
        ],
      },
      {
        title: 'Dehidrasyon & İlk Yardım',
        content: [
          '**Belirti:** Baş ağrısı, idrar koyulaşması, konsantrasyon bozukluğu.',
          '**Önlem:** 20 dakikada bir susamamasanız bile 100-200ml içın.',
          '**Burkulma:** RICE → Dinlenme, Buz, Sıkıştırma, Yükseltme. 48 saat boyunca.',
          '**Güneş Çarpması:** Gölgeye al, ense-alnına soğuk su. Hemen 112 ara.',
        ],
      },
    ],
    quiz: [
      {
        q: 'Düz zeminde yürüyüş batonu doğru boyu nasıl ayarlanır?',
        options: ['Dirseğiniz 90° açıda', 'Omuz hizasında', 'Bel hizasında', 'Yere değmeyecek kadar kısa'],
        correct: 0,
      },
      {
        q: 'Yürüyüşte tempo doğruluğunu kontrol etmenin en kolay yolu nedir?',
        options: ['Nabzı saymak', 'Yanındakiyle rahatça konuşabilmek', 'Sürekli koşmak', 'Mola vermemek'],
        correct: 1,
      },
      {
        q: 'Dehidrasyon belirtisi hangisi değildir?',
        options: ['Baş ağrısı', 'Konsantrasyon bozukluğu', 'İdrar koyulaşması', 'Enerji artışı'],
        correct: 3,
      },
    ],
  },
  {
    id: 'cycling101',
    title: 'Bisiklet 101',
    subtitle: 'Dağ bisikleti teknikleri & tamir',
    icon: '🚴',
    color: '#2A9D8F',
    badge: { id: 'route_fixer', icon: '🚴', label: 'Rota Tamircisi' },
    estimatedMin: 10,
    chapters: [
      {
        title: 'Vites Yönetimi',
        content: [
          '**Düşük vites (ön küçük-arka büyük):** Dik tırmanışlar için. Pedal kolay döner.',
          '**Yüksek vites (ön büyük-arka küçük):** Düz ve iniş için. Hız üretir.',
          '**Altın Kural:** Tırmanışa girmeden önce vites düşür, sonra değil. Zincir zarar görür.',
          '**Kadans:** Dakikada 70-90 pedal devri ideal. Diz yükünü azaltır.',
        ],
      },
      {
        title: 'Dik İniş Teknikleri',
        content: [
          '**Vücut Pozisyonu:** Kalçayı sadele arkaya verin, ağırlık merkezi aşağıda.',
          '**Fren:** Ön fren %70 durdurma gücü taşır. Ani basma devrilmeye neden olur.',
          '**Gözler:** 5-10m ileriye bakın, önündeki engele değil.',
          '**Hız:** Kontrol edeceğinizden daha hızlı gitmeyin.',
        ],
      },
      {
        title: 'Patlak Lastik Tamiri',
        content: [
          '1. Bisikleti durdurun, lastik havası boş ise lastiği çıkarın.',
          '2. İç lastiği çıkarın, şişirerek sızıntıyı bulun (su veya kulak).',
          '3. Sızıntı bölgesini zımpara ile pürüzlendirin.',
          '4. Yapıştırıcı sürün, 1 dk bekleyin, yamayı basınçla bastırın.',
          '5. 5 dk bekleyin, monte edin, şişirin (yürüyüş için 2.5 bar).',
        ],
      },
      {
        title: 'Grup Sürüşü Kuralları',
        content: [
          '**Düzen:** Tekli veya ikili dizi. Dar yollarda her zaman tekli.',
          '**Sinyal:** El sinyalleri — sol el aşağı = dur. Sol/sağ yön el ile göster.',
          '**Mesafe:** Öndekinden 1 bisiklet boyu mesafe koruyun.',
          '**Engel:** Çukur veya taşı arkadakilere sesle bildirin.',
        ],
      },
    ],
    quiz: [
      {
        q: 'Dik tırmanışa girerken vites ne zaman değiştirilmeli?',
        options: ['Tırmanışa girmeden önce', 'Tırmanış ortasında', 'Tırmanış bitince', 'Fark etmez'],
        correct: 0,
      },
      {
        q: 'İdeal pedal kadansı (dakika devri) kaç olmalıdır?',
        options: ['30-50', '70-90', '100-120', '50-60'],
        correct: 1,
      },
      {
        q: 'Grup sürüşünde ani frenleme veya engeli arkadaşlara nasıl bildirirsiniz?',
        options: ['Bağırarak ve el sinyaliyle', 'Sadece frene basarak', 'Dur durmadan devam ederek', 'Hiçbir şey yapmadan'],
        correct: 0,
      },
    ],
  },
  {
    id: 'firstaid101',
    title: 'Doğada İlk Yardım',
    subtitle: 'Saha acil müdahale temelleri',
    icon: '🏥',
    color: '#E63946',
    badge: { id: 'safe_athlete', icon: '🛡️', label: 'Güvenli Sporcu' },
    estimatedMin: 7,
    chapters: [
      {
        title: 'DRSABC Kontrol',
        content: [
          '**D — Danger:** Ortam güvenli mi? Tehlike var mı?',
          '**R — Response:** Hastaya seslenin, omzuna vurarak tepki kontrol edin.',
          '**S — Send for Help:** 112\'yi arayın veya birisine aratın.',
          '**A — Airway:** Baş geriye eğin, çene kaldır, hava yolu açık mı?',
          '**B — Breathing:** 10 saniye bakın-dinleyin-hissedin.',
          '**C — CPR:** Nefes yoksa 30 baskı + 2 nefes döngüsü.',
        ],
      },
      {
        title: 'Yılan Isırması',
        content: [
          '**YAPMA:** Eme, kes, kauterize etme. Bunlar zararlıdır.',
          '**YAP:** Yaralıyı sakin tut, hareketsiz bırak. Kalp düzeyinin altında tut.',
          '**Isırık bölgesini:** Saat ve takıları çıkar (şişme başlar).',
          '**En kısa sürede 112:** Muğla\'da engerek ve kocabaş türleri bulunur.',
        ],
      },
      {
        title: 'Hipotermi',
        content: [
          '**Belirti:** Titreme, uyuşukluk, bulanık düşünce, koordinasyon kaybı.',
          '**Hafif Hipotermi (32-35°C):** Islak kıyafetleri çıkar, kuru giydirin, termal battaniye.',
          '**Sıcak içecek:** Bilinçli hastaya verilebilir. Alkol kesinlikle verme.',
          '**Ağır Hipotermi:** Kımıldatmayın, 112 bekleyin.',
        ],
      },
    ],
    quiz: [
      {
        q: 'DRSABC\'de "R" ne anlama gelir?',
        options: ['Run (Kaç)', 'Response (Tepki)', 'Rescue (Kurtar)', 'Rest (Dinlen)'],
        correct: 1,
      },
      {
        q: 'Yılan ısırmasında yapılmaması gereken hangisidir?',
        options: ['Sakin tutmak', 'Isırık bölgesini emmek', '112 aramak', 'Takıları çıkarmak'],
        correct: 1,
      },
      {
        q: 'Hipotermide ilk yapılması gereken nedir?',
        options: ['Alkol vermek', 'Koşturtmak', 'Islak kıyafeti çıkarıp kurutmak', 'Masaj yapmak'],
        correct: 2,
      },
    ],
  },
  {
    id: 'lnt101',
    title: 'İz Bırakma Politikası',
    subtitle: 'Leave No Trace 7 İlkesi',
    icon: '🌿',
    color: '#22C55E',
    badge: { id: 'nature_friend', icon: '🌿', label: 'Doğa Dostu' },
    estimatedMin: 5,
    chapters: [
      {
        title: '7 LNT İlkesi',
        content: [
          '1. **Önceden planla ve hazırlan:** Rota araştırması, offline harita, ekipman.',
          '2. **Dayanıklı yüzeylerde yürü ve kamp kur:** Patika, kaya, kuru çimen.',
          '3. **Atığını yönet:** "İçinde getir, dışarı çıkar." Organik atık dahil.',
          '4. **Bulduğun şeyi bırak:** Taş, bitki, tarihi eser, yaban hayatı yumurtası.',
          '5. **Ateşin etkisini en aza indir:** Ateş yakma, var olan ocağı kullan.',
          '6. **Yaban hayatına saygı göster:** Gözlemle ama dokunma, besleme.',
          '7. **Diğer ziyaretçilere saygı göster:** Sesi kıs, randevu olmayan alandayı.',
        ],
      },
    ],
    quiz: [
      {
        q: 'LNT 7 ilkesinden hangisi "organik atık" için de geçerlidir?',
        options: ['Sadece cam şişe için geçerli', 'Atığını yönet ilkesi', 'Ateş yakma ilkesi', 'Planlama ilkesi'],
        correct: 1,
      },
      {
        q: 'Yaban hayatı ile ilgili doğru davranış hangisidir?',
        options: ['Ekmek vererek beslemek', 'Fotoğraf için yaklaşmak', 'Gözlemleyip dokunmamak', 'Yavrusunu almak'],
        correct: 2,
      },
      {
        q: 'LNT\'ye göre antik bir taşı ne yapmalısınız?',
        options: ['Hatıra için yanınıza alın', 'Bulduğunuz gibi bırakın', 'Fotoğraf çekip kırın', 'Başka bir yere taşıyın'],
        correct: 1,
      },
    ],
  },
];

// Local storage key for earned badges
const BADGE_KEY = 'medeniyetler_badges';
const getEarnedBadges = (): string[] => {
  try { return JSON.parse(localStorage.getItem(BADGE_KEY) ?? '[]'); } catch { return []; }
};
const saveBadge = (badgeId: string) => {
  const current = getEarnedBadges();
  if (!current.includes(badgeId)) {
    localStorage.setItem(BADGE_KEY, JSON.stringify([...current, badgeId]));
  }
};

interface Props { onClose: () => void; }

export const AcademyScreen: React.FC<Props> = ({ onClose }) => {
  const [view, setView] = useState<'list' | 'course' | 'quiz' | 'result'>('list');
  const [activeCourse, setActiveCourse] = useState<typeof COURSES[0] | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [earnedBadges, setEarnedBadges] = useState<string[]>(getEarnedBadges());

  const startCourse = (course: typeof COURSES[0]) => {
    setActiveCourse(course);
    setActiveChapter(0);
    setView('course');
  };

  const startQuiz = () => {
    setQuizAnswers([]);
    setSelectedAnswer(null);
    setView('quiz');
  };

  const submitAnswer = (idx: number) => {
    if (!activeCourse) return;
    setSelectedAnswer(idx);
    setTimeout(() => {
      const next = [...quizAnswers, idx];
      setQuizAnswers(next);
      setSelectedAnswer(null);
      if (next.length >= activeCourse.quiz.length) {
        const score = next.filter((a, i) => a === activeCourse.quiz[i].correct).length;
        if (score === activeCourse.quiz.length) {
          saveBadge(activeCourse.badge.id);
          setEarnedBadges(getEarnedBadges());
        }
        setView('result');
      }
    }, 700);
  };

  const currentQuizIdx = quizAnswers.length;
  const currentQ = activeCourse?.quiz[currentQuizIdx];
  const score = activeCourse ? quizAnswers.filter((a, i) => a === activeCourse.quiz[i].correct).length : 0;
  const passed = activeCourse ? score === activeCourse.quiz.length : false;

  return (
    <div className="fixed inset-0 z-[3500] flex flex-col" style={{ background: '#FCFDF9' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5" style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2d6a4f 100%)' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {view !== 'list' && (
              <button
                onClick={() => { setView('list'); setActiveCourse(null); }}
                className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center"
              >
                <X size={16} className="text-white" />
              </button>
            )}
            <div>
              <h1 className="text-lg font-bold text-white">
                {view === 'list' ? '🎓 Doğa Sporları Akademi' : view === 'course' ? activeCourse?.title : view === 'quiz' ? 'Quiz' : 'Sonuç'}
              </h1>
              <p className="text-xs text-green-200">
                {view === 'list' ? `${earnedBadges.length}/${COURSES.length} rozet kazanıldı` : activeCourse?.subtitle}
              </p>
            </div>
          </div>
          {view === 'list' && (
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <X size={18} className="text-white" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">

        {/* COURSE LIST */}
        {view === 'list' && (
          <div className="px-5 py-4 space-y-3 pb-8">
            {/* Badges showcase */}
            {earnedBadges.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <p className="text-sm font-bold mb-3">🏅 Kazanılan Rozetler</p>
                <div className="flex gap-3 flex-wrap">
                  {COURSES.filter(c => earnedBadges.includes(c.badge.id)).map(c => (
                    <div key={c.badge.id} className="flex flex-col items-center gap-1 p-2.5 rounded-xl min-w-[64px]"
                      style={{ background: c.color + '15' }}>
                      <span className="text-2xl">{c.badge.icon}</span>
                      <span className="text-xs text-center font-medium leading-tight text-gray-600">{c.badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {COURSES.map(course => {
              const isEarned = earnedBadges.includes(course.badge.id);
              return (
                <button
                  key={course.id}
                  onClick={() => startCourse(course)}
                  className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden text-left"
                >
                  <div className="h-1.5" style={{ background: course.color }} />
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{course.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-bold">{course.title}</h3>
                          {isEarned && (
                            <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                              style={{ background: '#D1FAE5', color: '#065F46' }}>
                              {course.badge.icon} Tamamlandı
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400">{course.subtitle}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-gray-400">📖 {course.chapters.length} bölüm</span>
                          <span className="text-xs text-gray-400">⏱️ ~{course.estimatedMin} dk</span>
                          <span className="text-xs text-gray-400">❓ {course.quiz.length} soru</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-1 shrink-0">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                          style={{ background: course.color + '18' }}>
                          {isEarned ? course.badge.icon : course.badge.icon}
                        </div>
                        {!isEarned && <Lock size={12} className="text-gray-300" />}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* COURSE VIEW */}
        {view === 'course' && activeCourse && (
          <div className="pb-28">
            {/* Chapter Tabs */}
            <div className="flex gap-1.5 overflow-x-auto px-5 pt-4 pb-2">
              {activeCourse.chapters.map((ch, i) => (
                <button
                  key={i}
                  onClick={() => setActiveChapter(i)}
                  className="shrink-0 px-3 py-2 rounded-full text-xs font-semibold border transition min-h-[36px]"
                  style={{
                    background: activeChapter === i ? activeCourse.color : '#fff',
                    color: activeChapter === i ? '#fff' : '#6B7280',
                    borderColor: activeChapter === i ? activeCourse.color : '#E5E7EB',
                  }}
                >
                  {i + 1}. {ch.title}
                </button>
              ))}
            </div>

            <div className="px-5 py-4">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
                <h3 className="text-base font-bold" style={{ color: activeCourse.color }}>
                  {activeCourse.chapters[activeChapter].title}
                </h3>
                {activeCourse.chapters[activeChapter].content.map((line, i) => (
                  <p key={i} className="text-sm text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                ))}
              </div>

              <div className="flex gap-3 mt-4">
                {activeChapter > 0 && (
                  <button
                    onClick={() => setActiveChapter(p => p - 1)}
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium min-h-[48px]"
                    style={{ color: '#6B7280' }}
                  >
                    ← Önceki
                  </button>
                )}
                {activeChapter < activeCourse.chapters.length - 1 ? (
                  <button
                    onClick={() => setActiveChapter(p => p + 1)}
                    className="flex-1 py-3 rounded-xl text-white text-sm font-bold min-h-[48px]"
                    style={{ background: activeCourse.color }}
                  >
                    Sonraki →
                  </button>
                ) : (
                  <button
                    onClick={startQuiz}
                    className="flex-1 py-3 rounded-xl text-white text-sm font-bold min-h-[48px] flex items-center justify-center gap-2"
                    style={{ background: activeCourse.color }}
                  >
                    <Star size={16} /> Quiz'e Başla
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* QUIZ VIEW */}
        {view === 'quiz' && activeCourse && currentQ && (
          <div className="px-5 py-5 space-y-4">
            {/* Progress */}
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                <span>Soru {currentQuizIdx + 1} / {activeCourse.quiz.length}</span>
                <span>{Math.round(((currentQuizIdx) / activeCourse.quiz.length) * 100)}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${(currentQuizIdx / activeCourse.quiz.length) * 100}%`, background: activeCourse.color }}
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <p className="text-base font-bold leading-relaxed">{currentQ.q}</p>
            </div>

            <div className="space-y-2">
              {currentQ.options.map((opt, i) => {
                let bg = '#fff';
                let border = '#E5E7EB';
                let color = '#374151';
                if (selectedAnswer !== null) {
                  if (i === currentQ.correct) { bg = '#F0FDF4'; border = '#22C55E'; color = '#166534'; }
                  else if (i === selectedAnswer && i !== currentQ.correct) { bg = '#FEF2F2'; border = '#E63946'; color = '#991B1B'; }
                }
                return (
                  <button
                    key={i}
                    onClick={() => selectedAnswer === null && submitAnswer(i)}
                    disabled={selectedAnswer !== null}
                    className="w-full p-4 rounded-xl border-2 text-left text-sm font-medium min-h-[52px] transition"
                    style={{ background: bg, borderColor: border, color }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* RESULT VIEW */}
        {view === 'result' && activeCourse && (
          <div className="px-5 py-8 flex flex-col items-center text-center space-y-5">
            <div className="text-7xl">{passed ? activeCourse.badge.icon : '📝'}</div>
            <div>
              <h2 className="text-2xl font-black" style={{ color: passed ? activeCourse.color : '#374151' }}>
                {passed ? 'Tebrikler! 🎉' : 'Az kaldı!'}
              </h2>
              <p className="text-base text-gray-600 mt-1">
                {score}/{activeCourse.quiz.length} doğru cevap
              </p>
            </div>

            {passed ? (
              <div className="bg-white rounded-2xl border-2 border-green-200 shadow-sm p-5 w-full">
                <p className="text-sm font-bold text-green-800 mb-2">🏅 Rozet Kazandın!</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{activeCourse.badge.icon}</span>
                  <div className="text-left">
                    <p className="font-bold text-sm">{activeCourse.badge.label}</p>
                    <p className="text-xs text-gray-500">Pasaport ekranında görüntülenir</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 w-full">
                <p className="text-sm text-amber-800">Rozet kazanmak için tüm soruları doğru cevaplamalısınız. Tekrar deneyin!</p>
              </div>
            )}

            <div className="flex gap-3 w-full">
              <button
                onClick={startQuiz}
                className="flex-1 py-3.5 rounded-xl border-2 text-sm font-bold min-h-[48px]"
                style={{ borderColor: activeCourse.color, color: activeCourse.color }}
              >
                Tekrar Dene
              </button>
              <button
                onClick={() => setView('list')}
                className="flex-1 py-3.5 rounded-xl text-white text-sm font-bold min-h-[48px]"
                style={{ background: activeCourse.color }}
              >
                Kurslara Dön
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
