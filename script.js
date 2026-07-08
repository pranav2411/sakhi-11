// Sakhi's Birthday Countdown Scripts

document.addEventListener('DOMContentLoaded', () => {
    // Initialise Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 1. FLOATING HEARTS BACKGROUND
    initFloatingHearts();

    // 2. COUNTDOWN TIMER
    initCountdown();

    // 3. WISHES WALL
    initWishesWall();

    // 4. MUSIC PLAYER DRAGGABILITY & CONTROLS
    initPlayerDrag();
    initPlaylist();
});

// -------------------------------------------------------------
// 1. FLOATING HEARTS ENGINE
// -------------------------------------------------------------
function initFloatingHearts() {
    const container = document.getElementById('heartContainer');
    if (!container) return;

    // Spawn a heart every 600ms
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        
        // Randomise horizontal position, scale, and animation duration
        const left = Math.random() * 100;
        const duration = 6 + Math.random() * 6; // 6s to 12s
        const scale = 0.5 + Math.random() * 1.5;  // 0.5x to 2.0x
        
        heart.style.left = `${left}%`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.transform = `scale(${scale})`;
        
        // Set dynamic sizes (e.g. 14px to 28px)
        const size = Math.floor(14 + Math.random() * 14);
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        
        // Soft romantic palette colors (red, pink, orange, peach)
        const colors = ['rgba(230, 57, 70, 0.15)', 'rgba(69, 123, 157, 0.15)', 'rgba(255, 181, 167, 0.25)', 'rgba(244, 162, 97, 0.15)'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Inject smooth inline vector heart
        heart.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        `;
        
        container.appendChild(heart);
        
        // Remove from DOM after animation completes
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }, 600);
}

// -------------------------------------------------------------
// 2. COUNTDOWN TIMER ENGINE
// -------------------------------------------------------------
function initCountdown() {
    // Target: July 11, 2026 00:00:00 AM (Indian Standard Time or local time)
    // 2026-07-11 is month index 6 (July)
    const targetDate = new Date(2026, 6, 11, 0, 0, 0).getTime();
    
    const daysVal = document.getElementById('days');
    const hoursVal = document.getElementById('hours');
    const minutesVal = document.getElementById('minutes');
    const secondsVal = document.getElementById('seconds');
    const timerGrid = document.getElementById('timerGrid');
    const birthdayBanner = document.getElementById('birthdayBanner');
    const celebrateBtn = document.getElementById('celebrateBtn');

    let confettiInterval = null;

    function updateTimer() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            // Target date reached! Show birthday banner & confetti
            if (timerGrid) timerGrid.classList.add('hidden');
            if (birthdayBanner) birthdayBanner.classList.remove('hidden');
            
            // Trigger automatic continuous confetti
            if (!confettiInterval) {
                triggerConfettiShower();
                confettiInterval = setInterval(triggerConfettiShower, 3000);
            }
            
            clearInterval(timerActiveInterval);
            return;
        }

        // Calculations for days, hours, minutes and seconds
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Update elements with zero-padding
        if (daysVal) daysVal.innerText = String(days).padStart(2, '0');
        if (hoursVal) hoursVal.innerText = String(hours).padStart(2, '0');
        if (minutesVal) minutesVal.innerText = String(minutes).padStart(2, '0');
        if (secondsVal) secondsVal.innerText = String(seconds).padStart(2, '0');
    }

    // Run immediately and start interval
    updateTimer();
    const timerActiveInterval = setInterval(updateTimer, 1000);

    // Manual Celebrate Button click
    if (celebrateBtn) {
        celebrateBtn.addEventListener('click', () => {
            triggerConfettiShower();
            // Tiny heart burst
            confetti({
                particleCount: 50,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 50,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });
        });
    }
}

function triggerConfettiShower() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}

// -------------------------------------------------------------
// 3. WISHES WALL & LOVE NOTES BOARD
// -------------------------------------------------------------
function initWishesWall() {
    const polaroidGrid = document.getElementById('polaroidGrid');
    const wishForm = document.getElementById('wishForm');
    const wishSender = document.getElementById('wishSender');
    const wishText = document.getElementById('wishText');

    // Preloaded romantic notes from Pranav
    const defaultWishes = [
        {
            sender: "Pranav",
            text: "Happy birthday to my favorite human! Sakhi, you bring so much sunshine and joy into my life. Every day feels special with you, but today is the absolute best. Can't wait to celebrate you!",
            date: 1783531000000
        },
        {
            sender: "Pranav",
            text: "Wishing a beautiful birthday to the girl who has the sweetest smile and the warmest heart. You inspire me every single day. Here is to making endless memories together.",
            date: 1783532000000
        },
        {
            sender: "Pranav",
            text: "Happy Birthday Sakhi! May this day be just as beautiful, bright, and delightful as you are. I hope all your dreams come true today and always.",
            date: 1783533000000
        }
    ];

    // Load wishes from LocalStorage or use default list (with one-time version migration to clean old defaults)
    let savedWishes = JSON.parse(localStorage.getItem('sakhi_birthday_wishes'));
    const wishesVersion = localStorage.getItem('sakhi_wishes_version');
    
    if (wishesVersion !== '2') {
        savedWishes = null; // Clear old state to load new defaults
        localStorage.setItem('sakhi_wishes_version', '2');
    }
    
    if (!savedWishes || savedWishes.length === 0) {
        savedWishes = [...defaultWishes];
        localStorage.setItem('sakhi_birthday_wishes', JSON.stringify(savedWishes));
    }

    // Function to render all wishes
    function renderWishes() {
        if (!polaroidGrid) return;
        polaroidGrid.innerHTML = '';
        
        savedWishes.forEach(wish => {
            const card = document.createElement('div');
            card.classList.add('polaroid-card');
            
            // Random tiny rotation for polaroid effect
            const rotate = (Math.random() * 4 - 2).toFixed(1);
            card.style.transform = `rotate(${rotate}deg)`;
            
            card.innerHTML = `
                <p class="wish-message">"${escapeHtml(wish.text)}"</p>
                <div class="wish-meta">— ${escapeHtml(wish.sender)}</div>
            `;
            polaroidGrid.appendChild(card);
        });
    }

    // Handle Form Submission
    if (wishForm) {
        wishForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const sender = wishSender.value.trim();
            const text = wishText.value.trim();

            if (sender && text) {
                const newWish = {
                    sender,
                    text,
                    date: Date.now()
                };

                savedWishes.push(newWish);
                localStorage.setItem('sakhi_birthday_wishes', JSON.stringify(savedWishes));
                
                renderWishes();
                
                // Clear form
                wishSender.value = '';
                wishText.value = '';
                
                // Tiny celebration confetti
                if (typeof confetti === 'function') {
                    confetti({
                        particleCount: 40,
                        spread: 50,
                        origin: { y: 0.8 }
                    });
                }
            }
        });
    }

    // Initial render
    renderWishes();
}

function escapeHtml(string) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return String(string).replace(/[&<>"']/g, function(m) { return map[m]; });
}

// -------------------------------------------------------------
// 4. MUSIC PLAYER PLAYLIST & DRAGGABILITY
// -------------------------------------------------------------
const playlist = [
    { id: "i52TYO13Nyg", title: "Sheesha", artist: "Mitta Ror & Swara Verma" },
    { id: "1uypbHj8-Mk", title: "Kitab", artist: "Mr. Dutt ft. Vipin Foji" },
    { id: "prrmQ4RtMpA", title: "Gale Lag Ja", artist: "De Dana Dan" },
    { id: "rs5gAjNytAo", title: "Tere Liye", artist: "Prince" },
    { id: "JWFBMztGXE4", title: "Nadaaniyan", artist: "Akshath" },
    { id: "LlI1IkgP6BQ", title: "Rang Jo Lagyo", artist: "Ramaiya Vastavaiya" },
    { id: "GX4UPPxhOgA", title: "My Queen", artist: "KD Desirock & Swara Verma" },
    { id: "qdNeSV5UemY", title: "Tu Na Samjhe", artist: "Hellow Raja & Maxxturnn" }
];

let player = null;
let currentSongIndex = -1;
let isPlayerReady = false;

// Global callback for YouTube API
window.onYouTubeIframeAPIReady = function() {
    initYoutubePlayer(playlist[0].id, false);
};

function initYoutubePlayer(videoId, shouldAutoplay = true) {
    isPlayerReady = false;
    
    // Destroy previous instance to avoid duplication if it exists
    if (player) {
        try { player.destroy(); } catch(e) {}
    }

    player = new YT.Player('youtubePlayer', {
        height: '100%',
        width: '100%',
        videoId: videoId,
        playerVars: {
            'playsinline': 1,
            'controls': 1,
            'rel': 0,
            'modestbranding': 1,
            'autoplay': shouldAutoplay ? 1 : 0
        },
        events: {
            'onReady': (event) => {
                isPlayerReady = true;
                if (shouldAutoplay) {
                    event.target.playVideo();
                }
            },
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    isPlayerReady = true;
}

function onPlayerStateChange(event) {
    const playPauseBtn = document.getElementById('playPauseBtn');
    
    // State 1 = Playing, State 2 = Paused
    if (event.data === YT.PlayerState.PLAYING) {
        updatePlayPauseButton(true);
        updatePlaylistCardState(currentSongIndex, true);
    } else {
        updatePlayPauseButton(false);
        updatePlaylistCardState(currentSongIndex, false);
    }
    
    // Automatically play next song when current song ends
    if (event.data === YT.PlayerState.ENDED) {
        playNextSong();
    }
}

function initPlaylist() {
    const songCards = document.querySelectorAll('.song-card');
    const miniPlayer = document.getElementById('miniPlayer');
    const playerTrackTitle = document.getElementById('playerTrackTitle');
    const playerTrackArtist = document.getElementById('playerTrackArtist');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const prevSongBtn = document.getElementById('prevSongBtn');
    const nextSongBtn = document.getElementById('nextSongBtn');
    const playerMinimizeBtn = document.getElementById('playerMinimizeBtn');
    const playerCloseBtn = document.getElementById('playerCloseBtn');

    // Initially hide the player since no song is selected
    if (miniPlayer) {
        miniPlayer.style.display = 'none';
    }

    // Attach click events to all song cards in the list
    songCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            playSong(index);
        });
    });

    // Control: Play / Pause toggle
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (!isPlayerReady || !player) return;
            const state = player.getPlayerState();
            if (state === YT.PlayerState.PLAYING) {
                player.pauseVideo();
            } else {
                player.playVideo();
            }
        });
    }

    // Control: Next Song
    if (nextSongBtn) {
        nextSongBtn.addEventListener('click', playNextSong);
    }

    // Control: Previous Song
    if (prevSongBtn) {
        prevSongBtn.addEventListener('click', playPrevSong);
    }

    // Control: Minimize / Expand video panel
    if (playerMinimizeBtn) {
        playerMinimizeBtn.addEventListener('click', () => {
            if (miniPlayer) {
                miniPlayer.classList.toggle('minimized');
                // Change minus icon to maximize icon if needed
                const icon = playerMinimizeBtn.querySelector('i');
                if (miniPlayer.classList.contains('minimized')) {
                    icon.setAttribute('data-lucide', 'chevrons-up');
                } else {
                    icon.setAttribute('data-lucide', 'minus');
                }
                if (window.lucide) {
                    window.lucide.createIcons();
                }
            }
        });
    }

    // Control: Close/Pause Player
    if (playerCloseBtn) {
        playerCloseBtn.addEventListener('click', () => {
            if (player && isPlayerReady) {
                player.pauseVideo();
            }
            if (miniPlayer) {
                miniPlayer.style.display = 'none';
            }
            // Clear playing cards
            updatePlaylistCardState(-1, false);
            currentSongIndex = -1;
        });
    }
}

function playSong(index) {
    if (index < 0 || index >= playlist.length) return;
    
    currentSongIndex = index;
    const song = playlist[index];
    const miniPlayer = document.getElementById('miniPlayer');
    const playerTrackTitle = document.getElementById('playerTrackTitle');
    const playerTrackArtist = document.getElementById('playerTrackArtist');

    // Make player visible
    if (miniPlayer && miniPlayer.style.display === 'none') {
        miniPlayer.style.display = 'flex';
        miniPlayer.classList.remove('minimized'); // Ensure video is expanded when first clicked
    }

    // Update player header titles
    if (playerTrackTitle) playerTrackTitle.innerText = song.title;
    if (playerTrackArtist) playerTrackArtist.innerText = song.artist;

    // Load and play video in YouTube Iframe
    if (player && isPlayerReady && typeof player.loadVideoById === 'function') {
        player.loadVideoById(song.id);
        player.playVideo();
    } else {
        // Fallback: If YT API is loaded but player wasn't initialized or ready
        if (window.YT && window.YT.Player) {
            initYoutubePlayer(song.id, true);
        } else {
            console.error("YouTube Player API not loaded yet.");
        }
    }

    // Highlight playing state in list
    updatePlaylistCardState(index, true);
}

function playNextSong() {
    let nextIndex = currentSongIndex + 1;
    if (nextIndex >= playlist.length) {
        nextIndex = 0; // Wrap around to start
    }
    playSong(nextIndex);
}

function playPrevSong() {
    let prevIndex = currentSongIndex - 1;
    if (prevIndex < 0) {
        prevIndex = playlist.length - 1; // Wrap around to end
    }
    playSong(prevIndex);
}

function updatePlayPauseButton(isPlaying) {
    const playPauseBtn = document.getElementById('playPauseBtn');
    if (!playPauseBtn) return;
    
    const icon = playPauseBtn.querySelector('i');
    if (isPlaying) {
        icon.setAttribute('data-lucide', 'pause');
    } else {
        icon.setAttribute('data-lucide', 'play');
    }
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function updatePlaylistCardState(activeIndex, isPlaying) {
    const songCards = document.querySelectorAll('.song-card');
    
    songCards.forEach((card, index) => {
        // Reset state
        card.classList.remove('playing');
        const icon = card.querySelector('.play-state-icon');
        icon.setAttribute('data-lucide', 'play');
        
        if (index === activeIndex) {
            card.classList.add('playing');
            if (isPlaying) {
                icon.setAttribute('data-lucide', 'volume-2');
            }
        }
    });

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// -------------------------------------------------------------
// DRAGGABILITY IMPLEMENTATION FOR MINI PLAYER
// -------------------------------------------------------------
function initPlayerDrag() {
    const playerEl = document.getElementById('miniPlayer');
    const headerEl = document.getElementById('playerHeader');
    if (!playerEl || !headerEl) return;

    let isDragging = false;
    let currentX = 0;
    let currentY = 0;
    let initialX = 0;
    let initialY = 0;
    let xOffset = 0;
    let yOffset = 0;

    headerEl.addEventListener('mousedown', dragStart);
    headerEl.addEventListener('touchstart', dragStart, { passive: true });

    document.addEventListener('mousemove', drag);
    document.addEventListener('touchmove', drag, { passive: false });

    document.addEventListener('mouseup', dragEnd);
    document.addEventListener('touchend', dragEnd);

    function dragStart(e) {
        // Exclude minimize and close buttons
        if (e.target.closest('.player-btn') || e.target.closest('.audio-control-btn')) {
            return;
        }

        if (e.type === "touchstart") {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }

        isDragging = true;
    }

    function drag(e) {
        if (!isDragging) return;

        // Prevent background scrolling on touch devices
        if (e.type === "touchmove" && e.cancelable) {
            e.preventDefault();
        }

        if (e.type === "touchmove") {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, playerEl);
    }

    function setTranslate(xPos, yPos, el) {
        el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    }

    function dragEnd() {
        isDragging = false;
    }
}
