// Ramadan Website JavaScript

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Prayer Times Data
const prayerTimes = {
    fajr: { time: '05:30', hour: 5, minute: 30 },
    dhuhr: { time: '12:45', hour: 12, minute: 45 },
    asr: { time: '16:15', hour: 16, minute: 15 },
    maghrib: { time: '19:30', hour: 19, minute: 30 },
    isha: { time: '20:45', hour: 20, minute: 45 },
    sehri: { time: '05:00', hour: 5, minute: 0 }
};

// Daily Verses and Hadiths
const verses = [
    {
        text: "شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ وَبَيِّنَاتٍ مِّنَ الْهُدَىٰ وَالْفُرْقَانِ",
        source: "سورة البقرة - الآية 185"
    },
    {
        text: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
        source: "سورة البقرة - الآية 186"
    },
    {
        text: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
        source: "سورة البقرة - الآية 183"
    }
];

const hadiths = [
    {
        text: "إِذَا دَخَلَ رَمَضَانُ فُتِّحَتْ أَبْوَابُ الْجَنَّةِ وَغُلِّقَتْ أَبْوَابُ جَهَنَّمَ وَسُلْسِلَتِ الشَّيَاطِينُ",
        source: "رواه البخاري ومسلم"
    },
    {
        text: "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
        source: "رواه البخاري ومسلم"
    },
    {
        text: "مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
        source: "رواه البخاري ومسلم"
    }
];

const duas = [
    {
        title: "دعاء الإفطار",
        arabic: "اَللّٰهُمَّ اِنِّي لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ اَفْطَرْتُ",
        translation: "اللهم إني صمت لك وبك آمنت وعليك توكلت وعلى رزقك أفطرت"
    },
    {
        title: "دعاء السحور",
        arabic: "وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ",
        translation: "وبصوم غد نويت من شهر رمضان"
    },
    {
        title: "دعاء ليلة القدر",
        arabic: "اَللّٰهُمَّ اِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
        translation: "اللهم إنك عفو تحب العفو فاعف عني"
    }
];

const reminders = [
    "لا تنسَ قيام الليل ولو بركعتين، فهما خير من الدنيا وما فيها",
    "حافظ على قراءة القرآن في رمضان، فالقرآن شافع لأهله",
    "كثر من الصدقة في رمضان، فالصدقة تطفئ الخطيئة كما يطفئ الماء النار",
    "احرص على السحور، فإن في السحور بركة",
    "عجل بالإفطار، فإن الناس لا يزالون بخير ما عجلوا الفطر",
    "ادعُ الله في رمضان، فإنه شهر استجابة الدعاء",
    "صلِ التراويح مع الجماعة، فإنها من قيام الليل",
    "حافظ على صلاة الفجر في جماعة، فهي خير من الدنيا وما فيها"
];

// Countdown Timer
function updateCountdown() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentSecond = now.getSeconds();
    
    let targetPrayer = null;
    let targetTime = null;
    let period = "";
    
    // Determine if we're in fasting or iftar time
    if (currentHour >= 5 && currentHour < 19) {
        // Fasting time - countdown to Iftar (Maghrib)
        targetPrayer = 'maghrib';
        targetTime = prayerTimes.maghrib;
        period = "الإفطار";
    } else {
        // Non-fasting time - countdown to Sehri end
        targetPrayer = 'sehri';
        targetTime = prayerTimes.sehri;
        period = "السحور";
    }
    
    const targetDate = new Date();
    targetDate.setHours(targetTime.hour, targetTime.minute, 0, 0);
    
    // If target time has passed today, set for tomorrow
    if (targetDate <= now) {
        targetDate.setDate(targetDate.getDate() + 1);
    }
    
    const difference = targetDate - now;
    
    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    // Update countdown display
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    document.getElementById('period').textContent = period;
    document.getElementById('countdown-title').textContent = `⏳ الوقت المتبقي ل${period}`;
}

// Update Current Prayer Highlight
function updateCurrentPrayer() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    // Remove all active classes
    document.querySelectorAll('.prayer-card').forEach(card => {
        card.classList.remove('active');
    });
    
    // Determine current prayer
    let currentPrayer = null;
    
    if (currentTime >= prayerTimes.fajr.hour * 60 + prayerTimes.fajr.minute && 
        currentTime < prayerTimes.dhuhr.hour * 60 + prayerTimes.dhuhr.minute) {
        currentPrayer = 'fajr';
    } else if (currentTime >= prayerTimes.dhuhr.hour * 60 + prayerTimes.dhuhr.minute && 
               currentTime < prayerTimes.asr.hour * 60 + prayerTimes.asr.minute) {
        currentPrayer = 'dhuhr';
    } else if (currentTime >= prayerTimes.asr.hour * 60 + prayerTimes.asr.minute && 
               currentTime < prayerTimes.maghrib.hour * 60 + prayerTimes.maghrib.minute) {
        currentPrayer = 'asr';
    } else if (currentTime >= prayerTimes.maghrib.hour * 60 + prayerTimes.maghrib.minute && 
               currentTime < prayerTimes.isha.hour * 60 + prayerTimes.isha.minute) {
        currentPrayer = 'maghrib';
    } else if (currentTime >= prayerTimes.isha.hour * 60 + prayerTimes.isha.minute || 
               currentTime < prayerTimes.sehri.hour * 60 + prayerTimes.sehri.minute) {
        currentPrayer = 'isha';
    }
    
    // Add active class to current prayer
    if (currentPrayer) {
        const currentCard = document.querySelector(`[data-prayer="${currentPrayer}"]`);
        if (currentCard) {
            currentCard.classList.add('active');
        }
    }
}

// Copy Dua Function
function copyDua() {
    const duaText = document.querySelector('#dua .amiri-font').textContent;
    navigator.clipboard.writeText(duaText).then(() => {
        // Show success message
        const copyBtn = document.getElementById('copy-dua');
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check ml-2"></i>تم النسخ!';
        copyBtn.classList.add('bg-green-500', 'text-white');
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.classList.remove('bg-green-500', 'text-white');
        }, 2000);
    });
}

// Save Dua Function
function saveDua() {
    const saveBtn = document.getElementById('save-dua');
    const originalText = saveBtn.innerHTML;
    
    // Toggle saved state
    if (saveBtn.classList.contains('saved')) {
        saveBtn.innerHTML = originalText;
        saveBtn.classList.remove('saved', 'bg-red-500', 'text-white');
    } else {
        saveBtn.innerHTML = '<i class="fas fa-heart-broken ml-2"></i>إلغاء الحفظ';
        saveBtn.classList.add('saved', 'bg-red-500', 'text-white');
    }
}

// Join Challenge Function
function joinChallenge() {
    const challengeBtn = event.target;
    if (challengeBtn.textContent.includes('انضم للتحدي')) {
        challengeBtn.textContent = 'تم الانضمام للتحدي 🎉';
        challengeBtn.classList.add('bg-green-500', 'text-white');
        challengeBtn.classList.remove('bg-white', 'text-purple-600');
    }
}

// Refresh Verse and Hadith
function refreshVerseHadith() {
    const randomVerse = verses[Math.floor(Math.random() * verses.length)];
    const randomHadith = hadiths[Math.floor(Math.random() * hadiths.length)];
    
    // Update verse
    const verseCard = document.querySelectorAll('.verse-card')[0];
    verseCard.querySelector('.amiri-font').textContent = randomVerse.text;
    verseCard.querySelector('.text-center:last-child').textContent = randomVerse.source;
    
    // Update hadith
    const hadithCard = document.querySelectorAll('.verse-card')[1];
    hadithCard.querySelector('.amiri-font').textContent = randomHadith.text;
    hadithCard.querySelector('.text-center:last-child').textContent = randomHadith.source;
    
    // Add animation
    document.querySelectorAll('.verse-card').forEach(card => {
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 200);
    });
}

// Update Daily Dua
function updateDailyDua() {
    const today = new Date().getDate();
    const duaIndex = today % duas.length;
    const selectedDua = duas[duaIndex];
    
    document.querySelector('#dua h3').textContent = selectedDua.title;
    document.querySelector('#dua .amiri-font').textContent = selectedDua.arabic;
    document.querySelector('#dua .text-xl').textContent = selectedDua.translation;
}

// Update Daily Reminder
function updateDailyReminder() {
    const today = new Date().getDate();
    const reminderIndex = today % reminders.length;
    const selectedReminder = reminders[reminderIndex];
    
    document.querySelector('.text-lg').textContent = selectedReminder;
}

// Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
        }
    });
});

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Start countdown timer
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Update current prayer
    updateCurrentPrayer();
    setInterval(updateCurrentPrayer, 60000); // Update every minute
    
    // Set up event listeners
    document.getElementById('copy-dua').addEventListener('click', copyDua);
    document.getElementById('save-dua').addEventListener('click', saveDua);
    document.getElementById('refresh-verse-hadith').addEventListener('click', refreshVerseHadith);
    
    // Add event listener for challenge button
    const challengeBtn = document.querySelector('#challenge button');
    if (challengeBtn) {
        challengeBtn.addEventListener('click', joinChallenge);
    }
    
    // Initialize daily content
    updateDailyDua();
    updateDailyReminder();
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards for animation
    document.querySelectorAll('.card-hover, .verse-card, .dua-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        } else {
            card.style.transform = '';
        }
    });
});


const ramadanTips = [
        "هل قرأت وردك من القرآن اليوم؟ 📖",
        "بقي القليل على أذان المغرب، استغل هذا الوقت بالدعاء المستجاب. 🤲",
        "تذكر أن السحور بركة، لا تفرط فيه ولو بتمرة. 🌴",
        "ابتسامتك في وجه أخيك صدقة.. صياماً مقبولاً! 😊",
        "أفضل الأعمال أدومها وإن قل، حافظ على ركعتي الضحى. ✨",
        "لا تنسَ شرب كمية كافية من الماء بين الإفطار والسحور. 💧"
    ];

    function toggleFananees() {
        const bubble = document.getElementById('fananees-bubble');
        const textElement = document.getElementById('fananees-text');
        
        if (bubble.style.display === 'block') {
            bubble.style.display = 'none';
        } else {
            // اختيار نصيحة عشوائية عند كل ضغطة
            const randomTip = ramadanTips[Math.floor(Math.random() * ramadanTips.length)];
            textElement.innerText = randomTip;
            bubble.style.display = 'block';
        }
    }

    function closeFananees() {
        document.getElementById('fananees-bubble').style.display = 'none';
    }

    // إظهار نصيحة ترحيبية بعد 3 ثوانٍ من فتح الموقع تلقائياً
    setTimeout(() => {
        const bubble = document.getElementById('fananees-bubble');
        if (bubble) bubble.style.display = 'block';
    }, 3000);








    let count = 0;
    const adhkars = ["سبحان الله", "الحمد لله", "لا إله إلا الله", "الله أكبر"];
    let currentAdhkarIndex = 0;

    function toggleTasbih() {
        const card = document.getElementById('tasbih-card');
        card.style.display = (card.style.display === 'block') ? 'none' : 'block';
    }

    function incrementCounter() {
        count++;
        document.getElementById('counter').innerText = count;
        
        // تغيير الذكر تلقائياً كل 33 تسبيحة
        if (count % 33 === 0) {
            currentAdhkarIndex = (currentAdhkarIndex + 1) % adhkars.length;
            document.getElementById('dhikr-text').innerText = adhkars[currentAdhkarIndex];
            // تأثير اهتزاز بسيط عند التغيير
            document.getElementById('tasbih-card').style.animation = 'none';
            setTimeout(() => {
                document.getElementById('tasbih-card').style.animation = 'slideUp 0.4s ease';
            }, 10);
        }
    }

    function resetTasbih() {
        count = 0;
        currentAdhkarIndex = 0;
        document.getElementById('counter').innerText = count;
        document.getElementById('dhikr-text').innerText = adhkars[0];
    }