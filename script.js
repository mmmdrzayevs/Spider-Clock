let select = e => document.querySelector(e);
let selectAll = e => document.querySelectorAll(e);

const face01 = select("#face01").getAttribute("d"),
	face02 = select("#face02").getAttribute("d"),

	handSec01 = select("#handSec01").getAttribute("d"),
	handSec02 = select("#handSec02").getAttribute("d"),
	sec = select("#sec"),

	handMin01 = select("#handMin01").getAttribute("d"),
	handMin02 = select("#handMin02").getAttribute("d"),
	min = select("#min"),

	handHr01 = select("#handHr01").getAttribute("d"),
	handHr02 = select("#handHr02").getAttribute("d"),
	hr = select("#hr");

gsap.set("#face", { attr: { d: face01 } });
gsap.set("#hand-sec", { attr: { d: handSec01 } });
gsap.set("#hand-min", { attr: { d: handMin01 } });
gsap.set("#hand-hr", { attr: { d: handHr01 } });

window.onload = function () {
        startAnimation();
        initThemeToggle();
        initFlipClock();
};

function startAnimation() {

	setTimeSec();
	setTimeMinHr();
	gsap.set([".gsapWrapper", ".vline"], { autoAlpha: 1, });

	gsap.to(".cw.t24", 1, { rotation: "-=15", transformOrigin: "50% 50%", ease: "bounce", onComplete: function () { this.invalidate().delay(1).restart(true); } });
	gsap.to(".cw.t20", 1, { rotation: "-=18", transformOrigin: "50% 50%", ease: "bounce", onComplete: function () { this.invalidate().delay(1).restart(true); } });
	gsap.to(".ccw.t12", 1, { rotation: "+=30", transformOrigin: "50% 50%", ease: "bounce", onComplete: function () { this.invalidate().delay(1).restart(true); } });
	gsap.to(min, 0.5, {
		rotation: getMinRotation, transformOrigin: "50% 50%", ease: "none", onComplete: function () {

			if (gsap.getProperty(min, "rotation") >= 360)
				gsap.set(min, { rotation: 0, transformOrigin: "50% 50%" });
			this.invalidate().delay(5).restart(true);

		}
	});

	gsap.to(hr, 0.5, {
		rotation: getHrRotation, transformOrigin: "50% 50%", ease: "none", onComplete: function () {

			if (gsap.getProperty(hr, "rotation") >= 360)
				gsap.set(hr, { rotation: 0, transformOrigin: "50% 50%" });
			this.invalidate().delay(5).restart(true);

		}
	});

	gsap.to(sec, 0.5, {
		rotation: geSecRotation, transformOrigin: "50% 50%", ease: "bounce", onComplete: function () {

			setTimeSec();
			if (gsap.getProperty(sec, "rotation") >= 360)
				gsap.set(sec, { rotation: 0, transformOrigin: "50% 50%" });
			this.invalidate().delay(0.).restart(true);

		}
	});


	let tg0 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 0.5, ease: "power1.out" } })
		.to("#face", {
			morphSVG: "#face02",
			repeat: 4,
			yoyo: true,
			onComplete() {
				tg0.repeatDelay(gsap.utils.random(4, 8, 0.25));
			}
		});

	let tg1 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 1.5, ease: "bounce" } })
		.delay(1)
		.call(() => {
			let rotation = parseFloat(gsap.getProperty(sec, "rotation").toFixed(1));
			if ((rotation > 30 && rotation < 150) || (rotation > 210 && rotation < 330)) {
				gsap.timeline({ repeat: 0, defaults: { duration: 0.25, ease: "bounce.in" } })
					.to("#hand-sec", { morphSVG: "#handSec02" })
					.to("#hand-sec", { morphSVG: "#handSec01" });
			}
		})
		.set(sec, {
			onComplete() {
				tg1.repeatDelay(gsap.utils.random(6, 10, 0.25));
				tg1.delay(0);
			}
		});


	let tg2 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 1.5, ease: "bounce" } })
		.delay(5)
		.call(() => {
			let rotation = parseFloat(gsap.getProperty(min, "rotation").toFixed(1));
			if ((rotation > 5 && rotation < 175) || (rotation > 185 && rotation < 355)) {
				gsap.timeline({ repeat: 0, defaults: { duration: 0.25, ease: "bounce.in" } })
					.to("#hand-min", { morphSVG: "#handMin02" })
					.to("#hand-min", { morphSVG: "#handMin01" });
			}
		})
		.set(min, {
			onComplete() {
				tg2.repeatDelay(gsap.utils.random(6, 10, 0.25));
				tg2.delay(0);
			}
		});

	let tg3 = gsap.timeline({ repeat: -1, repeatDelay: 5, defaults: { duration: 1.5, ease: "bounce" } })
		.delay(7)
		.call(() => {
			let rotation = parseFloat(gsap.getProperty(hr, "rotation").toFixed(1));
			if ((rotation > 2 && rotation < 178) || (rotation > 182 && rotation < 358)) {
				gsap.timeline({ repeat: 0, defaults: { duration: 0.25, ease: "bounce.in" } })
					.to("#hand-hr", { morphSVG: "#handHr02" })
					.to("#hand-hr", { morphSVG: "#handHr01" });
			}
		})
		.set(hr, {
			onComplete() {
				tg3.repeatDelay(gsap.utils.random(6, 10, 0.25));
				tg3.delay(0);
			}
		});

	function setTimeSec() {

		gsap.set(sec, { rotation: geSecRotation, transformOrigin: "50% 50%" });

	};
	function setTimeMinHr() {

		gsap.set(min, { rotation: getMinRotation, transformOrigin: "50% 50%" });
		gsap.set(hr, { rotation: getHrRotation, transformOrigin: "50% 50%" });

	};

	function geSecRotation() {

		let seconds = new Date().getSeconds();
		let rotation = seconds * 6;
		let scaleXSec = gsap.getProperty(sec, "scaleX");

		let difference = Math.abs(gsap.getProperty(sec, "rotation") - rotation);
		if (difference >= 12)
			gsap.set(sec, { rotation: rotation, transformOrigin: "50% 50%" });

		if ((rotation >= 180 && rotation < 360) && (scaleXSec == 1))
			gsap.to(sec, { scaleX: -1, duration: 0.25 });
		else if ((rotation < 180 || rotation >= 360) && (scaleXSec == -1))
			gsap.to(sec, { scaleX: 1, duration: 0.25 });

		return rotation;

	};
	function getMinRotation() {

		let newDateTime = new Date();
		let rotation = newDateTime.getMinutes() * 6 + newDateTime.getSeconds() * 6 / 59;
		let scaleXMin = gsap.getProperty(min, "scaleX");

		let difference = Math.abs(gsap.getProperty(min, "rotation") - rotation);
		if (difference >= 5)
			gsap.set(min, { rotation: rotation, transformOrigin: "50% 50%" });

		if ((rotation >= 180 && rotation < 360) && (scaleXMin == 1))
			gsap.to(min, { scaleX: -1, duration: 0.25 });
		else if ((rotation < 180 || rotation >= 360) && (scaleXMin == -1))
			gsap.to(min, { scaleX: 1, duration: 0.25 });

		return rotation;

	};

	function getHrRotation() {

		let newDateTime = new Date();
		let rotation = (newDateTime.getHours() % 12) * 30 + newDateTime.getMinutes() * 0.5;
		let scaleHr = gsap.getProperty(hr, "scaleX");

		let difference = Math.abs(gsap.getProperty(hr, "rotation") - rotation);
		if (difference >= 5)
			gsap.set(hr, { rotation: rotation, transformOrigin: "50% 50%" });

		if ((rotation >= 180 && rotation < 360) && (scaleHr == 1))
			gsap.to(hr, { scaleX: -1, duration: 0.25 });
		else if ((rotation < 180 || rotation >= 360) && (scaleHr == -1))
			gsap.to(hr, { scaleX: 1, duration: 0.25 });

		return rotation;

	};

}

// ---------- TEMA DƏYİŞMƏ FUNKSİYASI ----------
function initThemeToggle() {
	const toggleBtn = document.getElementById('theme-toggle');
	if (!toggleBtn) return;

	// Saxlanmış temanı yüklə (localStorage)
	const savedTheme = localStorage.getItem('spider-theme') || 'dark';
	if (savedTheme === 'light') {
		document.body.classList.add('light-theme');
		toggleBtn.textContent = '☀️';
	} else {
		document.body.classList.remove('light-theme');
		toggleBtn.textContent = '🌙';
	}

	// Düyməyə klik hadisəsi
	toggleBtn.addEventListener('click', function() {
		const isLight = document.body.classList.toggle('light-theme');
		localStorage.setItem('spider-theme', isLight ? 'light' : 'dark');
		this.textContent = isLight ? '☀️' : '🌙';
		// Düyməyə kiçik animasiya
		this.style.transform = 'scale(0.8) rotate(180deg)';
		setTimeout(() => {
			this.style.transform = '';
		}, 300);
	});
}

// ---------- ELEKTRON SAAT ----------
function initFlipClock() {
        const hourEl = document.getElementById('flip-hours');
        const minuteEl = document.getElementById('flip-minutes');
        const secondEl = document.getElementById('flip-seconds');
        const dayEl = document.getElementById('flip-day');
        const dateEl = document.getElementById('flip-date');

        if (!hourEl || !minuteEl || !secondEl || !dayEl || !dateEl) return;

        const days = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
        const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
        const pad = (number) => String(number).padStart(2, '0');

        function updateFlipClock() {
                const now = new Date();
                hourEl.textContent = pad(now.getHours());
                minuteEl.textContent = pad(now.getMinutes());
                secondEl.textContent = pad(now.getSeconds());
                dayEl.textContent = days[now.getDay()];
                dateEl.textContent = `${pad(now.getDate())} ${months[now.getMonth()]} ${now.getFullYear()}`;
        }

        updateFlipClock();
        setInterval(updateFlipClock, 1000);
}
