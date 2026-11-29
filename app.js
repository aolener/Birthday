/**
 * Interactive Birthday Card Logic & Custom Link Generator
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Configuration & State
    // ----------------------------------------------------
    const defaultData = {
        to: "Ella & Iva",
        from: "Alex",
        age: "",
        theme: "sunset",
        message: "Wishing the happiest of birthdays to the most amazing twins! May this year bring both of you lots of joy, laughter, and endless unforgettable adventures. Thank you for being such wonderful friends—here's to celebrating the dynamic duo you are!",
        wishes: [
            "Double The Smiles 😄",
            "Endless Laughs 😂",
            "Double Slices of Cake! 🍰"
        ],
        giftPin: "2004"
    };

    let cardData = { ...defaultData };
    let candlesCount = 4; // 2 for Ella, 2 for Iva!
    let candlesBlown = 0;
    let balloonsPopped = 0;
    let audioStarted = false;
    let unlockedGifts = { ella: false, iva: false };
    let currentPinTarget = null;

    // ----------------------------------------------------
    // Parse URL Parameters & Base64 Payload
    // ----------------------------------------------------
    function loadCardDataFromURL() {
        const params = new URLSearchParams(window.location.search);

        // Check for compressed custom JSON payload
        const dataPayload = params.get('data');
        if (dataPayload) {
            try {
                const decoded = JSON.parse(decodeURIComponent(escape(atob(dataPayload))));
                cardData = { ...defaultData, ...decoded };
                return;
            } catch (e) {
                console.error("Failed to parse custom data payload:", e);
            }
        }

        // Direct query parameters
        if (params.get('to')) cardData.to = params.get('to');
        if (params.get('from')) cardData.from = params.get('from');
        if (params.get('age')) cardData.age = params.get('age');
        if (params.get('theme')) cardData.theme = params.get('theme');
        if (params.get('msg')) cardData.message = params.get('msg');
        if (params.get('pin')) cardData.giftPin = params.get('pin');
    }

    // Apply card data to DOM
    function renderCard() {
        // Theme
        document.body.className = `theme-${cardData.theme || 'sunset'}`;

        // Names & Header
        const ageText = cardData.age ? `${cardData.age} ` : '';
        document.getElementById('recipient-name').textContent = `${cardData.to}! 🎉`;
        document.getElementById('envelope-to').textContent = `For: ${cardData.to}`;
        document.getElementById('envelope-from').textContent = `With love, ${cardData.from}`;
        document.getElementById('card-badge').textContent = `🎈 Happy ${ageText}Birthday!`;
        document.getElementById('sender-tagline').textContent = `Sent with love by ${cardData.from} ❤️`;

        // Letter
        document.getElementById('letter-recipient').textContent = `Dearest ${cardData.to},`;
        document.getElementById('letter-content').textContent = cardData.message;
        document.getElementById('letter-sender').textContent = `Always, ${cardData.from}`;

        // Setup cake candles
        setupCandles();

        // Setup balloons
        setupBalloons();

        // Setup gift cards
        setupGiftCards();
    }

    // ----------------------------------------------------
    // Stage 1: Envelope Opening
    // ----------------------------------------------------
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelope = document.getElementById('envelope');
    const stageEnvelope = document.getElementById('stage-envelope');
    const stageCard = document.getElementById('stage-card');

    function openEnvelope() {
        if (envelope.classList.contains('opened')) return;

        envelope.classList.add('opened');

        // Play SFX & start music
        if (window.birthdayAudio) {
            window.birthdayAudio.playSparkle();
            if (!audioStarted) {
                setTimeout(() => {
                    window.birthdayAudio.startBirthdaySong();
                    updateAudioButtonState(true);
                    audioStarted = true;
                }, 800);
            }
        }

        // Confetti explosion
        triggerCelebrationConfetti();

        // Transition from envelope to main card
        setTimeout(() => {
            stageCard.classList.add('visible');
            stageCard.scrollIntoView({ behavior: 'smooth' });
        }, 900);
    }

    if (envelopeWrapper) {
        envelopeWrapper.addEventListener('click', openEnvelope);
    }

    // ----------------------------------------------------
    // Stage 2: Cake & Candles
    // ----------------------------------------------------
    const candlesContainer = document.getElementById('candles-container');
    const blowBtn = document.getElementById('btn-blow-candles');
    const wishBanner = document.getElementById('wish-banner');

    function setupCandles() {
        candlesContainer.innerHTML = '';
        candlesCount = 4;
        candlesBlown = 0;

        for (let i = 0; i < candlesCount; i++) {
            const candle = document.createElement('div');
            candle.className = 'candle';
            candle.innerHTML = `
                <div class="flame"></div>
                <div class="wick"></div>
                <div class="smoke"></div>
            `;
            candle.addEventListener('click', () => blowCandle(candle));
            candlesContainer.appendChild(candle);
        }
    }

    function blowCandle(candle) {
        if (candle.classList.contains('blown')) return;
        candle.classList.add('blown');
        candlesBlown++;

        if (window.birthdayAudio) {
            window.birthdayAudio.playBlow();
        }

        checkAllCandlesBlown();
    }

    function blowAllCandles() {
        const candles = candlesContainer.querySelectorAll('.candle:not(.blown)');
        if (candles.length === 0) return;

        if (window.birthdayAudio) {
            window.birthdayAudio.playBlow();
        }

        candles.forEach((c, idx) => {
            setTimeout(() => {
                c.classList.add('blown');
                candlesBlown++;
                if (idx === candles.length - 1) {
                    checkAllCandlesBlown();
                }
            }, idx * 120);
        });
    }

    function checkAllCandlesBlown() {
        if (candlesBlown >= candlesCount) {
            setTimeout(() => {
                wishBanner.classList.add('active');
                if (window.birthdayAudio) {
                    window.birthdayAudio.playFanfare();
                }
                triggerCelebrationConfetti();
            }, 300);
        }
    }

    if (blowBtn) {
        blowBtn.addEventListener('click', blowAllCandles);
    }

    // ----------------------------------------------------
    // Stage 3: Pop The Balloons Mini-Game
    // ----------------------------------------------------
    const balloonsContainer = document.getElementById('balloons-container');
    const balloonColors = ['#ff758c', '#4facfe', '#43e97b', '#fa709a', '#fee140'];

    function setupBalloons() {
        balloonsContainer.innerHTML = '';
        balloonsPopped = 0;

        cardData.wishes.forEach((wishText, i) => {
            const color = balloonColors[i % balloonColors.length];
            const item = document.createElement('div');
            item.className = 'balloon-item';
            item.innerHTML = `
                <div class="balloon-body" style="background: radial-gradient(circle at 35% 35%, ${lightenColor(color, 25)}, ${color})">
                    🎈
                    <div class="balloon-knot" style="background: ${color}"></div>
                </div>
                <div class="balloon-string"></div>
                <div class="balloon-wish-card">${wishText}</div>
            `;

            item.addEventListener('click', () => {
                if (item.classList.contains('popped')) return;
                item.classList.add('popped');
                balloonsPopped++;

                if (window.birthdayAudio) {
                    window.birthdayAudio.playPop();
                }

                // Mini confetti burst at click position
                if (typeof confetti === 'function') {
                    const rect = item.getBoundingClientRect();
                    confetti({
                        particleCount: 25,
                        spread: 60,
                        origin: {
                            x: (rect.left + rect.width / 2) / window.innerWidth,
                            y: (rect.top + rect.height / 2) / window.innerHeight
                        }
                    });
                }

                if (balloonsPopped === cardData.wishes.length) {
                    showToast("🎉 You unlocked all birthday wishes! 🌟");
                    if (window.birthdayAudio) {
                        setTimeout(() => window.birthdayAudio.playSparkle(), 300);
                    }
                }
            });

            balloonsContainer.appendChild(item);
        });
    }

    // ----------------------------------------------------
    // Section: Virtual Gift Cards Setup with PIN Protection
    // ----------------------------------------------------
    const pinModal = document.getElementById('pin-modal');
    const pinModalTitle = document.getElementById('pin-modal-title');
    const pinInput = document.getElementById('pin-input');
    const pinErrorMsg = document.getElementById('pin-error-msg');
    const pinForm = document.getElementById('pin-form');
    const closePinBtn = document.getElementById('btn-close-pin');

    function openPinModalFor(target) {
        currentPinTarget = target;
        const name = target === 'ella' ? 'Ella' : 'Iva';
        if (pinModalTitle) pinModalTitle.textContent = `Unlock ${name}'s Birthday Gift!`;
        if (pinInput) {
            pinInput.value = '';
            pinInput.classList.remove('error');
        }
        if (pinErrorMsg) pinErrorMsg.classList.remove('visible');
        if (pinModal) {
            pinModal.classList.add('open');
            setTimeout(() => pinInput && pinInput.focus(), 150);
        }
    }

    function setupGiftCards() {
        const ellaLink = document.getElementById('gift-link-ella');
        const ivaLink = document.getElementById('gift-link-iva');

        if (ellaLink) {
            ellaLink.addEventListener('click', (e) => {
                if (!unlockedGifts.ella) {
                    e.preventDefault();
                    openPinModalFor('ella');
                }
            });
        }

        if (ivaLink) {
            ivaLink.addEventListener('click', (e) => {
                if (!unlockedGifts.iva) {
                    e.preventDefault();
                    openPinModalFor('iva');
                }
            });
        }
    }

    if (pinForm) {
        pinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const enteredPin = pinInput.value.trim();
            const correctPin = String(cardData.giftPin || '2004').trim();

            if (enteredPin === correctPin) {
                pinModal.classList.remove('open');
                unlockedGifts[currentPinTarget] = true;

                if (window.birthdayAudio) window.birthdayAudio.playFanfare();
                triggerCelebrationConfetti();

                const targetName = currentPinTarget === 'ella' ? 'Ella' : 'Iva';
                showToast(`🎉 Surprise unlocked! Alex is sending ${targetName}'s gift card directly! 💌`);

                const btn = document.getElementById(`gift-link-${currentPinTarget}`);
                if (btn) {
                    btn.innerHTML = `<span>💖 Surprise Unlocked! Sent by Alex with love</span>`;
                    btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                    btn.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
                }
            } else {
                pinInput.classList.add('error');
                pinErrorMsg.classList.add('visible');
                if (window.birthdayAudio) window.birthdayAudio.playBlow();
                setTimeout(() => {
                    pinInput.classList.remove('error');
                }, 500);
            }
        });
    }

    if (closePinBtn) {
        closePinBtn.addEventListener('click', () => {
            if (pinModal) pinModal.classList.remove('open');
        });
    }

    if (pinModal) {
        pinModal.addEventListener('click', (e) => {
            if (e.target === pinModal) pinModal.classList.remove('open');
        });
    }

    // ----------------------------------------------------
    // Stage 5: "Send Love Back" Floating Hearts Fountain
    // ----------------------------------------------------
    const sendLoveBtn = document.getElementById('btn-send-love');
    if (sendLoveBtn) {
        sendLoveBtn.addEventListener('click', (e) => {
            if (window.birthdayAudio) {
                window.birthdayAudio.playHeart();
            }

            const emojis = ['💖', '💕', '🥰', '✨', '🎂', '🎉', '🌸', '💐'];
            const count = 14;

            for (let i = 0; i < count; i++) {
                setTimeout(() => {
                    createFloatingHeart(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, emojis);
                }, i * 75);
            }

            showToast("Love & hugs sent right back! ❤️✨");
        });
    }

    function createFloatingHeart(startX, startY, emojis) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = `${startX}px`;
        heart.style.top = `${startY}px`;

        const randX = (Math.random() - 0.5) * 260;
        const randRot = (Math.random() - 0.5) * 60;
        heart.style.setProperty('--rand-x', `${randX}px`);
        heart.style.setProperty('--rand-rot', `${randRot}deg`);

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2600);
    }

    // ----------------------------------------------------
    // Audio Toggle Floating Button
    // ----------------------------------------------------
    const audioBtn = document.getElementById('btn-audio-toggle');

    function updateAudioButtonState(isPlaying) {
        if (!audioBtn) return;
        if (isPlaying) {
            audioBtn.innerHTML = '🎵';
            audioBtn.classList.add('active-sound');
            audioBtn.title = "Music playing (click to mute)";
        } else {
            audioBtn.innerHTML = '🔇';
            audioBtn.classList.remove('active-sound');
            audioBtn.title = "Music muted (click to play)";
        }
    }

    if (audioBtn) {
        audioBtn.addEventListener('click', () => {
            if (!window.birthdayAudio) return;

            if (!audioStarted) {
                window.birthdayAudio.startBirthdaySong();
                audioStarted = true;
                updateAudioButtonState(true);
            } else {
                const muted = window.birthdayAudio.toggleMute();
                updateAudioButtonState(!muted);
            }
        });
    }

    // ----------------------------------------------------
    // Confetti Fireworks Utility
    // ----------------------------------------------------
    function triggerCelebrationConfetti() {
        if (typeof confetti !== 'function') return;

        // Big dual burst from left and right
        confetti({
            particleCount: 60,
            angle: 60,
            spread: 65,
            origin: { x: 0.15, y: 0.6 }
        });
        confetti({
            particleCount: 60,
            angle: 120,
            spread: 65,
            origin: { x: 0.85, y: 0.6 }
        });

        // Top shower
        setTimeout(() => {
            confetti({
                particleCount: 80,
                spread: 100,
                origin: { x: 0.5, y: 0.3 }
            });
        }, 250);
    }

    // ----------------------------------------------------
    // Card Creator Modal & Shareable Link Generator
    // ----------------------------------------------------
    const openCreatorBtn = document.getElementById('btn-open-creator');
    const closeCreatorBtn = document.getElementById('btn-close-creator');
    const creatorModal = document.getElementById('creator-modal');
    const creatorForm = document.getElementById('creator-form');
    const linkContainer = document.getElementById('link-container');
    const shareLinkInput = document.getElementById('share-link-input');
    const copyLinkBtn = document.getElementById('btn-copy-link');
    const previewBtn = document.getElementById('btn-preview-link');

    if (openCreatorBtn) {
        openCreatorBtn.addEventListener('click', () => {
            // Pre-fill form with current card data
            document.getElementById('input-to').value = cardData.to || '';
            document.getElementById('input-from').value = cardData.from || '';
            document.getElementById('input-age').value = cardData.age || '';
            document.getElementById('input-theme').value = cardData.theme || 'sunset';
            document.getElementById('input-message').value = cardData.message || '';
            document.getElementById('input-gift-pin').value = cardData.giftPin || '2004';
            creatorModal.classList.add('open');
        });
    }

    if (closeCreatorBtn) {
        closeCreatorBtn.addEventListener('click', () => {
            creatorModal.classList.remove('open');
        });
    }

    if (creatorModal) {
        creatorModal.addEventListener('click', (e) => {
            if (e.target === creatorModal) {
                creatorModal.classList.remove('open');
            }
        });
    }

    if (creatorForm) {
        creatorForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const customData = {
                to: document.getElementById('input-to').value.trim() || 'Ella & Iva',
                from: document.getElementById('input-from').value.trim() || 'Alex',
                age: document.getElementById('input-age').value.trim(),
                theme: document.getElementById('input-theme').value,
                message: document.getElementById('input-message').value.trim() || defaultData.message,
                wishes: defaultData.wishes,
                giftPin: document.getElementById('input-gift-pin').value.trim() || '2004'
            };

            // Encode payload safely
            const jsonStr = JSON.stringify(customData);
            const base64Data = btoa(unescape(encodeURIComponent(jsonStr)));

            // Robust URL calculation for both local file:// and deployed http(s)://
            const currentOrigin = (window.location.origin && window.location.origin !== "null") 
                ? window.location.origin 
                : "";
            const baseUrl = currentOrigin 
                ? (currentOrigin + window.location.pathname) 
                : window.location.href.split('?')[0];
            const shareableUrl = `${baseUrl}?data=${base64Data}`;

            shareLinkInput.value = shareableUrl;
            linkContainer.style.display = 'block';

            showToast("✨ Shareable link ready! Copy and send it to your friend!");
        });
    }

    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
            if (!shareLinkInput.value) return;
            shareLinkInput.select();
            navigator.clipboard.writeText(shareLinkInput.value).then(() => {
                showToast("📋 Link copied to clipboard!");
            }).catch(() => {
                document.execCommand('copy');
                showToast("📋 Link copied to clipboard!");
            });
        });
    }

    if (previewBtn) {
        previewBtn.addEventListener('click', () => {
            if (shareLinkInput.value) {
                window.location.href = shareLinkInput.value;
            }
        });
    }

    // ----------------------------------------------------
    // Floating Background Sparkles Generator
    // ----------------------------------------------------
    function initSparkles() {
        const bg = document.getElementById('bg-sparkles');
        if (!bg) return;
        const count = 18;
        for (let i = 0; i < count; i++) {
            const dot = document.createElement('div');
            dot.className = 'sparkle-dot';
            const size = Math.random() * 8 + 4;
            dot.style.width = `${size}px`;
            dot.style.height = `${size}px`;
            dot.style.left = `${Math.random() * 100}%`;
            dot.style.animationDuration = `${Math.random() * 6 + 5}s`;
            dot.style.animationDelay = `${Math.random() * 5}s`;
            bg.appendChild(dot);
        }
    }

    // Helper: Toast notification
    function showToast(text) {
        let toast = document.getElementById('app-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'app-toast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    }

    // Helper: color lighten
    function lightenColor(col, amt) {
        let usePound = false;
        if (col[0] == "#") {
            col = col.slice(1);
            usePound = true;
        }
        let num = parseInt(col, 16);
        let r = (num >> 16) + amt;
        if (r > 255) r = 255; else if (r < 0) r = 0;
        let b = ((num >> 8) & 0x00FF) + amt;
        if (b > 255) b = 255; else if (b < 0) b = 0;
        let g = (num & 0x0000FF) + amt;
        if (g > 255) g = 255; else if (g < 0) g = 0;
        return (usePound ? "#" : "") + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
    }

    // Initialize application
    loadCardDataFromURL();
    renderCard();
    initSparkles();
});
