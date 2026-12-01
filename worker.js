const gameHTML = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
	<meta http-equiv="Content-Security-Policy" content="default-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.gstatic.com https://aripars.com;">
	<title>Neon Drive: Infinite Edge</title>
	<style>
		@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
		:root {
			--bg-color: #050510;
			--neon-blue: #00f3ff;
			--neon-pink: #ff00ea;
			--neon-green: #00ff66;
			--neon-red: #ff3333;
			--text-main: #ffffff;
			--panel-bg: rgba(10, 10, 30, 0.88);
		}
		*, *::before, *::after {
			margin: 0;
			padding: 0;
			box-sizing: border-box;
			font-family: 'Orbitron', sans-serif;
			-webkit-tap-highlight-color: transparent;
		}
		html, body {
			width: 100%;
			height: 100vh;
			height: 100dvh;
			overflow: hidden;
			background-color: var(--bg-color);
			color: var(--text-main);
			user-select: none;
			-webkit-user-select: none;
		}
		body {
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: radial-gradient(circle at center, #111122 0%, #000000 100%);
			touch-action: none;
		}
		#gameCanvas {
			display: none;
			position: fixed;
			inset: 0;
			width: 100%;
			height: 100%;
			background: linear-gradient(to bottom, #020205, #0a0a2a);
			touch-action: none;
		}
		.panel {
			position: fixed;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%) scale(0.95);
			background: var(--panel-bg);
			border: 2px solid var(--neon-blue);
			box-shadow: 0 0 30px rgba(0, 243, 255, 0.3), inset 0 0 20px rgba(0, 243, 255, 0.1);
			border-radius: 20px;
			padding: clamp(20px, 5vw, 36px) clamp(16px, 4.5vw, 30px);
			text-align: center;
			width: min(92vw, 440px);
			max-height: 90vh;
			max-height: 90dvh;
			overflow-y: auto;
			overflow-x: hidden;
			touch-action: pan-y;
			overscroll-behavior: contain;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: thin;
			scrollbar-color: var(--neon-blue) transparent;
			z-index: 10;
			backdrop-filter: blur(12px);
			-webkit-backdrop-filter: blur(12px);
			opacity: 0;
			visibility: hidden;
			transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.3s;
			pointer-events: none;
		}
		.panel::-webkit-scrollbar {
			width: 5px;
		}
		.panel::-webkit-scrollbar-track {
			background: transparent;
		}
		.panel::-webkit-scrollbar-thumb {
			background: var(--neon-blue);
			border-radius: 5px;
		}
		.panel.active {
			transform: translate(-50%, -50%) scale(1);
			opacity: 1;
			visibility: visible;
			pointer-events: auto;
		}
		#leaderboardPanel {
			width: min(92vw, 480px);
			display: flex;
			flex-direction: column;
			overflow: hidden;
		}
		h1 {
			font-size: clamp(1.7rem, 6vw, 2.5rem);
			margin-bottom: 6px;
			text-shadow: 0 0 15px var(--neon-blue), 0 0 30px var(--neon-blue);
			color: #fff;
			letter-spacing: 2px;
			line-height: 1.2;
		}
		.subtitle {
			color: var(--neon-blue);
			font-size: clamp(0.72rem, 2.8vw, 0.9rem);
			margin-bottom: clamp(18px, 4vw, 25px);
			letter-spacing: 1px;
		}
		h2 {
			font-size: clamp(1.2rem, 4.5vw, 1.75rem);
			margin-bottom: clamp(14px, 3.5vw, 22px);
			color: var(--neon-pink);
			text-shadow: 0 0 10px var(--neon-pink);
			line-height: 1.3;
			flex-shrink: 0;
		}
		.leaderboard-title {
			color: var(--neon-green);
			text-shadow: 0 0 10px var(--neon-green);
		}
		.input-group {
			position: relative;
			margin-bottom: 14px;
		}

		input {
			width: 100%;
			padding: clamp(11px, 3vw, 14px) 14px;
			background: rgba(0, 0, 0, 0.6);
			border: 1px solid var(--neon-blue);
			color: #fff;
			border-radius: 10px;
			text-align: center;
			font-size: 1rem;
			outline: none;
			transition: box-shadow 0.3s, background-color 0.3s;
			user-select: text;
			-webkit-user-select: text;
		}

		input::placeholder {
			color: rgba(255, 255, 255, 0.45);
			font-size: clamp(0.72rem, 2.8vw, 0.88rem);
		}

		input:focus {
			box-shadow: 0 0 15px var(--neon-blue);
			background: rgba(0, 243, 255, 0.15);
		}

		.form-hint {
			font-size: clamp(0.68rem, 2.4vw, 0.76rem);
			color: #99a;
			text-align: left;
			margin-top: -6px;
			line-height: 1.5;
		}

		.welcome-msg {
			margin-bottom: 20px;
			color: #fff;
			font-size: clamp(0.95rem, 3.5vw, 1.1rem);
			line-height: 1.5;
			overflow-wrap: anywhere;
			word-break: break-word;
		}

		.welcome-msg span {
			color: var(--neon-blue);
			font-weight: bold;
		}

		.btn-group {
			display: flex;
			flex-direction: column;
			gap: 12px;
			margin-top: clamp(16px, 4vw, 24px);
		}

		.btn-row {
			display: flex;
			flex-direction: column;
			gap: 12px;
		}

		button {
			background: transparent;
			color: var(--neon-blue);
			border: 2px solid var(--neon-blue);
			padding: clamp(11px, 3vw, 14px) 12px;
			font-size: clamp(0.85rem, 3vw, 0.98rem);
			font-weight: bold;
			border-radius: 10px;
			cursor: pointer;
			transition: all 0.25s ease;
			width: 100%;
			position: relative;
			overflow: hidden;
			letter-spacing: 1px;
			z-index: 1;
			flex-shrink: 0;
		}

		button::before {
			content: '';
			position: absolute;
			top: 0;
			left: -100%;
			width: 100%;
			height: 100%;
			background: linear-gradient(90deg, transparent, rgba(0, 243, 255, 0.4), transparent);
			transition: left 0.5s;
			z-index: -1;
			pointer-events: none;
		}

		button:focus-visible {
			outline: 2px solid #fff;
			outline-offset: 2px;
		}

		@media (hover: hover) and (pointer: fine) {
			button:hover:not(:disabled)::before { left: 100%; }
			button:hover:not(:disabled) {
				background: var(--neon-blue);
				color: #000;
				box-shadow: 0 0 20px var(--neon-blue);
				transform: translateY(-2px);
			}
			button.pink-btn:hover:not(:disabled) {
				background: var(--neon-pink);
				color: #fff;
				box-shadow: 0 0 20px var(--neon-pink);
			}
			button.green-btn:hover:not(:disabled) {
				background: var(--neon-green);
				color: #000;
				box-shadow: 0 0 20px var(--neon-green);
			}
			button.red-btn:hover:not(:disabled) {
				background: var(--neon-red);
				color: #fff;
				box-shadow: 0 0 20px var(--neon-red);
			}
		}

		button:active:not(:disabled) {
			transform: scale(0.98);
			background: rgba(0, 243, 255, 0.2);
		}

		button:disabled {
			opacity: 0.5;
			cursor: not-allowed;
			border-style: dashed;
		}

		button.pink-btn { color: var(--neon-pink); border-color: var(--neon-pink); }
		button.pink-btn:active:not(:disabled) { background: rgba(255, 0, 234, 0.2); }
		button.green-btn { color: var(--neon-green); border-color: var(--neon-green); }
		button.green-btn:active:not(:disabled) { background: rgba(0, 255, 102, 0.2); }
		button.red-btn { color: var(--neon-red); border-color: var(--neon-red); }
		button.red-btn:active:not(:disabled) { background: rgba(255, 51, 51, 0.2); }

		/* Leaderboard */
		.leaderboard-list {
			display: flex;
			flex-direction: column;
			gap: 6px;
			width: 100%;
			flex: 1 1 auto;
			min-height: 110px;
			max-height: min(52dvh, 340px);
			margin: 4px 0 18px;
			padding: clamp(8px, 2.5vw, 12px);
			text-align: left;
			background: rgba(0, 0, 0, 0.6);
			border: 1px solid rgba(0, 243, 255, 0.3);
			border-radius: 12px;
			overflow-y: auto;
			overflow-x: hidden;
			touch-action: pan-y;
			overscroll-behavior: contain;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: thin;
			scrollbar-color: var(--neon-blue) transparent;
		}

		.leaderboard-list::-webkit-scrollbar { width: 5px; }
		.leaderboard-list::-webkit-scrollbar-track { background: transparent; }
		.leaderboard-list::-webkit-scrollbar-thumb { background: var(--neon-blue); border-radius: 5px; }

		.leaderboard-status {
			text-align: center;
			padding: 24px 10px;
			font-size: clamp(0.8rem, 3vw, 0.95rem);
			color: var(--neon-blue);
		}

		.leaderboard-status.error {
			color: var(--neon-pink);
		}

		.leaderboard-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			gap: 10px;
			width: 100%;
			padding: clamp(8px, 2.2vw, 10px) clamp(6px, 2vw, 10px);
			border-bottom: 1px solid rgba(255, 255, 255, 0.08);
			border-radius: 8px;
			font-size: clamp(0.78rem, 2.8vw, 0.95rem);
			flex-shrink: 0;
		}

		.leaderboard-item:last-child {
			border-bottom: none;
		}

		.leaderboard-player {
			display: flex;
			align-items: center;
			gap: 8px;
			min-width: 0;
			flex: 1;
		}

		.leaderboard-name {
			display: block;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		.rank-badge {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			min-width: 28px;
			height: 24px;
			padding: 0 6px;
			background: rgba(255, 255, 255, 0.1);
			border-radius: 6px;
			font-size: clamp(0.72rem, 2.5vw, 0.85rem);
			flex-shrink: 0;
		}

		.leaderboard-score {
			color: var(--neon-blue);
			font-weight: bold;
			font-size: clamp(0.82rem, 3vw, 1rem);
			white-space: nowrap;
			flex-shrink: 0;
			text-align: right;
		}

		.leaderboard-item.rank-1 {
			color: gold;
			font-weight: bold;
			background: rgba(255, 215, 0, 0.08);
			text-shadow: 0 0 8px rgba(255, 215, 0, 0.7);
		}

		.leaderboard-item.rank-1 .rank-badge {
			background: rgba(255, 215, 0, 0.22);
			color: gold;
		}

		.leaderboard-item.rank-1 .leaderboard-score {
			color: gold;
		}

		.leaderboard-item.current-user {
			margin-top: 4px;
			background: rgba(0, 243, 255, 0.14);
			border: 1px solid rgba(0, 243, 255, 0.5);
			border-bottom: 1px solid rgba(0, 243, 255, 0.5);
			color: #fff;
		}

		.leaderboard-item.current-user .rank-badge {
			background: rgba(0, 243, 255, 0.25);
			color: var(--neon-blue);
		}

		/* Profile */
		.profile-stats {
			background: rgba(0, 0, 0, 0.5);
			padding: clamp(14px, 4vw, 20px);
			border-radius: 12px;
			border: 1px solid rgba(255, 0, 234, 0.3);
			margin-bottom: 20px;
			text-align: left;
		}

		.profile-stat-row {
			display: flex;
			justify-content: space-between;
			align-items: center;
			gap: 12px;
			margin-bottom: 14px;
			border-bottom: 1px dashed rgba(255, 255, 255, 0.2);
			padding-bottom: 8px;
			font-size: clamp(0.8rem, 3vw, 0.98rem);
		}

		.profile-stat-row:last-child {
			border-bottom: none;
			margin-bottom: 0;
			padding-bottom: 0;
		}

		.profile-stat-label {
			flex-shrink: 0;
			color: #ccc;
		}

		.stat-value {
			color: var(--neon-blue);
			font-weight: bold;
			font-size: clamp(0.85rem, 3.2vw, 1.05rem);
			min-width: 0;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			text-align: right;
		}

		/* Game Over */
		.final-score-wrap {
			font-size: clamp(0.95rem, 3.5vw, 1.1rem);
			margin-bottom: 10px;
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			align-items: baseline;
			gap: 8px;
		}

		.final-score-num {
			color: var(--neon-blue);
			font-size: clamp(1.5rem, 6vw, 2rem);
			font-weight: bold;
		}

		.new-record-msg {
			color: var(--neon-green);
			font-weight: bold;
			display: none;
			text-shadow: 0 0 6px var(--neon-green);
			margin-bottom: 20px;
			font-size: clamp(0.82rem, 3vw, 0.95rem);
		}

		/* HUD */
		#hud {
			position: fixed;
			top: max(14px, env(safe-area-inset-top));
			left: max(14px, env(safe-area-inset-left));
			right: max(14px, env(safe-area-inset-right));
			display: none;
			justify-content: space-between;
			align-items: flex-start;
			z-index: 5;
			pointer-events: none;
		}

		.hud-panel {
			background: rgba(0, 0, 0, 0.72);
			padding: clamp(8px, 2vw, 12px) clamp(12px, 3.5vw, 20px);
			border-radius: 10px;
			border: 1px solid rgba(0, 243, 255, 0.35);
			backdrop-filter: blur(5px);
			-webkit-backdrop-filter: blur(5px);
			text-align: left;
		}

		.score-display {
			color: #fff;
			font-size: clamp(0.95rem, 3.8vw, 1.3rem);
			font-weight: bold;
		}

		.score-display span {
			color: var(--neon-blue);
			text-shadow: 0 0 10px var(--neon-blue);
		}

		.highscore-display {
			color: #aaa;
			font-size: clamp(0.72rem, 2.5vw, 0.85rem);
			margin-top: 3px;
		}

		.highscore-display span {
			color: var(--neon-green);
		}

		.touch-zones {
			position: fixed;
			inset: 0;
			width: 100%;
			height: 100%;
			display: none;
			flex-direction: row;
			z-index: 4;
			touch-action: none;
		}

		.touch-left, .touch-right {
			width: 50%;
			height: 100%;
			touch-action: none;
		}

		.scanlines {
			position: fixed;
			inset: 0;
			width: 100%;
			height: 100%;
			background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
			background-size: 100% 4px, 3px 100%;
			z-index: 20;
			pointer-events: none;
			opacity: 0.4;
			mix-blend-mode: overlay;
		}

		@media (max-width: 480px) {
			.btn-row {
				gap: 10px;
			}
			.panel {
				width: 94vw;
				border-radius: 16px;
			}
			#leaderboardPanel {
				width: 94vw;
			}
		}

		@media (max-height: 550px) {
			.panel {
				padding: 16px 20px;
				max-height: 94dvh;
			}
			h1 { font-size: 1.5rem; margin-bottom: 2px; }
			.subtitle { margin-bottom: 12px; }
			h2 { font-size: 1.2rem; margin-bottom: 10px; }
			.input-group { margin-bottom: 10px; }
			.btn-group { gap: 8px; margin-top: 12px; }
			button { padding: 10px; }
			.leaderboard-list {
				margin: 4px 0 12px;
				min-height: 80px;
				max-height: 46dvh;
			}
		}
	</style>
</head>
<body>
	<div class="scanlines"></div>

	<div id="startPanel" class="panel active">
		<h1>NEON DRIVE</h1>
		<div class="subtitle">INFINITE EDGE RACER</div>

		<div id="loginForm">
			<div class="input-group">
				<input type="text" id="username" placeholder="Pilot Name (3-28 English chars/nums)" autocomplete="off" maxlength="28">
			</div>
			<div class="input-group">
				<input type="password" id="password" placeholder="Password (min 4 chars)" autocomplete="off">
			</div>
			<div class="form-hint">* If name doesn't exist, a new account will be created. No spaces allowed.</div>

			<div class="btn-group">
				<button id="loginBtn" class="green-btn" onclick="loginUser()">LOGIN / REGISTER</button>
				<button class="pink-btn" onclick="openPanel('leaderboardPanel')">LEADERBOARD</button>
			</div>
		</div>

		<div id="loggedInMenu" style="display: none;">
			<div class="welcome-msg">Welcome, <span id="welcomeName"></span>!</div>
			<div class="btn-group">
				<button id="startBtn" onclick="startGame()">START GAME</button>
				<div class="btn-row">
					<button class="pink-btn" onclick="openPanel('profilePanel')">PROFILE</button>
					<button class="green-btn" onclick="openPanel('leaderboardPanel')">LEADERBOARD</button>
				</div>
			</div>
		</div>
	</div>

	<div id="leaderboardPanel" class="panel">
		<h2 class="leaderboard-title">EDGE LEADERBOARD</h2>
		<div class="leaderboard-list"></div>
		<button onclick="openPanel('startPanel')">BACK</button>
	</div>

	<div id="profilePanel" class="panel">
		<h2>PLAYER PROFILE</h2>
		<div class="profile-stats">
			<div class="profile-stat-row">
				<span class="profile-stat-label">Pilot Name:</span>
				<span id="profName" class="stat-value" style="color: #fff;">---</span>
			</div>
			<div class="profile-stat-row">
				<span class="profile-stat-label">Best Record:</span>
				<span id="profHighScore" class="stat-value" style="color: var(--neon-pink);">Syncing...</span>
			</div>
		</div>
		<div class="btn-group" style="margin-top: 0;">
			<button class="red-btn" onclick="logoutUser()">LOGOUT</button>
			<button onclick="openPanel('startPanel')">BACK</button>
		</div>
	</div>

	<div id="gameOverPanel" class="panel">
		<h2>SYSTEM HALTED!</h2>
		<div class="final-score-wrap">
			<span>FINAL SCORE:</span>
			<span id="finalScoreDisplay" class="final-score-num">0</span>
		</div>
		<p id="newRecordMsg" class="new-record-msg">NEW HIGH SCORE SET!</p>
		<div class="btn-group">
			<button onclick="resetGame()">RESTART (SPACE)</button>
			<button class="pink-btn" onclick="goToMenu()">MAIN MENU</button>
		</div>
	</div>

	<div id="hud">
		<div class="hud-panel stats-left">
			<div class="score-display">SCORE: <span id="score">0</span></div>
			<div class="highscore-display">BEST: <span id="highScoreHUD">0</span></div>
		</div>
	</div>

	<div id="touchZones" class="touch-zones">
		<div class="touch-left" id="touchLeft"></div>
		<div class="touch-right" id="touchRight"></div>
	</div>
	<canvas id="gameCanvas"></canvas>

	<script>
		const DB_URL = 'https://aripars.com/game/arvandb.php';

		let currentUsername = localStorage.getItem('neonDrive_username') || '';
		let currentUserPass = sessionStorage.getItem('neonDrive_pass') || '';
		let userHighScore = 0;

		localStorage.removeItem('neonDrive_highScore');

		const panels = {
			startPanel: document.getElementById('startPanel'),
			leaderboardPanel: document.getElementById('leaderboardPanel'),
			profilePanel: document.getElementById('profilePanel'),
			gameOverPanel: document.getElementById('gameOverPanel')
		};

		const escapeHTML = str => String(str).replace(/[&<>'"]/g, tag => ({
			'&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
		}[tag] || tag));

		function isValidUsername(name) {
			return /^[a-zA-Z0-9]{3,28}$/.test(name);
		}

		async function syncScoreFromDB() {
			if (!currentUsername || !currentUserPass) return;
			try {
				const res = await fetch(DB_URL + '?login_user=' + encodeURIComponent(currentUsername) + '&login_pass=' + encodeURIComponent(currentUserPass));
				const data = await res.json();
				if (res.ok && data.success) {
					userHighScore = data.score;
				}
			} catch (e) {
				console.error("Failed to sync score from DB", e);
			}
		}

		function checkLoginState() {
			if (currentUsername && currentUserPass) {
				document.getElementById('loginForm').style.display = 'none';
				document.getElementById('loggedInMenu').style.display = 'block';
				document.getElementById('welcomeName').innerText = currentUsername;
			} else {
				document.getElementById('loginForm').style.display = 'block';
				document.getElementById('loggedInMenu').style.display = 'none';
				if (currentUsername) document.getElementById('username').value = currentUsername;
			}
		}
		checkLoginState();

		async function loginUser() {
			const user = document.getElementById('username').value.trim();
			const pass = document.getElementById('password').value;
			const btn = document.getElementById('loginBtn');

			if (!isValidUsername(user)) {
				alert("Username must be 3-28 characters long and contain only English letters and numbers (no spaces).");
				return;
			}
			if (!pass || pass.length < 4) {
				alert("Password must be at least 4 characters.");
				return;
			}

			btn.disabled = true;
			btn.innerText = "AUTHENTICATING...";

			try {
				const res = await fetch(DB_URL + '?login_user=' + encodeURIComponent(user) + '&login_pass=' + encodeURIComponent(pass));
				const data = await res.json();

				if (res.ok && data.success) {
					currentUsername = escapeHTML(user);
					currentUserPass = pass;
					userHighScore = data.score;

					localStorage.setItem('neonDrive_username', currentUsername);
					sessionStorage.setItem('neonDrive_pass', currentUserPass);

					document.getElementById('password').value = '';
					checkLoginState();
				} else {
					alert(data.error || "Authentication failed.");
				}
			} catch (e) {
				console.error(e);
				alert("Network error occurred.");
			}

			btn.disabled = false;
			btn.innerText = "LOGIN / REGISTER";
		}

		function logoutUser() {
			currentUsername = '';
			currentUserPass = '';
			userHighScore = 0;
			localStorage.removeItem('neonDrive_username');
			sessionStorage.removeItem('neonDrive_pass');
			openPanel('startPanel');
			checkLoginState();
		}

		async function startGame() {
			if (!currentUsername || !currentUserPass) {
				alert("Please login first.");
				checkLoginState();
				return;
			}

			const btn = document.getElementById('startBtn');
			btn.innerText = "SYNCING DB...";
			btn.disabled = true;

			await syncScoreFromDB();

			btn.innerText = "START GAME";
			btn.disabled = false;

			Object.values(panels).forEach(p => p.classList.remove('active'));
			canvas.style.display = 'block';
			hud.style.display = 'flex';
			touchZones.style.display = 'flex';
			document.getElementById('highScoreHUD').innerText = Math.floor(userHighScore);
			initGame();
		}

		function openPanel(panelId) {
			Object.values(panels).forEach(p => p.classList.remove('active'));

			if (panelId === 'profilePanel') {
				const profNameEl = document.getElementById('profName');
				profNameEl.innerText = currentUsername || '---';
				profNameEl.title = currentUsername || '';
				document.getElementById('profHighScore').innerText = "Syncing...";
				panels[panelId].classList.add('active');

				syncScoreFromDB().then(() => {
					document.getElementById('profHighScore').innerText = Math.floor(userHighScore).toLocaleString();
				});
				return;
			}

			if (panelId === 'leaderboardPanel') {
				const lbContainer = document.querySelector('.leaderboard-list');
				lbContainer.innerHTML = '<div class="leaderboard-status">Loading Data...</div>';
				panels[panelId].classList.add('active');

				fetch(DB_URL)
					.then(response => response.json())
					.then(data => {
						let html = '';
						if (Array.isArray(data) && data.length > 0) {
							data.forEach((player, index) => {
								const rankClass = index === 0 ? ' rank-1' : '';
								const safeName = escapeHTML(player.username || 'Unknown');
								const safeScore = parseInt(player.score, 10) || 0;
								html += '<div class="leaderboard-item' + rankClass + '">' +
									'<div class="leaderboard-player">' +
										'<span class="rank-badge">' + (index + 1) + '</span>' +
										'<span class="leaderboard-name" title="' + safeName + '">' + safeName + '</span>' +
									'</div>' +
									'<span class="leaderboard-score">' + safeScore.toLocaleString() + '</span>' +
								'</div>';
							});
						} else {
							html = '<div class="leaderboard-status">No records yet.</div>';
						}

						if (currentUsername) {
							const safeCurrent = escapeHTML(currentUsername);
							html += '<div class="leaderboard-item current-user">' +
								'<div class="leaderboard-player">' +
									'<span class="rank-badge">★</span>' +
									'<span class="leaderboard-name" title="YOU (' + safeCurrent + ')">YOU (' + safeCurrent + ')</span>' +
								'</div>' +
								'<span class="leaderboard-score">' + Math.floor(userHighScore).toLocaleString() + '</span>' +
							'</div>';
						}

						lbContainer.innerHTML = html;
					})
					.catch(() => {
						lbContainer.innerHTML = '<div class="leaderboard-status error">Connection Error</div>';
					});
				return;
			}

			panels[panelId].classList.add('active');
		}

		const canvas = document.getElementById('gameCanvas');
		const ctx = canvas.getContext('2d');
		const hud = document.getElementById('hud');
		const scoreElement = document.getElementById('score');
		const touchZones = document.getElementById('touchZones');

		let animationId;
		let isGameRunning = false;
		let score = 0;
		let gameSpeed = 5;
		let frames = 0;

		const player = { x: 0, y: 0, width: 30, height: 50, color: '#00f3ff', speed: 8 };
		let obstacles = [];
		let particles = [];

		function getPlayerStartY() {
			const bottomOffset = Math.min(120, Math.max(40, canvas.height * 0.15));
			return canvas.height - player.height - bottomOffset;
		}

		function resizeCanvas() {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
			if (!isGameRunning && player.x === 0) {
				player.x = canvas.width / 2 - player.width / 2;
			} else {
				player.x = Math.min(Math.max(0, player.x), Math.max(0, canvas.width - player.width));
			}
			player.y = getPlayerStartY();
		}
		window.addEventListener('resize', resizeCanvas);
		resizeCanvas();

		let keys = { ArrowLeft: false, ArrowRight: false, a: false, d: false };
		window.addEventListener('keydown', (e) => {
			if (keys.hasOwnProperty(e.key)) keys[e.key] = true;
			if (e.key === ' ' && panels.gameOverPanel.classList.contains('active')) resetGame();
		});
		window.addEventListener('keyup', (e) => {
			if (keys.hasOwnProperty(e.key)) keys[e.key] = false;
		});

		const touchLeft = document.getElementById('touchLeft');
		const touchRight = document.getElementById('touchRight');
		touchLeft.addEventListener('touchstart', (e) => { e.preventDefault(); keys.ArrowLeft = true; }, { passive: false });
		touchLeft.addEventListener('touchend', (e) => { e.preventDefault(); keys.ArrowLeft = false; }, { passive: false });
		touchLeft.addEventListener('touchcancel', (e) => { e.preventDefault(); keys.ArrowLeft = false; }, { passive: false });
		touchRight.addEventListener('touchstart', (e) => { e.preventDefault(); keys.ArrowRight = true; }, { passive: false });
		touchRight.addEventListener('touchend', (e) => { e.preventDefault(); keys.ArrowRight = false; }, { passive: false });
		touchRight.addEventListener('touchcancel', (e) => { e.preventDefault(); keys.ArrowRight = false; }, { passive: false });

		class Particle {
			constructor(x, y, color) {
				this.x = x;
				this.y = y;
				this.size = Math.random() * 5 + 2;
				this.speedX = Math.random() * 6 - 3;
				this.speedY = Math.random() * 6 - 3;
				this.color = color;
				this.life = 1.0;
			}
			update() {
				this.x += this.speedX;
				this.y += this.speedY;
				this.life -= 0.05;
			}
			draw() {
				ctx.fillStyle = this.color;
				ctx.globalAlpha = this.life;
				ctx.beginPath();
				ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
				ctx.fill();
				ctx.globalAlpha = 1.0;
			}
		}

		function createExplosion(x, y, color) {
			for (let i = 0; i < 25; i++) particles.push(new Particle(x, y, color));
		}

		class Obstacle {
			constructor() {
				this.width = Math.min(canvas.width * 0.6, Math.random() * (canvas.width * 0.3) + 50);
				this.height = 20;
				this.x = Math.random() * Math.max(0, canvas.width - this.width);
				this.y = -this.height;
				this.color = '#ff00ea';
				this.passed = false;
			}
			update() { this.y += gameSpeed; }
			draw() {
				ctx.shadowBlur = 15;
				ctx.shadowColor = this.color;
				ctx.fillStyle = this.color;
				ctx.fillRect(this.x, this.y, this.width, this.height);
				ctx.shadowBlur = 0;
			}
		}

		function initGame() {
			player.x = canvas.width / 2 - player.width / 2;
			player.y = getPlayerStartY();
			obstacles = [];
			particles = [];
			score = 0;
			gameSpeed = 6;
			frames = 0;
			isGameRunning = true;
			document.getElementById('newRecordMsg').style.display = 'none';
			animate();
		}

		function resetGame() {
			panels.gameOverPanel.classList.remove('active');
			hud.style.display = 'flex';
			initGame();
		}

		function goToMenu() {
			panels.gameOverPanel.classList.remove('active');
			hud.style.display = 'none';
			canvas.style.display = 'none';
			touchZones.style.display = 'none';
			openPanel('startPanel');
			isGameRunning = false;
		}

		function gameOver() {
			isGameRunning = false;
			cancelAnimationFrame(animationId);
			createExplosion(player.x + player.width / 2, player.y + player.height / 2, player.color);
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			particles.forEach(p => p.draw());

			const finalScore = Math.floor(score);

			if (finalScore > userHighScore) {
				userHighScore = finalScore;
				document.getElementById('newRecordMsg').style.display = 'block';
			}

			fetch(DB_URL, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					username: currentUsername,
					score: finalScore,
					password: currentUserPass
				})
			}).then(async res => {
				if (!res.ok && res.status === 401) {
					alert("Score sync failed. Incorrect password.");
				}
			}).catch(err => console.error('Error submitting score:', err));

			setTimeout(() => {
				hud.style.display = 'none';
				document.getElementById('finalScoreDisplay').innerText = finalScore.toLocaleString();
				panels.gameOverPanel.classList.add('active');
			}, 800);
		}

		function animate() {
			if (!isGameRunning) return;
			animationId = requestAnimationFrame(animate);
			ctx.clearRect(0, 0, canvas.width, canvas.height);

			ctx.strokeStyle = 'rgba(0, 243, 255, 0.15)';
			ctx.lineWidth = 1;
			const bgOffset = (frames * 3) % 60;
			for (let i = 0; i < canvas.height; i += 60) {
				ctx.beginPath();
				ctx.moveTo(0, i + bgOffset);
				ctx.lineTo(canvas.width, i + bgOffset);
				ctx.stroke();
			}
			if ((keys.ArrowLeft || keys.a) && player.x > 0) player.x -= player.speed;
			if ((keys.ArrowRight || keys.d) && player.x < canvas.width - player.width) player.x += player.speed;
			ctx.shadowBlur = 20;
			ctx.shadowColor = player.color;
			ctx.fillStyle = player.color;
			ctx.fillRect(player.x, player.y, player.width, player.height);
			ctx.shadowBlur = 0;
			if (frames % Math.floor(100 / (gameSpeed / 5)) === 0) obstacles.push(new Obstacle());
			for (let i = 0; i < obstacles.length; i++) {
				const obs = obstacles[i];
				obs.update();
				obs.draw();
				if (player.x < obs.x + obs.width && player.x + player.width > obs.x &&
					player.y < obs.y + obs.height && player.y + player.height > obs.y) {
					gameOver();
				}
				if (obs.y > player.y + player.height && !obs.passed) {
					score += 100;
					obs.passed = true;
					if (Math.abs(player.x - (obs.x + obs.width)) < 20 || Math.abs((player.x + player.width) - obs.x) < 20) {
						score += 50;
						createExplosion(player.x + player.width / 2, player.y, '#00ff66');
					}
				}
			}
			obstacles = obstacles.filter(obs => obs.y < canvas.height);
			for (let i = particles.length - 1; i >= 0; i--) {
				particles[i].update();
				particles[i].draw();
				if (particles[i].life <= 0) particles.splice(i, 1);
			}
			score += 0.1;
			scoreElement.innerText = Math.floor(score);
			if (frames % 300 === 0) gameSpeed += 0.5;
			frames++;
		}
	</script>
</body>
</html>`;
addEventListener('fetch', event => {
	event.respondWith(
		new Response(gameHTML, {
			headers: { 'content-type': 'text/html;charset=UTF-8' }
		})
	);
});
