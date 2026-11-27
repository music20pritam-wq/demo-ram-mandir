document.addEventListener('DOMContentLoaded', () => {
    /* ======================================================================
       1. 1ST PAGE: TAP-TO-OPEN TEMPLE GATE & PLAY "wedding_song.mp4" ONLY
       ====================================================================== */
    const templeScene = document.getElementById('temple-entry-scene');
    const mainCard = document.getElementById('main-invitation-card');
    const weddingSong = document.getElementById('wedding-bg-song');
    let hasEntered = false;

    document.body.classList.add('locked-scroll');

    function startWeddingSong() {
        if (!weddingSong) return;
        weddingSong.volume = 0.9;
        const playPromise = weddingSong.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Retry once on user gesture if needed
                document.addEventListener('click', () => weddingSong.play(), { once: true });
            });
        }
    }

    function enterTempleAnimation() {
        if (hasEntered) return;
        hasEntered = true;

        // Play uploaded "wedding_song.mp4" immediately on 1st page tap (no other music)
        startWeddingSong();

        // Step 1: Swing open the 3D carved temple doors
        templeScene.classList.add('doors-open');

        // Step 2: Camera zooms forward into the glowing sanctum doorway
        setTimeout(() => {
            templeScene.classList.add('entering');
        }, 700);

        // Step 3: Reveal the royal maroon & off-white wedding card inside
        setTimeout(() => {
            templeScene.classList.add('hidden');
            document.body.classList.remove('locked-scroll');
            mainCard.classList.add('visible');
            window.scrollTo({ top: 0, behavior: 'instant' });
            startPetalsAndVFX();
            triggerScrollReveal();
        }, 2350);
    }

    // Tap anywhere on 1st page or button to trigger temple opening & song
    templeScene.addEventListener('click', enterTempleAnimation);
    templeScene.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            enterTempleAnimation();
        }
    });

    /* ======================================================================
       2. BRIDE & GROOM PHOTO UPLOAD / LIVE PREVIEW
       ====================================================================== */
    function bindPhotoUploader(inputId, imgId) {
        const input = document.getElementById(inputId);
        const img = document.getElementById(imgId);
        if (!input || !img) return;

        input.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                img.src = ev.target.result;
                img.style.display = 'block';
                if (img.nextElementSibling) {
                    img.nextElementSibling.style.display = 'none';
                }
            };
            reader.readAsDataURL(file);
        });
    }

    bindPhotoUploader('bride-photo-input', 'bride-photo-img');
    bindPhotoUploader('groom-photo-input', 'groom-photo-img');

    /* ======================================================================
       3. LIVE WEDDING COUNTDOWN (26 JANUARY 2027, 07:00 PM IST)
       ====================================================================== */
    const weddingDate = new Date('2027-01-26T19:00:00+05:30').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const statusEl = document.getElementById('countdown-status');

    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    function toBengaliNum(num) {
        return String(num)
            .padStart(2, '0')
            .split('')
            .map(d => (/\d/.test(d) ? bengaliDigits[parseInt(d, 10)] : d))
            .join('');
    }

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            daysEl.textContent = '০০';
            hoursEl.textContent = '০০';
            minutesEl.textContent = '০০';
            secondsEl.textContent = '০০';
            statusEl.textContent = '🎉 শুভ বিবাহ সম্পন্ন হচ্ছে! নবদম্পতিকে অনেক শুভেচ্ছা ও আশীর্বাদ! 🎉';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = toBengaliNum(days);
        hoursEl.textContent = toBengaliNum(hours);
        minutesEl.textContent = toBengaliNum(minutes);
        secondsEl.textContent = toBengaliNum(seconds);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    /* ======================================================================
       4. VFX: FLOATING MARIGOLD/ROSE PETALS & GOLDEN SPARKLES
       ====================================================================== */
    const petalsContainer = document.getElementById('petals-container');
    const petalColors = ['#C59B27', '#F4D06F', '#7A1224', '#E67E22', '#D4AF37'];
    let vfxStarted = false;

    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');

        const size = Math.random() * 10 + 8;
        const left = Math.random() * 100;
        const duration = Math.random() * 6 + 6;
        const color = petalColors[Math.floor(Math.random() * petalColors.length)];

        petal.style.width = `${size}px`;
        petal.style.height = `${size * 0.8}px`;
        petal.style.left = `${left}vw`;
        petal.style.backgroundColor = color;
        petal.style.animationDuration = `${duration}s`;

        petalsContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle-particle');

        const size = Math.random() * 5 + 3;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        sparkle.style.left = `${Math.random() * 100}vw`;
        sparkle.style.top = `${Math.random() * 100}vh`;
        sparkle.style.animationDuration = `${Math.random() * 3 + 2.5}s`;

        petalsContainer.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 5500);
    }

    function startPetalsAndVFX() {
        if (vfxStarted) return;
        vfxStarted = true;
        for (let i = 0; i < 16; i++) {
            setTimeout(createPetal, i * 220);
            setTimeout(createSparkle, i * 300);
        }
        setInterval(createPetal, 650);
        setInterval(createSparkle, 900);
    }

    /* ======================================================================
       5. SCROLL REVEAL OBSERVER
       ====================================================================== */
    const revealElements = document.querySelectorAll('.reveal');

    function triggerScrollReveal() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.1 }
        );

        revealElements.forEach((el) => observer.observe(el));
    }

    /* ======================================================================
       6. SAVE TO CALENDAR (.ICS DOWNLOAD)
       ====================================================================== */
    const saveCalBtn = document.getElementById('save-calendar-btn');
    saveCalBtn.addEventListener('click', () => {
        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Parmita & Raj Wedding//BN',
            'BEGIN:VEVENT',
            'DTSTART:20270126T133000Z',
            'DTEND:20270126T183000Z',
            'SUMMARY:শুভ বিবাহ - পারমিতা মন্ডল ও রাজ ঘোষ (Parmita & Raj Wedding)',
            'DESCRIPTION:যদিদং হৃদয়ং মম, তদস্তু হৃদয়ং তব। সংগীত ও মেহেন্দি: ২৫ জানুয়ারি সন্ধ্যা ৭টা। শুভ গায়ে হলুদ: ২৬ জানুয়ারি সকাল ১০টা। শুভ বিবাহ: ২৬ জানুয়ারি সন্ধ্যা ৭টা (১১ মাঘ ১৪৩৩ বঙ্গাব্দ)।',
            'LOCATION:নিজ বাসভবন, গ্রাম কাঁতুরী, পোস্ট জিউই, সাঁইথিয়া, বীরভূম 731234',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'Parmita_Raj_Wedding_26Jan2027.ics';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});
