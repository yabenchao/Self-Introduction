document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('pong-canvas');
    const startButton = document.getElementById('pong-start');
    const pauseButton = document.getElementById('pong-pause');
    const muteButton = document.getElementById('pong-mute');
    const fullscreenButton = document.getElementById('pong-fullscreen');
    const gameElement = document.getElementById('pong-game');
    const status = document.getElementById('pong-status');
    const leftJoystick = document.getElementById('pong-left-joystick');
    const rightJoystick = document.getElementById('pong-right-joystick');
    const leftTypeSelect = document.getElementById('pong-left-type');
    const rightTypeSelect = document.getElementById('pong-right-type');
    const ballSpeedSelect = document.getElementById('pong-ball-speed');
    const winningScoreSelect = document.getElementById('pong-winning-score');
    const leftDescription = document.getElementById('pong-left-description');
    const rightDescription = document.getElementById('pong-right-description');

    if (!(canvas instanceof HTMLCanvasElement) || !startButton || !pauseButton || !muteButton ||
        !fullscreenButton || !gameElement || !status || !leftJoystick || !rightJoystick ||
        !leftTypeSelect || !rightTypeSelect || !ballSpeedSelect ||
        !winningScoreSelect || !leftDescription || !rightDescription) return;

    const context = canvas.getContext('2d');
    if (!context) {
        console.error('Unable to initialize Pong canvas context.');
        return;
    }

    const width = canvas.width;
    const height = canvas.height;
    const paddleWidth = 10;
    const ballSize = 12;
    const maxBallSpeedX = 15;
    const maxBallSpeedY = 9;
    const paddleTypes = [
        { name: { zh: '標準型', en: 'Standard' }, desc: { zh: '大小、速度和力道平均', en: 'Balanced size, speed, and power' }, color: '#ffffff', height: 80, maxSpeed: 6, accel: 0.9, friction: 0.20, power: 1.05 },
        { name: { zh: '輕巧型', en: 'Agile' }, desc: { zh: '又小又快，但擊球較柔', en: 'Small and fast, with softer hits' }, color: '#7fd1ff', height: 60, maxSpeed: 8.5, accel: 1.4, friction: 0.25, power: 1.00 },
        { name: { zh: '重型', en: 'Heavy' }, desc: { zh: '球拍較大，但移動較慢', en: 'Large paddle, slower movement' }, color: '#ffb347', height: 110, maxSpeed: 4.5, accel: 0.5, friction: 0.12, power: 1.12 },
        { name: { zh: '力量型', en: 'Power' }, desc: { zh: '擊球力道強，球速容易變快', en: 'Powerful hits make the ball faster' }, color: '#ff6b6b', height: 85, maxSpeed: 5, accel: 0.7, friction: 0.15, power: 1.25 },
        { name: { zh: '削球型', en: 'Spin' }, desc: { zh: '移動中擊球，軌跡變化較大', en: 'Moving hits add more spin' }, color: '#c792ea', height: 75, maxSpeed: 6, accel: 1, friction: 0.30, power: 1.03 },
        { name: { zh: '冰上型', en: 'Ice' }, desc: { zh: '低摩擦，放開後還會滑動', en: 'Low friction lets the paddle slide' }, color: '#9ef0f0', height: 80, maxSpeed: 7, accel: 0.4, friction: 0.04, power: 1.10 }
    ];
    const ballSpeeds = [
        { name: { zh: '慢', en: 'Slow' }, value: 3.5 },
        { name: { zh: '中', en: 'Medium' }, value: 4.5 },
        { name: { zh: '快', en: 'Fast' }, value: 6 }
    ];
    const winningScores = [5, 7, 11];
    const paddles = {
        left: { x: 20, y: 0, velocity: 0 },
        right: { x: width - 20 - paddleWidth, y: 0, velocity: 0 }
    };
    const ball = { x: 0, y: 0, velocityX: 0, velocityY: 0 };
    const scores = { left: 0, right: 0 };
    const keys = new Set();
    const joystickDragging = { left: false, right: false };
    const selectedTypes = { left: 0, right: 0 };
    let ballSpeedIndex = 1;
    let winningScoreIndex = 0;
    let muted = false;
    let audioContext = null;
    let gameState = 'ready';
    let animationFrame = 0;
    let lastFrameTime = 0;
    let accumulatedTime = 0;
    let serveTicks = 0;
    let active = false;

    const gameText = {
        zh: {
            title: '雙人 Pong',
            start: '按下「開始」開打',
            controls: '左方 W / S　　右方 ↑ / ↓',
            ready: () => `按下開始，先得到 ${winningScores[winningScoreIndex]} 分就獲勝！`,
            scores: () => `先得 ${winningScores[winningScoreIndex]} 分獲勝`,
            paused: '暫停中',
            resume: '按「繼續」回到比賽',
            resumeButton: '繼續',
            pause: '暫停',
            fullscreen: '全螢幕',
            exitFullscreen: '退出全螢幕',
            fullscreenError: '無法切換全螢幕，請確認瀏覽器支援此功能。',
            winner: (player) => `${player}獲勝！`,
            restart: '按「重新開始」再玩一局'
        },
        en: {
            title: 'Two-player Pong',
            start: 'Press Start to play',
            controls: 'Left: W / S　　Right: ↑ / ↓',
            ready: () => `Press Start. First to ${winningScores[winningScoreIndex]} points wins!`,
            scores: () => `First to ${winningScores[winningScoreIndex]} points wins`,
            paused: 'PAUSED',
            resume: 'Press Resume to continue',
            resumeButton: 'Resume',
            pause: 'Pause',
            fullscreen: 'Fullscreen',
            exitFullscreen: 'Exit fullscreen',
            fullscreenError: 'Unable to switch fullscreen mode. Check browser support and try again.',
            winner: (player) => `${player} wins!`,
            restart: 'Press Restart to play again'
        }
    };

    function language() {
        return document.documentElement.lang === 'en' ? 'en' : 'zh';
    }

    function pageText(key, player) {
        const text = gameText[language()][key];
        return typeof text === 'function' ? text(player) : text;
    }

    function getPaddleType(side) {
        return paddleTypes[selectedTypes[side]];
    }

    function updateStatus(text) {
        status.textContent = text;
    }

    function syncPauseButton() {
        const isPaused = gameState === 'paused';
        const label = pageText(isPaused ? 'resumeButton' : 'pause');
        const icon = pauseButton.querySelector('i');
        const text = pauseButton.querySelector('span');

        if (text) text.textContent = label;
        if (icon) icon.className = `fa-solid fa-${isPaused ? 'play' : 'pause'}`;
    }

    function syncFullscreenButton() {
        const isFullscreen = document.fullscreenElement === gameElement;
        const label = pageText(isFullscreen ? 'exitFullscreen' : 'fullscreen');
        const icon = fullscreenButton.querySelector('i');
        const text = fullscreenButton.querySelector('span');

        if (text) text.textContent = label;
        if (icon) icon.className = `fa-solid fa-${isFullscreen ? 'compress' : 'expand'}`;
        fullscreenButton.setAttribute('aria-label', label);
        fullscreenButton.setAttribute('aria-pressed', String(isFullscreen));
    }

    async function toggleFullscreen() {
        try {
            if (document.fullscreenElement === gameElement) {
                await document.exitFullscreen();
            } else if (typeof gameElement.requestFullscreen === 'function') {
                await gameElement.requestFullscreen();
            } else {
                throw new Error('Fullscreen API is not supported.');
            }
        } catch (error) {
            console.error('Unable to toggle Pong fullscreen mode:', error);
            updateStatus(pageText('fullscreenError'));
        }
    }

    function saveSettings() {
        try {
            localStorage.setItem('pongSettings', JSON.stringify({
                leftType: selectedTypes.left,
                rightType: selectedTypes.right,
                ballSpeedIdx: ballSpeedIndex,
                winIdx: winningScoreIndex,
                muted
            }));
        } catch (error) {
            console.error('Unable to save Pong settings:', error);
        }
    }

    function loadSettings() {
        try {
            const settings = JSON.parse(localStorage.getItem('pongSettings'));
            if (!settings || typeof settings !== 'object') return;

            if (Number.isInteger(settings.leftType) && settings.leftType >= 0 && settings.leftType < paddleTypes.length) {
                selectedTypes.left = settings.leftType;
            }
            if (Number.isInteger(settings.rightType) && settings.rightType >= 0 && settings.rightType < paddleTypes.length) {
                selectedTypes.right = settings.rightType;
            }
            if (Number.isInteger(settings.ballSpeedIndex) && settings.ballSpeedIndex >= 0 && settings.ballSpeedIndex < ballSpeeds.length) {
                ballSpeedIndex = settings.ballSpeedIndex;
            } else if (Number.isInteger(settings.ballSpeedIdx) && settings.ballSpeedIdx >= 0 && settings.ballSpeedIdx < ballSpeeds.length) {
                ballSpeedIndex = settings.ballSpeedIdx;
            }
            if (Number.isInteger(settings.winningScoreIndex) && settings.winningScoreIndex >= 0 && settings.winningScoreIndex < winningScores.length) {
                winningScoreIndex = settings.winningScoreIndex;
            } else if (Number.isInteger(settings.winIdx) && settings.winIdx >= 0 && settings.winIdx < winningScores.length) {
                winningScoreIndex = settings.winIdx;
            }
            muted = settings.muted === true;
        } catch (error) {
            console.error('Unable to load Pong settings:', error);
        }
    }

    function populateSelect(select, options, selectedIndex) {
        select.replaceChildren();
        options.forEach((option, index) => {
            const element = document.createElement('option');
            element.value = String(index);
            element.textContent = option.name[language()];
            select.appendChild(element);
        });
        select.value = String(selectedIndex);
    }

    function updateSettingsUI() {
        populateSelect(leftTypeSelect, paddleTypes, selectedTypes.left);
        populateSelect(rightTypeSelect, paddleTypes, selectedTypes.right);
        populateSelect(ballSpeedSelect, ballSpeeds, ballSpeedIndex);
        populateSelect(winningScoreSelect, winningScores.map((score) => ({ name: { zh: `${score} 分`, en: `${score} points` } })), winningScoreIndex);
        leftDescription.textContent = getPaddleType('left').desc[language()];
        rightDescription.textContent = getPaddleType('right').desc[language()];

        const muteLabel = muteButton.querySelector('span');
        const muteIcon = muteButton.querySelector('i');
        if (muteLabel) muteLabel.textContent = language() === 'zh'
            ? muted ? '音效：關' : '音效：開'
            : muted ? 'Sound: Off' : 'Sound: On';
        if (muteIcon) muteIcon.className = `fa-solid fa-volume-${muted ? 'xmark' : 'high'}`;
        muteButton.setAttribute('aria-pressed', String(muted));
    }

    function playBeep(frequency, duration) {
        if (muted) return;
        try {
            const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextConstructor) return;
            if (!audioContext) audioContext = new AudioContextConstructor();
            if (audioContext.state === 'suspended') audioContext.resume();

            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            oscillator.type = 'square';
            oscillator.frequency.value = frequency;
            gain.gain.setValueAtTime(0.06, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + duration);
        } catch (error) {
            console.error('Unable to play Pong sound:', error);
        }
    }

    function setJoystickValue(side, value) {
        const joystick = side === 'left' ? leftJoystick : rightJoystick;
        const clampedValue = Math.max(0, Math.min(1000, Math.round(value)));
        const knob = joystick.querySelector('.pong-joystick-knob');

        joystick.setAttribute('aria-valuenow', String(clampedValue));
        if (knob) knob.style.setProperty('--joystick-offset', `${(clampedValue / 1000 - 0.5) * 76}px`);
    }

    function joystickValue(side) {
        const joystick = side === 'left' ? leftJoystick : rightJoystick;
        return Number(joystick.getAttribute('aria-valuenow'));
    }

    function setJoystickFromPointer(side, event) {
        const joystick = side === 'left' ? leftJoystick : rightJoystick;
        const rect = joystick.getBoundingClientRect();
        const value = ((event.clientY - rect.top) / rect.height) * 1000;
        setJoystickValue(side, value);
    }

    function syncJoystick(side) {
        if (!joystickDragging[side]) setJoystickValue(side, 500);
    }

    function serve(direction) {
        const baseSpeed = ballSpeeds[ballSpeedIndex].value;
        ball.x = (width - ballSize) / 2;
        ball.y = (height - ballSize) / 2;
        ball.velocityX = baseSpeed * direction;
        ball.velocityY = (Math.random() < 0.5 ? -1 : 1) * baseSpeed * 0.6;
        serveTicks = 60;
    }

    function startGame() {
        scores.left = 0;
        scores.right = 0;
        paddles.left.y = (height - getPaddleType('left').height) / 2;
        paddles.right.y = (height - getPaddleType('right').height) / 2;
        paddles.left.velocity = 0;
        paddles.right.velocity = 0;
        syncJoystick('left');
        syncJoystick('right');
        serve(Math.random() < 0.5 ? -1 : 1);
        gameState = 'playing';
        updateStatus(pageText('scores'));
        syncPauseButton();
        playBeep(660, 0.15);
        render();
    }

    function movePaddle(side, upKey, downKey) {
        const paddle = paddles[side];
        const type = getPaddleType(side);
        const maxY = height - type.height;

        if (joystickDragging[side]) {
            const direction = (joystickValue(side) - 500) / 500;
            if (Math.abs(direction) > 0.12) paddle.velocity += direction * type.accel;
            else paddle.velocity *= 1 - type.friction;
        } else if (keys.has(upKey)) paddle.velocity -= type.accel;
        else if (keys.has(downKey)) paddle.velocity += type.accel;
        else {
            paddle.velocity *= 1 - type.friction;
            if (Math.abs(paddle.velocity) < 0.1) paddle.velocity = 0;
        }

        paddle.velocity = Math.max(-type.maxSpeed, Math.min(type.maxSpeed, paddle.velocity));
        paddle.y = Math.max(0, Math.min(maxY, paddle.y + paddle.velocity));

        syncJoystick(side);
    }

    function hitPaddle(side, direction) {
        const paddle = paddles[side];
        const type = getPaddleType(side);
        const swing = Math.abs(paddle.velocity) / type.maxSpeed;
        const speedX = Math.min(maxBallSpeedX, Math.abs(ball.velocityX) * type.power * (1 + 0.15 * swing));
        ball.velocityX = direction * speedX;

        let hitPosition = ((ball.y + ballSize / 2) - (paddle.y + type.height / 2)) / (type.height / 2);
        hitPosition = Math.max(-1, Math.min(1, hitPosition));
        ball.velocityY += hitPosition * 1.5 + paddle.velocity * type.friction * 2;
        ball.velocityY = Math.max(-maxBallSpeedY, Math.min(maxBallSpeedY, ball.velocityY));
        playBeep(300 + swing * 300, 0.08);
    }

    function scorePoint(side) {
        scores[side]++;
        if (scores[side] >= winningScores[winningScoreIndex]) {
            gameState = 'over';
            const winner = side === 'left'
                ? (language() === 'zh' ? '左方玩家' : 'Left player')
                : (language() === 'zh' ? '右方玩家' : 'Right player');
            updateStatus(pageText('winner', winner));
            syncPauseButton();
            playBeep(880, 0.25);
            render();
            return;
        }

        playBeep(440, 0.1);
        serve(side === 'left' ? 1 : -1);
    }

    function update() {
        movePaddle('left', 'w', 's');
        movePaddle('right', 'arrowup', 'arrowdown');

        if (serveTicks > 0) {
            serveTicks--;
            return;
        }

        ball.x += ball.velocityX;
        ball.y += ball.velocityY;

        if (ball.y <= 0) {
            ball.y = 0;
            ball.velocityY = Math.abs(ball.velocityY);
            playBeep(200, 0.05);
        } else if (ball.y + ballSize >= height) {
            ball.y = height - ballSize;
            ball.velocityY = -Math.abs(ball.velocityY);
            playBeep(200, 0.05);
        }

        const left = paddles.left;
        const right = paddles.right;
        const leftType = getPaddleType('left');
        const rightType = getPaddleType('right');

        if (ball.velocityX < 0 &&
            ball.x <= left.x + paddleWidth &&
            ball.x + ballSize >= left.x &&
            ball.y + ballSize >= left.y &&
            ball.y <= left.y + leftType.height) {
            ball.x = left.x + paddleWidth;
            hitPaddle('left', 1);
        } else if (ball.velocityX > 0 &&
            ball.x + ballSize >= right.x &&
            ball.x <= right.x + paddleWidth &&
            ball.y + ballSize >= right.y &&
            ball.y <= right.y + rightType.height) {
            ball.x = right.x - ballSize;
            hitPaddle('right', -1);
        }

        if (ball.x + ballSize < 0) scorePoint('right');
        else if (ball.x > width) scorePoint('left');
    }

    function drawOverlay(title, subtitle) {
        context.fillStyle = 'rgba(5, 9, 18, 0.84)';
        context.fillRect(0, 0, width, height);
        context.textAlign = 'center';
        context.fillStyle = '#f8fafc';
        context.font = '700 48px sans-serif';
        context.fillText(title, width / 2, height / 2 - 20);
        context.fillStyle = '#a5b4c8';
        context.font = '20px sans-serif';
        context.fillText(subtitle, width / 2, height / 2 + 25);
    }

    function render() {
        context.fillStyle = '#070b14';
        context.fillRect(0, 0, width, height);

        context.setLineDash([12, 12]);
        context.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(width / 2, 0);
        context.lineTo(width / 2, height);
        context.stroke();
        context.setLineDash([]);

        context.fillStyle = getPaddleType('left').color;
        context.fillRect(paddles.left.x, paddles.left.y, paddleWidth, getPaddleType('left').height);
        context.fillStyle = getPaddleType('right').color;
        context.fillRect(paddles.right.x, paddles.right.y, paddleWidth, getPaddleType('right').height);
        context.fillStyle = '#fff';
        context.shadowColor = '#fff';
        context.shadowBlur = 14;
        context.fillRect(ball.x, ball.y, ballSize, ballSize);
        context.shadowBlur = 0;

        context.textAlign = 'center';
        context.font = '700 56px sans-serif';
        context.fillStyle = 'rgba(248, 250, 252, 0.86)';
        context.fillText(scores.left, width / 4, 76);
        context.fillText(scores.right, width * 3 / 4, 76);

        if (gameState === 'ready') {
            drawOverlay(pageText('title'), `${pageText('start')}　·　${pageText('controls')}`);
        } else if (gameState === 'paused') {
            drawOverlay(pageText('paused'), pageText('resume'));
        } else if (gameState === 'over') {
            const winner = scores.left >= winningScores[winningScoreIndex]
                ? (language() === 'zh' ? '左方玩家' : 'Left player')
                : (language() === 'zh' ? '右方玩家' : 'Right player');
            drawOverlay(pageText('winner', winner), `${scores.left} : ${scores.right}　·　${pageText('restart')}`);
        }
    }

    function frame(time) {
        if (!active) return;
        accumulatedTime = Math.min(accumulatedTime + (time - lastFrameTime), 100);
        lastFrameTime = time;
        const step = 1000 / 60;

        while (accumulatedTime >= step) {
            if (gameState === 'playing') update();
            accumulatedTime -= step;
        }

        render();
        animationFrame = window.requestAnimationFrame(frame);
    }

    function openGame() {
        if (active) return;
        active = true;
        lastFrameTime = 0;
        accumulatedTime = 0;
        render();
        animationFrame = window.requestAnimationFrame((time) => {
            lastFrameTime = time;
            animationFrame = window.requestAnimationFrame(frame);
        });
    }

    function closeGame() {
        active = false;
        document.body.classList.remove('pong-active');
        window.cancelAnimationFrame(animationFrame);
        keys.clear();
        joystickDragging.left = false;
        joystickDragging.right = false;
        setJoystickValue('left', 500);
        setJoystickValue('right', 500);
        if (document.fullscreenElement === gameElement) {
            document.exitFullscreen().catch((error) => {
                console.error('Unable to exit Pong fullscreen mode:', error);
            });
        }
        if (gameState === 'playing') {
            gameState = 'paused';
            updateStatus(pageText('paused'));
            syncPauseButton();
        }
    }

    loadSettings();
    updateSettingsUI();
    paddles.left.y = (height - getPaddleType('left').height) / 2;
    paddles.right.y = (height - getPaddleType('right').height) / 2;
    syncJoystick('left');
    syncJoystick('right');
    updateStatus(pageText('ready'));
    syncFullscreenButton();

    leftTypeSelect.addEventListener('change', () => {
        selectedTypes.left = Number(leftTypeSelect.value);
        paddles.left.y = Math.min(paddles.left.y, height - getPaddleType('left').height);
        leftDescription.textContent = getPaddleType('left').desc[language()];
        syncJoystick('left');
        saveSettings();
        render();
    });

    rightTypeSelect.addEventListener('change', () => {
        selectedTypes.right = Number(rightTypeSelect.value);
        paddles.right.y = Math.min(paddles.right.y, height - getPaddleType('right').height);
        rightDescription.textContent = getPaddleType('right').desc[language()];
        syncJoystick('right');
        saveSettings();
        render();
    });

    ballSpeedSelect.addEventListener('change', () => {
        ballSpeedIndex = Number(ballSpeedSelect.value);
        saveSettings();
        if (gameState === 'ready') updateStatus(pageText('ready'));
        render();
    });

    winningScoreSelect.addEventListener('change', () => {
        winningScoreIndex = Number(winningScoreSelect.value);
        saveSettings();
        if (gameState === 'ready' || gameState === 'playing') updateStatus(pageText(gameState === 'ready' ? 'ready' : 'scores'));
        render();
    });

    muteButton.addEventListener('click', () => {
        muted = !muted;
        saveSettings();
        updateSettingsUI();
        playBeep(520, 0.08);
    });

    fullscreenButton.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', syncFullscreenButton);
    document.addEventListener('fullscreenerror', () => {
        updateStatus(pageText('fullscreenError'));
    });

    startButton.addEventListener('click', startGame);
    pauseButton.addEventListener('click', () => {
        if (gameState === 'playing') {
            gameState = 'paused';
            updateStatus(pageText('paused'));
        } else if (gameState === 'paused') {
            gameState = 'playing';
            updateStatus(pageText('scores'));
        }
        syncPauseButton();
        render();
    });

    [[leftJoystick, 'left'], [rightJoystick, 'right']].forEach(([joystick, side]) => {
        joystick.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            joystickDragging[side] = true;
            joystick.setPointerCapture(event.pointerId);
            setJoystickFromPointer(side, event);
        });
        joystick.addEventListener('pointermove', (event) => {
            if (!joystickDragging[side]) return;
            event.preventDefault();
            setJoystickFromPointer(side, event);
        });
        const releaseJoystick = () => {
            joystickDragging[side] = false;
            setJoystickValue(side, 500);
        };
        joystick.addEventListener('pointerup', releaseJoystick);
        joystick.addEventListener('pointercancel', releaseJoystick);
        joystick.addEventListener('lostpointercapture', releaseJoystick);
        joystick.addEventListener('keydown', (event) => {
            const currentValue = joystickValue(side);
            if (event.key === 'Home' || event.key === 'End') {
                event.preventDefault();
                const maxY = height - getPaddleType(side).height;
                paddles[side].y = event.key === 'Home' ? 0 : maxY;
                paddles[side].velocity = 0;
                syncJoystick(side);
                render();
                return;
            }
            if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;

            event.preventDefault();
            setJoystickValue(side, currentValue + (event.key === 'ArrowUp' ? -50 : 50));
            joystickDragging[side] = true;
        });
        joystick.addEventListener('keyup', (event) => {
            if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
            joystickDragging[side] = false;
            setJoystickValue(side, 500);
        });
    });

    window.addEventListener('pong:open', openGame);
    window.addEventListener('pong:close', closeGame);
    window.addEventListener('site:languagechange', () => {
        updateSettingsUI();
        syncFullscreenButton();
        leftDescription.textContent = getPaddleType('left').desc[language()];
        rightDescription.textContent = getPaddleType('right').desc[language()];
        if (gameState === 'ready') updateStatus(pageText('ready'));
        else if (gameState === 'playing') updateStatus(pageText('scores'));
        else if (gameState === 'paused') updateStatus(pageText('paused'));
        else if (gameState === 'over') {
            const winner = scores.left >= winningScores[winningScoreIndex]
                ? (language() === 'zh' ? '左方玩家' : 'Left player')
                : (language() === 'zh' ? '右方玩家' : 'Right player');
            updateStatus(pageText('winner', winner));
        }
        render();
    });

    document.addEventListener('keydown', (event) => {
        if (!active) return;
        const key = event.key.toLowerCase();
        const isJoystickFocused = event.target === leftJoystick || event.target === rightJoystick;
        const isFormControlFocused = event.target instanceof HTMLElement &&
            event.target.closest('button, select, input, textarea');
        if (['arrowup', 'arrowdown'].includes(key) && !isFormControlFocused && !isJoystickFocused) {
            event.preventDefault();
        }
        if (isJoystickFocused && ['arrowup', 'arrowdown', 'home', 'end'].includes(key)) return;
        if (isFormControlFocused) return;
        keys.add(key);

        if (key === 'p' && gameState === 'playing') {
            gameState = 'paused';
            updateStatus(pageText('paused'));
            syncPauseButton();
        } else if (key === 'p' && gameState === 'paused') {
            gameState = 'playing';
            updateStatus(pageText('scores'));
            syncPauseButton();
        } else if (key === 'm') {
            muted = !muted;
            saveSettings();
            updateSettingsUI();
            playBeep(520, 0.08);
        }
    });

    document.addEventListener('keyup', (event) => {
        keys.delete(event.key.toLowerCase());
    });

    window.addEventListener('blur', () => {
        keys.clear();
        joystickDragging.left = false;
        joystickDragging.right = false;
        setJoystickValue('left', 500);
        setJoystickValue('right', 500);
    });
});
