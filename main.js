// ============================================================
// EMBERLORN SITE — Particles, Sprite Animations, Scroll FX
// ============================================================

// ── Ember Particles ──
(function() {
    const canvas = document.getElementById('embers');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H;
    const particles = [];
    const COUNT = 40;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = document.documentElement.scrollHeight;
    }
    window.addEventListener('resize', resize);
    resize();
    // Re-measure after images load (page height may change)
    window.addEventListener('load', resize);

    for (let i = 0; i < COUNT; i++) {
        particles.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: 1.5 + Math.random() * 2.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: -(0.3 + Math.random() * 0.6),
            alpha: 0.3 + Math.random() * 0.5,
            flicker: Math.random() * Math.PI * 2,
        });
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.flicker += 0.03;
            const a = p.alpha * (0.6 + 0.4 * Math.sin(p.flicker));

            if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
            if (p.x < -10) p.x = W + 10;
            if (p.x > W + 10) p.x = -10;

            // Glow
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
            grad.addColorStop(0, `rgba(240, 147, 43, ${a})`);
            grad.addColorStop(0.4, `rgba(231, 76, 60, ${a * 0.5})`);
            grad.addColorStop(1, 'rgba(231, 76, 60, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
            ctx.fill();

            // Core
            ctx.fillStyle = `rgba(255, 220, 150, ${a})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }
    draw();
})();

// ── Scroll fade-in ──
(function() {
    const els = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0.15 });
    els.forEach(el => observer.observe(el));
})();

// ── Parallax spell decorations ──
(function() {
    const decors = document.querySelectorAll('.spell-decor');
    if (!decors.length) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            decors.forEach(d => {
                const speed = parseFloat(d.dataset.speed || 0.15);
                const baseTop = parseFloat(d.dataset.baseTop || 0);
                d.style.transform = `translateY(${-scrollY * speed}px) rotate(${scrollY * 0.02}deg)`;
            });
            ticking = false;
        });
    });
})();

// ── Animated character sprites (CSS background-position stepping) ──
(function() {
    const COLS = 6, ROWS = 6, TOTAL = 36;
    const FPS = 10;

    document.querySelectorAll('.char-sprite').forEach(el => {
        const src = el.dataset.sheet;
        if (!src) return;

        const spriteEl = el.querySelector('.char-anim');
        if (!spriteEl) return;

        spriteEl.style.backgroundImage = `url(${src})`;
        spriteEl.style.backgroundSize = `${COLS * 100}% ${ROWS * 100}%`;

        let frame = 0;
        setInterval(() => {
            const col = frame % COLS;
            const row = Math.floor(frame / COLS);
            spriteEl.style.backgroundPosition = `${col * (100 / (COLS - 1))}% ${row * (100 / (ROWS - 1))}%`;
            frame = (frame + 1) % TOTAL;
        }, 1000 / FPS);
    });
})();

// ── Language switcher ──
(function() {
    const T = {
        pt: {
            tagline: 'Defenda o vilarejo. Abata monstros antes que o tempo acabe. Roguelite de ação em fantasia sombria, em desenvolvimento ativo.',
            steam: 'Disponível na Steam',
            itch: 'Jogar demo grátis',
            champion: 'Escolha seu herói',
            f1t: 'Sobreviver não basta', f1d: 'Cada onda tem tempo e meta de abates. Se os monstros não caírem, o vilarejo cai.',
            f2t: 'Cada herói luta do seu jeito', f2d: 'Habilidade, atributos e passiva próprios. Domine um herói para despertar a passiva.',
            f3t: 'Reforje em vez de jogar fora', f3d: 'O Ferreiro muda como seu equipamento causa dano: perto ou longe, em área ou em um alvo só.',
            f4t: 'Algo fica para a próxima', f4d: 'As cinzas de cada partida liberam melhorias permanentes no Altar.',
            ss: 'Capturas de tela',
            cta: 'O vilarejo ainda está de pé. Por enquanto.',
            foot: '&copy; 2026 Hudson Borges. Todos os direitos reservados.',
        },
        en: {
            tagline: 'Defend the village. Cut down monsters before time runs out. A dark fantasy action roguelite in active development.',
            steam: 'Get it on Steam',
            itch: 'Play the free demo',
            champion: 'Choose your hero',
            f1t: 'Surviving is not enough', f1d: "Every wave has a timer and a kill goal. If the monsters don't fall, the village does.",
            f2t: 'Every hero fights their own way', f2d: 'Their own skill, stats and passive. Master a hero to awaken it.',
            f3t: "Reforge, don't throw away", f3d: 'The Blacksmith changes how your gear deals damage: melee or ranged, area or single target.',
            f4t: 'Something carries over', f4d: 'Ashes from every run unlock permanent upgrades at the Altar.',
            ss: 'Screenshots',
            cta: 'The village still stands. For now.',
            foot: '&copy; 2026 Hudson Borges. All rights reserved.',
        },
        es: {
            tagline: 'Defiende la aldea. Abate monstruos antes de que se acabe el tiempo. Un roguelite de acción de fantasía oscura en desarrollo activo.',
            steam: 'Disponible en Steam',
            itch: 'Jugar la demo gratis',
            champion: 'Elige a tu héroe',
            f1t: 'Sobrevivir no basta', f1d: 'Cada oleada tiene un tiempo límite y un objetivo de bajas. Si los monstruos no caen, cae la aldea.',
            f2t: 'Cada héroe lucha a su manera', f2d: 'Habilidad, atributos y pasiva propios. Domina a un héroe para despertar su pasiva.',
            f3t: 'Reforja en vez de tirar', f3d: 'El Herrero cambia cómo hace daño tu equipo: cuerpo a cuerpo o a distancia, en área o a un solo objetivo.',
            f4t: 'Algo se queda para la siguiente', f4d: 'Las cenizas de cada partida desbloquean mejoras permanentes en el Altar.',
            ss: 'Capturas de pantalla',
            cta: 'La aldea sigue en pie. Por ahora.',
            foot: '&copy; 2026 Hudson Borges. Todos los derechos reservados.',
        },
        de: {
            tagline: 'Verteidige das Dorf. Erschlage Monster, bevor die Zeit abläuft. Ein Dark-Fantasy-Action-Roguelite in aktiver Entwicklung.',
            steam: 'Auf Steam erhältlich',
            itch: 'Kostenlose Demo spielen',
            champion: 'Wähle deinen Helden',
            f1t: 'Überleben reicht nicht', f1d: 'Jede Welle hat ein Zeitlimit und ein Kill-Ziel. Fallen die Monster nicht, fällt das Dorf.',
            f2t: 'Jeder Held kämpft auf seine Weise', f2d: 'Eigene Fähigkeit, eigene Werte, eigene Passive. Meistere einen Helden, um sie zu erwecken.',
            f3t: 'Umschmieden statt wegwerfen', f3d: 'Der Schmied ändert, wie deine Ausrüstung Schaden verursacht: Nah- oder Fernkampf, Fläche oder Einzelziel.',
            f4t: 'Etwas bleibt', f4d: 'Die Asche jedes Runs schaltet dauerhafte Verbesserungen am Altar frei.',
            ss: 'Screenshots',
            cta: 'Das Dorf steht noch. Vorerst.',
            foot: '&copy; 2026 Hudson Borges. Alle Rechte vorbehalten.',
        },
        ru: {
            tagline: 'Защити деревню. Убивай монстров, пока не вышло время. Экшен-рогалайт в жанре тёмного фэнтези, в активной разработке.',
            steam: 'Доступно в Steam',
            itch: 'Играть в бесплатную демо',
            champion: 'Выбери героя',
            f1t: 'Выжить мало', f1d: 'У каждой волны есть таймер и цель по убийствам. Если монстры не падут, падёт деревня.',
            f2t: 'Каждый герой сражается по-своему', f2d: 'Своё умение, характеристики и пассивная способность. Овладей героем, чтобы пробудить её.',
            f3t: 'Перековать, а не выбросить', f3d: 'Кузнец меняет то, как снаряжение наносит урон: ближний или дальний бой, по области или по одной цели.',
            f4t: 'Кое-что остаётся', f4d: 'Пепел из каждого забега открывает постоянные улучшения на Алтаре.',
            ss: 'Скриншоты',
            cta: 'Деревня ещё стоит. Пока что.',
            foot: '&copy; 2026 Hudson Borges. Все права защищены.',
        },
        ja: {
            tagline: '村を守れ。制限時間内に魔物を倒せ。開発継続中のダークファンタジー・アクションローグライト。',
            steam: 'Steamで配信中',
            itch: '無料デモをプレイ',
            champion: '英雄を選べ',
            f1t: '生き残るだけでは足りない', f1d: '各ウェーブには制限時間と討伐目標がある。魔物が倒れなければ、村が倒れる。',
            f2t: '英雄ごとに異なる戦い方', f2d: '固有のスキル、ステータス、パッシブ。英雄をマスターしてパッシブを目覚めさせよう。',
            f3t: '捨てずに鍛え直す', f3d: '鍛冶屋が装備のダメージの与え方を変える。近接か遠距離か、範囲か単体か。',
            f4t: '次へ受け継がれるもの', f4d: 'ランで集めた灰は、祭壇で永続的な強化を解放する。',
            ss: 'スクリーンショット',
            cta: '村はまだ立っている。今のところは。',
            foot: '&copy; 2026 Hudson Borges. All rights reserved.',
        },
        zh: {
            tagline: '守护村庄。在时间耗尽前击杀怪物。一款仍在积极开发中的黑暗奇幻动作肉鸽游戏。',
            steam: 'Steam 现已推出',
            itch: '免费试玩',
            champion: '选择你的英雄',
            f1t: '活下来还不够', f1d: '每一波都有时间限制和击杀目标。怪物不倒下，村庄就会沦陷。',
            f2t: '每位英雄都有自己的战斗方式', f2d: '专属的技能、属性和被动。精通一位英雄来唤醒他的被动。',
            f3t: '重铸，而不是丢弃', f3d: '铁匠可以改变装备造成伤害的方式：近战或远程，范围或单体。',
            f4t: '有些东西会留下来', f4d: '每局收集的灰烬可以在祭坛解锁永久强化。',
            ss: '游戏截图',
            cta: '村庄还屹立着。暂时。',
            foot: '&copy; 2026 Hudson Borges. 保留所有权利。',
        },
        ko: {
            tagline: '마을을 지켜라. 시간이 다 되기 전에 몬스터를 처치하라. 활발히 개발 중인 다크 판타지 액션 로그라이트.',
            steam: 'Steam에서 구매 가능',
            itch: '무료 데모 플레이',
            champion: '영웅을 선택하라',
            f1t: '살아남는 것만으로는 부족하다', f1d: '모든 웨이브에는 제한 시간과 처치 목표가 있다. 몬스터가 쓰러지지 않으면 마을이 무너진다.',
            f2t: '영웅마다 다른 전투 방식', f2d: '고유한 스킬, 능력치, 패시브. 영웅을 숙련해 패시브를 깨워라.',
            f3t: '버리지 말고 다시 벼려라', f3d: '대장장이는 장비가 피해를 주는 방식을 바꾼다. 근접 또는 원거리, 범위 또는 단일 대상.',
            f4t: '다음 런으로 이어지는 것', f4d: '런마다 모은 재는 제단에서 영구 강화를 해제한다.',
            ss: '스크린샷',
            cta: '마을은 아직 서 있다. 아직은.',
            foot: '&copy; 2026 Hudson Borges. All rights reserved.',
        },
    };

    function apply(t) {
        // All elements with data-i18n get their text from the translation object
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (t[key] != null) el.textContent = t[key];
        });
        // Buttons (appear twice — hero + bottom)
        document.querySelectorAll('.btn-steam-text').forEach(el => el.textContent = t.steam);
        document.querySelectorAll('.btn-itch-text').forEach(el => el.textContent = t.itch);
        // Footer (uses innerHTML for &copy;)
        const ft = document.querySelector('footer p');
        if (ft) ft.innerHTML = t.foot;
    }

    window.setLang = function(lang) {
        const t = T[lang];
        if (!t) return;
        apply(t);
        document.querySelectorAll('.lang-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.lang === lang);
        });
        localStorage.setItem('emberlorn-lang', lang);
    };

    // Auto-detect on load
    const saved = localStorage.getItem('emberlorn-lang');
    if (saved && T[saved]) { setLang(saved); return; }
    const bl = (navigator.language || '').toLowerCase();
    if (bl.startsWith('pt')) setLang('pt');
    else if (bl.startsWith('es')) setLang('es');
    else if (bl.startsWith('de')) setLang('de');
    else if (bl.startsWith('ru')) setLang('ru');
    else if (bl.startsWith('ja')) setLang('ja');
    else if (bl.startsWith('zh')) setLang('zh');
    else if (bl.startsWith('ko')) setLang('ko');
    else setLang('en');
})();

// ── Trailer oficial (stream HLS da Steam) ──
(function() {
    const v = document.getElementById('trailer-video');
    if (!v) return;
    const src = v.dataset.hls;
    if (v.canPlayType('application/vnd.apple.mpegurl')) { v.src = src; return; }
    if (window.Hls && Hls.isSupported()) {
        let hls = null;
        v.addEventListener('play', function once() {
            if (hls) return;
            hls = new Hls(); hls.loadSource(src); hls.attachMedia(v);
            hls.on(Hls.Events.MANIFEST_PARSED, () => v.play().catch(() => {}));
        });
    }
})();
