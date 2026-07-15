/* ══════════════════════════════════════════════════════════════════════
   StadiumOS — Premium Console Controller script
   Vanila JS Controller Core with Shimmer loaders & Siri Waveform loops
   ══════════════════════════════════════════════════════════════════════ */

// ─── Shared App State ───
let appState = {
    activeTab: 'voice',
    notifications: [
        { id: 1, type: 'match', title: 'GOAL! Argentina 1 - 0 France', desc: 'Lionel Messi scores on a penalty kick in the 34th minute!', time: '4m ago', read: false, icon: '⚽' },
        { id: 2, type: 'security', title: 'Gate B4 Congestion Alert', desc: 'Egress bottleneck detected at Portal B4. Exit gates redirection active.', time: '7m ago', read: false, icon: '⚠️' },
        { id: 3, type: 'security', title: 'Weather Advisory: Peak Temperature', desc: 'Temp is 34°C. Spectators advised to stay hydrated. Water checkpoints open.', time: '12m ago', read: false, icon: '🌡️' },
        { id: 4, type: 'transport', title: 'Metro Red Line Acceleration', desc: 'Metro transit spacing reduced to 2-minute intervals for egress.', time: '15m ago', read: true, icon: '🚇' },
        { id: 5, type: 'security', title: 'Medical Station Relocated', desc: 'First Aid checkpoint 3 has moved to Level 1 Corridor 8.', time: '20m ago', read: true, icon: '🚑' }
    ],
    incidents: [
        { id: 1, type: 'Medical', time: '3m ago', desc: 'Heat exhaustion reported in Corridor 12 (near Section 104).', priority: 'high', status: '🚑 EMT Dispatched' },
        { id: 2, type: 'Security', time: '7m ago', desc: 'Ticket mismatch dispute causing blockage at Turnstile B4.', priority: 'moderate', status: '👮 Marshal Responding' }
    ],
    kpi: {
        attendance: 88412,
        maxCapacity: 92000,
        alerts: 2,
        volunteers: 512,
        energy: 85.4
    },
    voiceOutputActive: true,
    a11y: {
        largeText: false,
        highContrast: false,
        wheelchairPaths: false,
        voiceGuidance: false
    },
    sosActive: false,
    sosCountdown: 3,
    sosTimerId: null
};

// ─── Sound System (Synthesizer via Web Audio API) ───
let audioCtx = null;
function playAlarmChime() {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // Create oscillator for emergency sweep
        let osc = audioCtx.createOscillator();
        let gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(1200, audioCtx.currentTime + 0.25);
        osc.frequency.linearRampToValueAtTime(800, audioCtx.currentTime + 0.5);

        gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.005, audioCtx.currentTime + 0.55);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.6);
    } catch (e) {
        console.warn('Audio Synthesis blocked.');
    }
}

// ─── Initialize ───
document.addEventListener('DOMContentLoaded', () => {
    initAppRouting();
    initMobileNav();
    initNotificationsFeed();
    initVoiceAssistant();
    initNavigationMap();
    initCommandCenter();
    initSOSSystem();
    initAccessibility();
    initSmartTransport();
    initUserProfile();
    initAnalytics();

    // Trigger URL tab route deep-links
    initNavigationFromURL();

    // Trigger Boot loading skeleton timers sequence
    initBootLoaderSequence();
});

// ─── SHIMMER SKELETON BOOT LOADER TIMEOUTS ───
function initBootLoaderSequence() {
    setTimeout(() => {
        // 1. AI Voice Copilot
        document.querySelectorAll('.ui-voice-skeleton').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.ui-voice-content').forEach(el => el.style.display = 'block');

        // 2. Command Center KPIs
        document.querySelectorAll('.ui-kpi-skeleton').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.ui-kpi-content').forEach(el => {
            el.style.display = 'block';
            el.style.animation = 'panelFadeIn 0.4s ease forwards';
        });

        // 3. Command Center Incidents
        document.querySelectorAll('.ui-cc-incident-skeleton').forEach(el => el.style.display = 'none');
        resolveIncident(-1); // Populate incident lists

        // 4. Smart Transport departures
        document.querySelectorAll('.ui-metro-skeleton').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.ui-metro-content').forEach(el => el.style.display = 'block');

        // 5. Enterprise Analytics graph
        document.querySelectorAll('.ui-analytics-skeleton').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.ui-analytics-content').forEach(el => el.style.display = 'block');
    }, 850);
}

// ─── 1. ROUTING & TAB NAVIGATION ───
const tabTitles = {
    'voice': 'AI Voice Copilot',
    'navigation': 'Smart Navigation',
    'command': 'Command Center',
    'crowd': 'Crowd Intelligence',
    'emergency': 'Emergency Response Center',
    'accessibility': 'Accessibility Assistant',
    'transport': 'Smart Transportation',
    'profile': 'User Profile & Ticket',
    'notifications': 'Notification Center',
    'analytics': 'Enterprise Analytics'
};

function initAppRouting() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.dataset.tab;
            setActiveTab(targetTab);
        });
    });

    document.getElementById('headerBellBtn').addEventListener('click', () => setActiveTab('notifications'));
    document.getElementById('headerAvatarBtn').addEventListener('click', () => setActiveTab('profile'));
}

function setActiveTab(tabId) {
    if (!tabTitles[tabId]) return;

    appState.activeTab = tabId;

    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.tab === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    document.querySelectorAll('.tab-panel').forEach(panel => {
        if (panel.id === `panel-${tabId}`) {
            panel.classList.add('active');
        } else {
            panel.classList.remove('active');
        }
    });

    document.getElementById('headerTitle').textContent = tabTitles[tabId];

    const cleanUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}?tab=${tabId}`;
    window.history.pushState({ path: cleanUrl }, '', cleanUrl);

    if (tabId === 'voice') {
        resizeVoiceCanvas();
    }
}

function initNavigationFromURL() {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam && tabTitles[tabParam]) {
        setActiveTab(tabParam);
    }
}

function initMobileNav() {
    const sidebar = document.getElementById('appSidebar');
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    const closeBtn = document.getElementById('sidebarCloseBtn');

    toggleBtn.addEventListener('click', () => sidebar.classList.add('mobile-open'));
    closeBtn.addEventListener('click', () => sidebar.classList.remove('mobile-open'));

    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => sidebar.classList.remove('mobile-open'));
    });
}

// ─── 2. NOTIFICATIONS CENTER ───
function initNotificationsFeed() {
    const filterButtons = document.querySelectorAll('.filter-tab-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderNotifications(btn.dataset.filter);
        });
    });

    document.getElementById('notifClearAllBtn').addEventListener('click', () => {
        appState.notifications = [];
        updateNotificationBadges();
        renderNotifications('all');
    });

    // Boot Delay notification load
    setTimeout(() => {
        document.querySelectorAll('.ui-notif-skeleton').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.ui-notif-content').forEach(el => el.style.display = 'block');
        renderNotifications('all');
    }, 850);

    updateNotificationBadges();
}

function updateNotificationBadges() {
    const unreadCount = appState.notifications.filter(n => !n.read).length;
    const badgeSidebar = document.getElementById('navNotificationBadge');
    const badgeHeader = document.getElementById('headerNotificationBadge');

    badgeSidebar.textContent = unreadCount;
    badgeHeader.textContent = unreadCount;

    badgeSidebar.style.display = unreadCount > 0 ? 'block' : 'none';
    badgeHeader.style.display = unreadCount > 0 ? 'flex' : 'none';
}

function renderNotifications(filter = 'all') {
    const container = document.getElementById('notificationsFeedList');
    if (!container) return;

    let filtered = appState.notifications;
    if (filter === 'security') {
        filtered = appState.notifications.filter(n => n.type === 'security');
    } else if (filter === 'match') {
        filtered = appState.notifications.filter(n => n.type === 'match');
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state-visual">
                <div class="empty-state-icon">📭</div>
                <div class="empty-state-title">All Cleared</div>
                <div class="empty-state-desc">You don't have any incoming alerts or updates at this time.</div>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map((notif) => `
        <div class="notif-feed-item ${notif.read ? '' : 'unread'}" data-id="${notif.id}">
            <div class="icon">${notif.icon}</div>
            <div class="content-body">
                <div class="title">${notif.title}</div>
                <div class="desc">${notif.desc}</div>
                <div class="time-meta">${notif.time}</div>
            </div>
            <button class="dismiss-btn" onclick="dismissNotification(${notif.id})" title="Dismiss Alert">✕</button>
        </div>
    `).join('');
}

function dismissNotification(id) {
    appState.notifications = appState.notifications.filter(n => n.id !== id);
    updateNotificationBadges();
    const activeFilter = document.querySelector('.filter-tab-btn.active').dataset.filter;
    renderNotifications(activeFilter);
}

function pushNotification(type, title, desc, icon = 'ℹ️') {
    const newNotif = {
        id: Date.now(),
        type,
        title,
        desc,
        time: 'Just now',
        read: false,
        icon
    };
    appState.notifications.unshift(newNotif);
    updateNotificationBadges();
    if (appState.activeTab === 'notifications') {
        const activeFilter = document.querySelector('.filter-tab-btn.active').dataset.filter;
        renderNotifications(activeFilter);
    }
}

// ─── 3. AI VOICE ASSISTANT ───
let micListening = false;
let waveAnimationId = null;

function initVoiceAssistant() {
    const micBtn = document.getElementById('voiceMicBtn');
    const inputField = document.getElementById('chatTextInput');
    const sendBtn = document.getElementById('chatSendBtn');

    micBtn.addEventListener('click', toggleMicListening);
    sendBtn.addEventListener('click', handleUserTextInput);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserTextInput();
    });

    document.querySelectorAll('.prompt-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const query = chip.dataset.prompt;
            postUserMessage(query);
            simulateAIResponse(query);
        });
    });

    document.getElementById('voiceOutputToggle').addEventListener('change', (e) => {
        appState.voiceOutputActive = e.target.checked;
    });

    document.getElementById('quickEmergencySOS').addEventListener('click', () => {
        setActiveTab('emergency');
        triggerSOSCountdown();
    });
    
    document.getElementById('quickMedicalAssist').addEventListener('click', () => {
        postUserMessage("Requesting medical assistance.");
        simulateAIResponse("Emergency Medical alert sent. Responders are dispatching to Section 104 Corridor 12.");
        pushIncident('Medical', 'Emergency assistance request from spectator.', 'high');
    });

    document.getElementById('quickSecurityAlert').addEventListener('click', () => {
        postUserMessage("Security incident report.");
        simulateAIResponse("Venue Marshals alerted. A security officer is navigating to Section 104.");
        pushIncident('Security', 'Spectator logged security warning.', 'moderate');
    });

    resizeVoiceCanvas();
    window.addEventListener('resize', resizeVoiceCanvas);
}

function resizeVoiceCanvas() {
    const canvas = document.getElementById('waveformCanvas');
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}

function toggleMicListening() {
    const micBtn = document.getElementById('voiceMicBtn');
    const statusText = document.getElementById('micStatusText');
    micListening = !micListening;

    if (micListening) {
        micBtn.classList.add('active');
        statusText.textContent = "Listening...";
        startWaveformAnimation();
        
        setTimeout(() => {
            if (micListening) {
                toggleMicListening();
                const queries = [
                    "Find fastest route to Seat B23 from Entrance B",
                    "When is the next Metro train heading back to Doha center?",
                    "What is the current crowd congestion alert level for Exit Gate B?"
                ];
                const randomQ = queries[Math.floor(Math.random() * queries.length)];
                postUserMessage(randomQ);
                simulateAIResponse(randomQ);
            }
        }, 3200);
    } else {
        micBtn.classList.remove('active');
        statusText.textContent = "Click to Speak";
        stopWaveformAnimation();
    }
}

// Draw beautiful multi-color overlapping Bezier waves (Siri/Gemini style)
function startWaveformAnimation() {
    const canvas = document.getElementById('waveformCanvas');
    const ctx = canvas.getContext('2d');
    let phase = 0;

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const waves = [
            { color: 'rgba(26, 60, 143, 0.45)', speed: 0.08, freq: 0.04, amp: 26 }, // Royal Blue
            { color: 'rgba(0, 180, 216, 0.5)', speed: 0.12, freq: 0.05, amp: 32 },  // Electric Cyan
            { color: 'rgba(16, 185, 129, 0.4)', speed: 0.06, freq: 0.03, amp: 20 }   // Emerald
        ];

        waves.forEach((w) => {
            ctx.strokeStyle = w.color;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            
            for (let i = 0; i < canvas.width; i++) {
                const x = i;
                // Form a self-contained capsule wave using a dampening multiplier envelope
                const dampening = Math.sin(i * Math.PI / canvas.width);
                const y = canvas.height / 2 + Math.sin(phase * w.speed + i * w.freq) * w.amp * dampening;
                
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        });

        phase += 1;
        waveAnimationId = requestAnimationFrame(draw);
    }
    draw();
}

function stopWaveformAnimation() {
    if (waveAnimationId) cancelAnimationFrame(waveAnimationId);
    const canvas = document.getElementById('waveformCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function handleUserTextInput() {
    const input = document.getElementById('chatTextInput');
    const text = input.value.trim();
    if (!text) return;

    postUserMessage(text);
    input.value = '';
    simulateAIResponse(text);
}

function postUserMessage(msgText) {
    const chatContainer = document.getElementById('voiceChatMessages');
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-msg glass-card';
    userMsg.innerHTML = `<p>${msgText}</p>`;
    chatContainer.appendChild(userMsg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function simulateAIResponse(userPrompt) {
    const indicator = document.getElementById('chatTypingIndicator');
    indicator.style.display = 'flex';

    setTimeout(() => {
        indicator.style.display = 'none';
        
        let responseText = "I did not understand the request. You can ask about parking, metro details, routes to Seat B23, or trigger emergency controls.";
        const normalized = userPrompt.toLowerCase();

        if (normalized.includes('seat') || normalized.includes('route') || normalized.includes('guidance')) {
            responseText = "Navigating to Seat B23: Take Entrance B, ascend Elevator East to Floor level 2, turn left along corridor B. Total distance is 340m, estimated walk is 4 minutes.";
        } else if (normalized.includes('metro') || normalized.includes('train')) {
            responseText = "Lusail Metro Station is normal. The next Red Line train departs in 3 minutes heading back to Doha Central. Frequency is 2-minute loops.";
        } else if (normalized.includes('toilet') || normalized.includes('restroom')) {
            responseText = "Wheelchair accessible restrooms are located right of elevator checkpoint East, Level 2 Corridor 12.";
        } else if (normalized.includes('congestion') || normalized.includes('traffic')) {
            responseText = "Egress forecast shows Gate B is heavily loaded (18m wait). We recommend exiting via Gate C, which has a shuttle connector and minimal waiting (2m).";
        } else if (normalized.includes('emergency') || normalized.includes('medical') || normalized.includes('sos')) {
            responseText = "Emergency response activated. Rapid safety teams are monitoring Section 104.";
        }

        const chatContainer = document.getElementById('voiceChatMessages');
        const aiMsg = document.createElement('div');
        aiMsg.className = 'message ai-msg glass-card';
        aiMsg.innerHTML = `<p>${responseText}</p>`;
        chatContainer.appendChild(aiMsg);
        chatContainer.scrollTop = chatContainer.scrollHeight;

        if (appState.voiceOutputActive) {
            speakVoiceReply(responseText);
        }
    }, 1500);
}

function speakVoiceReply(phrase) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(phrase);
    const lang = document.getElementById('appLanguageSelect').value;
    
    if (lang === 'es') utterance.lang = 'es-ES';
    else if (lang === 'ar') utterance.lang = 'ar-QA';
    else if (lang === 'fr') utterance.lang = 'fr-FR';
    else if (lang === 'pt') utterance.lang = 'pt-BR';
    else utterance.lang = 'en-US';

    window.speechSynthesis.speak(utterance);
}

// ─── 4. SMART STADIUM NAVIGATION ───
function initNavigationMap() {
    const navForm = document.getElementById('navigationForm');
    const a11yFormToggle = document.getElementById('navA11yToggle');

    navForm.addEventListener('submit', (e) => {
        e.preventDefault();
        calculateMapRoute();
    });

    a11yFormToggle.addEventListener('change', (e) => {
        appState.a11y.wheelchairPaths = e.target.checked;
        document.getElementById('a11yWheelchairDefaultToggle').checked = e.target.checked;
        
        if (document.getElementById('navRouteStats').style.display === 'flex') {
            calculateMapRoute();
        }
    });

    document.getElementById('mapViewL2').addEventListener('click', () => {
        document.getElementById('mapViewL2').classList.add('active');
        document.getElementById('mapViewL1').classList.remove('active');
        document.getElementById('mapTitleText').textContent = "Stadium Floor Level 2 — General Map";
    });

    document.getElementById('mapViewL1').addEventListener('click', () => {
        document.getElementById('mapViewL1').classList.add('active');
        document.getElementById('mapViewL2').classList.remove('active');
        document.getElementById('mapTitleText').textContent = "Stadium Floor Level 1 — Concourse Level";
    });
}

function calculateMapRoute() {
    const statsContainer = document.getElementById('navRouteStats');
    const stepsContainer = document.getElementById('navDirectionsList');
    const pathLineStandard = document.getElementById('mapActivePath');
    const pathLineA11y = document.getElementById('mapActiveA11yPath');
    const stepsList = document.getElementById('navStepsContainer');

    statsContainer.style.display = 'flex';
    stepsContainer.style.display = 'block';

    if (appState.a11y.wheelchairPaths) {
        document.getElementById('navRouteDist').textContent = "480 meters";
        document.getElementById('navRouteTime').textContent = "~ 6 minutes";
        stepsList.innerHTML = `
            <li>Enter Portal Entrance B (Wheelchair-friendly corridor)</li>
            <li>Proceed to Elevator Portal East (60m)</li>
            <li>Take elevator L2 to level 2</li>
            <li>Take exit corridor B-2 ramp, Seat B23 is on your right</li>
        `;
        pathLineStandard.style.display = 'none';
        pathLineA11y.style.display = 'block';
        pathLineA11y.setAttribute('d', 'M 250,328 L 130,110 L 250,80 L 370,110 L 380,230');
    } else {
        document.getElementById('navRouteDist').textContent = "340 meters";
        document.getElementById('navRouteTime').textContent = "~ 4 minutes";
        stepsList.innerHTML = `
            <li>Enter Gate B entrance portals</li>
            <li>Walk straight to level 1 lobby</li>
            <li>Ascend escalator E4 to Level 2 (100m)</li>
            <li>Turn left at Corridor B, Seat B23 is 40m along aisle</li>
        `;
        pathLineA11y.style.display = 'none';
        pathLineStandard.style.display = 'block';
        pathLineStandard.setAttribute('d', 'M 250,328 L 130,240 L 130,110 L 380,230');
    }

    playAlarmChime();
}

// ─── 5. AI COMMAND CENTER ───
let ccTickerInterval = null;

function initCommandCenter() {
    ccTickerInterval = setInterval(() => {
        if (appState.activeTab === 'command') {
            if (appState.kpi.attendance < appState.kpi.maxCapacity - 500) {
                appState.kpi.attendance += Math.floor(Math.random() * 8) + 1;
                const attElement = document.getElementById('kpiAttendance');
                if (attElement && attElement.style.display !== 'none') {
                    attElement.textContent = appState.kpi.attendance.toLocaleString();
                }
            }
            appState.kpi.energy = (85.0 + Math.random() * 1.5).toFixed(1);
            const energyEl = document.getElementById('kpiEnergy');
            if (energyEl && energyEl.style.display !== 'none') {
                energyEl.textContent = `${appState.kpi.energy} MW/h`;
            }
        }
    }, 4000);

    document.getElementById('commandCenterBroadcastBtn').addEventListener('click', () => {
        pushNotification('security', 'CRITICAL EVACUATION ALARM ISSUED', 'Operator broadcast emergency evacuation. Direct spectators to Exit Gates A & C.', '🚨');
        alert("🚨 EVACUATION ALARM BROADCASTED: Urgent alert has been dispatched to all digital signage boards and user profiles.");
    });
}

function resolveIncident(id) {
    appState.incidents = appState.incidents.filter(inc => inc.id !== id);
    appState.kpi.alerts = appState.incidents.length;
    
    const countBadge = document.getElementById('incidentBadgeCount');
    if (countBadge) countBadge.textContent = appState.kpi.alerts;
    
    const alertCountEl = document.getElementById('kpiAlertCount');
    if (alertCountEl) alertCountEl.textContent = appState.kpi.alerts;

    const incidentContainer = document.getElementById('ccIncidentListContainer');
    if (!incidentContainer) return;

    incidentContainer.innerHTML = appState.incidents.map(inc => `
        <div class="incident-item priority-${inc.priority} glass-card">
            <div class="incident-meta">
                <span class="tag">${inc.type}</span>
                <span class="time">${inc.time}</span>
            </div>
            <p class="desc">${inc.desc}</p>
            <div class="actions">
                <span class="status-indicator">${inc.status}</span>
                <button class="resolve-btn" onclick="resolveIncident(${inc.id})">Clear</button>
            </div>
        </div>
    `).join('');

    if (appState.incidents.length === 0) {
        incidentContainer.innerHTML = `
            <div class="empty-state-visual" style="padding: 20px;">
                <div class="empty-state-icon" style="font-size: 24px;">✓</div>
                <div class="empty-state-title" style="font-size:14px;">All Logs Resolved</div>
                <div class="empty-state-desc" style="font-size:12px;">No active dispatch reports in sector fields.</div>
            </div>
        `;
    }

    if (id !== -1) {
        pushNotification('security', `Incident Cleared`, `Incident ID EV-${id} resolved by operator. Dispatch stood down.`, '✓');
    }
}

function pushIncident(type, desc, priority) {
    const newInc = {
        id: Date.now(),
        type,
        time: 'Just now',
        desc,
        priority,
        status: '👮 Dispatching Rapid Response Team'
    };
    appState.incidents.push(newInc);
    appState.kpi.alerts = appState.incidents.length;

    const alertCountEl = document.getElementById('kpiAlertCount');
    if (alertCountEl) alertCountEl.textContent = appState.kpi.alerts;
    
    const incidentContainer = document.getElementById('ccIncidentListContainer');
    if (incidentContainer) {
        const countBadge = document.getElementById('incidentBadgeCount');
        if (countBadge) countBadge.textContent = appState.kpi.alerts;
        resolveIncident(-1); // Reload list
    }
}

// ─── 6. EMERGENCY RESPONSE (SOS) ───
function initSOSSystem() {
    const sosBtn = document.getElementById('mainSOSButton');
    const cancelBtn = document.getElementById('sosCancelBtn');

    sosBtn.addEventListener('click', () => {
        if (!appState.sosActive) triggerSOSCountdown();
    });

    cancelBtn.addEventListener('click', resetSOSSystem);
}

function triggerSOSCountdown() {
    appState.sosActive = true;
    appState.sosCountdown = 3;
    
    const sosBtn = document.getElementById('mainSOSButton');
    const cancelBtn = document.getElementById('sosCancelBtn');
    const countdownLabel = document.getElementById('sosCountdownLabel');
    const statusFeedback = document.getElementById('sosStatusFeedback');

    sosBtn.classList.add('sos-active');
    cancelBtn.style.display = 'block';

    countdownLabel.textContent = appState.sosCountdown;
    playAlarmChime();

    appState.sosTimerId = setInterval(() => {
        appState.sosCountdown--;
        if (appState.sosCountdown > 0) {
            countdownLabel.textContent = appState.sosCountdown;
            playAlarmChime();
        } else {
            clearInterval(appState.sosTimerId);
            countdownLabel.textContent = "ACTIVE";
            statusFeedback.innerHTML = `
                <div class="status-active-alert">
                    <h4>🚨 EMERGENCY SOS DISPATCHED</h4>
                    <p><b>Triangulation Coordinates:</b> Lat 25.42118 / Lon 51.48831 (Lusail Section 104)</p>
                    <p><b>Responder Dispatch:</b> Officer Sarah Connor (Stadium Security Unit B) dispatched. ETA is ~30 seconds.</p>
                </div>
            `;
            pushNotification('security', 'EMERGENCY SOS TRANSMITTED', 'Spectator triggered SOS from Sector 104. Dispatch coordinates sent to security center.', '🚨');
            
            setTimeout(playAlarmChime, 500);
            setTimeout(playAlarmChime, 1000);
            setTimeout(playAlarmChime, 1500);
        }
    }, 1000);
}

function resetSOSSystem() {
    if (appState.sosTimerId) clearInterval(appState.sosTimerId);
    appState.sosActive = false;
    
    const sosBtn = document.getElementById('mainSOSButton');
    const cancelBtn = document.getElementById('sosCancelBtn');
    const countdownLabel = document.getElementById('sosCountdownLabel');
    const statusFeedback = document.getElementById('sosStatusFeedback');

    sosBtn.classList.remove('sos-active');
    cancelBtn.style.display = 'none';
    countdownLabel.textContent = "Ready";
    statusFeedback.innerHTML = `<p class="status-waiting">🟢 SOS system is armed. Triangulation checkpoints operational.</p>`;
}

// ─── 7. ACCESSIBILITY ASSISTANT ───
function initAccessibility() {
    const textToggle = document.getElementById('a11yLargeTextToggle');
    const contrastToggle = document.getElementById('a11yContrastToggle');
    const wheelchairToggle = document.getElementById('a11yWheelchairDefaultToggle');

    textToggle.addEventListener('change', (e) => {
        appState.a11y.largeText = e.target.checked;
        if (e.target.checked) document.body.classList.add('large-text-active');
        else document.body.classList.remove('large-text-active');
    });

    contrastToggle.addEventListener('change', (e) => {
        appState.a11y.highContrast = e.target.checked;
        if (e.target.checked) document.body.classList.add('high-contrast-active');
        else document.body.classList.remove('high-contrast-active');
    });

    wheelchairToggle.addEventListener('change', (e) => {
        appState.a11y.wheelchairPaths = e.target.checked;
        document.getElementById('navA11yToggle').checked = e.target.checked;
    });

    document.getElementById('a11yRequestVolunteerBtn').addEventListener('click', () => {
        alert("🙋 ASSISTANCE REQUESTED: Stadium operations volunteer has been assigned. Meet at Sector 104 Corridor 12 Info point in 5 mins.");
        pushNotification('security', 'Physical Aid Assigned', 'Spectator requested volunteer navigation assistance at Level 2 corridor 12.', '🙋');
    });

    startSignLanguageAnimation();
}

// Refine skeletal ASL translation avatar moves
function startSignLanguageAnimation() {
    const canvas = document.getElementById('signLanguageCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 200;

    let time = 0;

    function renderSign() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#090E1A'; // Rich deep slate fill
        ctx.fillRect(0,0, canvas.width, canvas.height);

        ctx.strokeStyle = '#F1F5F9';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Head face profile details
        ctx.beginPath();
        ctx.arc(150, 50, 16, 0, Math.PI * 2);
        ctx.stroke();

        // Face details
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.beginPath();
        ctx.arc(150, 50, 10, 0, Math.PI, false);
        ctx.fill();

        // Shoulder base spine
        ctx.beginPath();
        ctx.moveTo(150, 66);
        ctx.lineTo(150, 125);
        ctx.stroke();

        // Shoulders (broader, modern alignment)
        ctx.beginPath();
        ctx.moveTo(115, 80);
        ctx.lineTo(185, 80);
        ctx.stroke();

        // Translating hands calculations (wavy natural movements loops)
        const leftHandX = 100 + Math.cos(time * 0.08) * 16;
        const leftHandY = 90 + Math.sin(time * 0.12) * 22;
        
        const rightHandX = 200 + Math.sin(time * 0.1) * 20;
        const rightHandY = 95 + Math.cos(time * 0.15) * 24;

        // Left arm joints bending coordinates
        const leftElbowX = 110 + Math.sin(time * 0.05) * 8;
        const leftElbowY = 110 + Math.cos(time * 0.08) * 8;

        ctx.beginPath();
        ctx.moveTo(115, 80);
        ctx.lineTo(leftElbowX, leftElbowY);
        ctx.lineTo(leftHandX, leftHandY);
        ctx.stroke();

        // Right arm joints bending coordinates
        const rightElbowX = 190 + Math.cos(time * 0.06) * 8;
        const rightElbowY = 115 + Math.sin(time * 0.07) * 8;

        ctx.beginPath();
        ctx.moveTo(185, 80);
        ctx.lineTo(rightElbowX, rightElbowY);
        ctx.lineTo(rightHandX, rightHandY);
        ctx.stroke();

        // Draw multiple tracker joints rings
        ctx.fillStyle = 'var(--electric-cyan)';
        ctx.beginPath();
        ctx.arc(leftHandX, leftHandY, 4.5, 0, Math.PI*2);
        ctx.arc(rightHandX, rightHandY, 4.5, 0, Math.PI*2);
        ctx.fill();

        ctx.fillStyle = 'var(--emerald)';
        ctx.beginPath();
        ctx.arc(leftElbowX, leftElbowY, 3, 0, Math.PI*2);
        ctx.arc(rightElbowX, rightElbowY, 3, 0, Math.PI*2);
        ctx.fill();

        time++;
        requestAnimationFrame(renderSign);
    }
    renderSign();
}

// ─── 8. SMART TRANSPORT ───
let transportTimerInterval = null;

function initSmartTransport() {
    transportTimerInterval = setInterval(() => {
        if (appState.activeTab === 'transport') {
            document.querySelectorAll('.countdown-timers').forEach(group => {
                const primaryTimer = group.querySelector('.timer:first-child');
                let curVal = parseInt(primaryTimer.textContent);
                if (curVal > 1) {
                    primaryTimer.textContent = `${curVal - 1} min`;
                } else {
                    primaryTimer.textContent = `2 min`;
                }
            });
        }
    }, 60000);
}

// ─── 9. USER PROFILE ───
function initUserProfile() {
    const card = document.getElementById('digitalTicketCard');
    if (card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -15;
            const rotateY = (x - centerX) / centerX * 15;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    }

    document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const updatedName = document.getElementById('profNameInput').value;
        alert(`✓ Settings Saved: Profile details for ${updatedName} updated successfully.`);
        pushNotification('profile', 'User Profile Saved', `Profile preferences and favorites updated by user.`, '👤');
    });
}

// ─── 10. ENTERPRISE ANALYTICS ───
function initAnalytics() {
    document.getElementById('analyticsExportCSVBtn').addEventListener('click', () => {
        exportTableToCSV('stadium_operations_report.csv');
    });

    document.getElementById('analyticsExportPDFBtn').addEventListener('click', () => {
        triggerPDFReportPrint();
    });
}

function exportTableToCSV(filename) {
    const csvRows = [];
    const table = document.getElementById('analyticsDataTableElement');
    const rows = table.querySelectorAll('tr');

    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        const rowData = [];
        cols.forEach(col => {
            rowData.push(`"${col.textContent.trim().replace(/"/g, '""')}"`);
        });
        csvRows.push(rowData.join(','));
    });

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    pushNotification('profile', 'CSV Export Success', `Operations Log downloaded as CSV file.`, '📊');
}

function triggerPDFReportPrint() {
    const printFrame = document.getElementById('printReportFrame');
    const tableHtml = document.getElementById('analyticsDataTableElement').outerHTML;
    
    printFrame.innerHTML = `
        <div style="padding:40px; font-family:'Poppins', sans-serif;">
            <div style="display:flex; justify-content:space-between; border-bottom:3px solid #1A3C8F; padding-bottom:10px; margin-bottom:30px;">
                <h2>StadiumOS Operations Report</h2>
                <span>FIFA World Cup 2026</span>
            </div>
            <p><b>Lusail Stadium Management Console Live Logs</b></p>
            <p>Report Date: July 15, 2026 | Active Spectators: 88,412</p>
            <div style="margin-top:20px;">
                ${tableHtml}
            </div>
            <div style="margin-top:50px; font-size:11px; color:#888; text-align:center;">
                © 2026 StadiumOS Platform. Renders verified.
            </div>
        </div>
    `;

    window.print();
    pushNotification('profile', 'PDF Export Printed', `Operations Log sent to browser print preview.`, '📊');
}
