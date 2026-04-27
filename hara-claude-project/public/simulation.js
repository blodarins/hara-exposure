initThemeToggle();

const canvas = document.getElementById('simCanvas');
const ctx = canvas.getContext('2d');
const scenarioSelect = document.getElementById('scenarioSelect');
const playBtn = document.getElementById('playBtn');
const resetBtn = document.getElementById('resetBtn');
const eventBanner = document.getElementById('eventBanner');

const detailRoad = document.getElementById('detailRoad');
const detailSurface = document.getElementById('detailSurface');
const detailVisibility = document.getElementById('detailVisibility');
const detailTraffic = document.getElementById('detailTraffic');
const detailSpeed = document.getElementById('detailSpeed');
const detailE = document.getElementById('detailE');

let payload = { scenarios: [], rows: [] };
let simulation = null;
let particles = [];
let fogDensity = 0;

function getMergedScenarios() {
  const rowsById = new Map((payload.rows || []).map(r => [r.id, r]));
  return (payload.scenarios || []).map((scenario, index) => {
    const id = scenario.id || scenario.scenario_id || `SC-${String(index + 1).padStart(3, '0')}`;
    return { ...scenario, row: rowsById.get(id), id };
  });
}

function roadKind(s) {
  const raw = String(s.scenario_kind_road || s.roadType || '').toLowerCase();
  if (raw.includes('intersection') || raw.includes('перекр')) return 'intersection';
  return 'straight';
}

function visibilityMode(s) {
  const raw = String(s.visibility || '').toLowerCase();
  if (raw.includes('туман')) return 'fog';
  if (raw.includes('ноч') || raw.includes('неосвещ')) return 'night';
  return 'day';
}

function weatherMode(s) {
  const raw = `${s.surface || ''} ${s.visibility || ''}`.toLowerCase();
  if (raw.includes('снег')) return 'snow';
  if (raw.includes('мокр') || raw.includes('дожд')) return 'rain';
  return 'clear';
}

function densityCount(s) {
  const raw = String(s.trafficDensity || '').toLowerCase();
  if (raw.includes('пробк')) return 6;
  if (raw.includes('высок')) return 5;
  if (raw.includes('умерен')) return 3;
  return 1;
}

function baseSpeed(s) {
  const speed = Number(s.speed || 30);
  return Math.max(1.2, Math.min(speed / 35, 4.2));
}

function createSimulation(scenario) {
  particles = [];
  fogDensity = 0;
  const road = roadKind(scenario);
  const weather = weatherMode(scenario);
  const visibility = visibilityMode(scenario);
  const trafficCount = densityCount(scenario);
  const egoSpeed = baseSpeed(scenario);

  const sim = {
    scenario,
    road,
    weather,
    visibility,
    trafficCount,
    ego: { x: road === 'intersection' ? 220 : 120, y: 470, w: 72, h: 34, speed: egoSpeed, vx: egoSpeed, vy: 0, stopped: false },
    actors: [],
    elapsed: 0,
    running: false,
    conflict: false,
    collision: false,
    message: 'Сцена готова',
    warningZone: road === 'intersection' ? { x: 510, y: 250, w: 120, h: 120 } : { x: 540, y: 410, w: 160, h: 70 },
    isNight: visibility === 'night',
    isFog: visibility === 'fog'
  };

  if (road === 'intersection') {
    sim.actors.push({ kind: 'cross', x: 560, y: 100, w: 34, h: 70, vx: 0, vy: 2.3 + trafficCount * 0.1, stopped: false, color: '#ef5d6a' });
  } else {
    sim.actors.push({ kind: 'lead', x: 520, y: 470, w: 72, h: 34, vx: 1.2, vy: 0, stopped: false, color: '#ef5d6a' });
  }

  for (let i = 0; i < trafficCount - 1; i++) {
    sim.actors.push({ kind: 'ambient', x: 140 + i * 150, y: road === 'intersection' ? 390 : 530, w: 62, h: 28, vx: 1 + Math.random() * 1.4, vy: 0, stopped: false, color: '#8b5cf6' });
  }

  if (weather === 'rain' || weather === 'snow') {
    for (let i = 0; i < 220; i++) {
      particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, speed: 2 + Math.random() * 4, drift: Math.random() * 0.8, size: weather === 'snow' ? 2 + Math.random() * 2 : 1 });
    }
  }

  if (sim.isFog) fogDensity = 0.35;
  if (sim.isNight) fogDensity = Math.max(fogDensity, 0.18);
  return sim;
}

function loadPayload() {
  try {
    const stored = localStorage.getItem('haraLatestPayload');
    if (stored) payload = JSON.parse(stored);
  } catch (_) {}

  const scenarios = getMergedScenarios();
  if (!scenarios.length) {
    scenarioSelect.innerHTML = '<option>Нет данных</option>';
    eventBanner.textContent = 'Сначала выполни расчёт сценариев на главной странице.';
    return;
  }

  scenarioSelect.innerHTML = scenarios.map((s, i) => `<option value="${i}">${s.id} · ${s.roadType || s.scenario_kind_road || 'Сценарий'} · ${s.row?.E || '—'}</option>`).join('');
  applyScenario(0);
}

function applyScenario(index) {
  const scenarios = getMergedScenarios();
  const scenario = scenarios[index];
  if (!scenario) return;

  simulation = createSimulation(scenario);
  detailRoad.textContent = scenario.roadType || scenario.scenario_kind_road || '—';
  detailSurface.textContent = scenario.surface || '—';
  detailVisibility.textContent = scenario.visibility || '—';
  detailTraffic.textContent = scenario.trafficDensity || '—';
  detailSpeed.textContent = `${scenario.speed ?? '—'} / ${scenario.speedLimit ?? '—'} км/ч`;
  detailE.innerHTML = scenario.row?.E ? `<span class="e-pill e-${scenario.row.E}">${scenario.row.E}</span>` : '—';
  eventBanner.className = 'event-banner';
  eventBanner.textContent = 'Сцена загружена. Нажми «Старт», чтобы запустить симуляцию.';
  drawScene();
}

function roundedRect(x, y, w, h, r = 10) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawRoad(sim) {
  ctx.fillStyle = sim.visibility === 'day' ? '#173157' : '#0b1732';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (sim.road === 'intersection') {
    ctx.fillStyle = '#232b3f';
    ctx.fillRect(0, 380, canvas.width, 140);
    ctx.fillRect(480, 0, 180, canvas.height);

    ctx.strokeStyle = '#d8dde8';
    ctx.lineWidth = 4;
    ctx.setLineDash([24, 24]);
    ctx.beginPath();
    ctx.moveTo(0, 450);
    ctx.lineTo(canvas.width, 450);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(570, 0);
    ctx.lineTo(570, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#f7f29e';
    ctx.lineWidth = 2;
    ctx.strokeRect(sim.warningZone.x, sim.warningZone.y, sim.warningZone.w, sim.warningZone.h);

    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      ctx.moveTo(420 + i * 10, 390);
      ctx.lineTo(420 + i * 10, 430);
    }
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      ctx.moveTo(500, 210 + i * 10);
      ctx.lineTo(540, 210 + i * 10);
    }
    ctx.stroke();
  } else {
    ctx.fillStyle = '#232b3f';
    ctx.fillRect(0, 360, canvas.width, 180);
    ctx.strokeStyle = '#d8dde8';
    ctx.lineWidth = 4;
    ctx.setLineDash([26, 24]);
    ctx.beginPath();
    ctx.moveTo(0, 450);
    ctx.lineTo(canvas.width, 450);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 520);
    ctx.lineTo(canvas.width, 520);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#f7f29e';
    ctx.lineWidth = 2;
    ctx.strokeRect(sim.warningZone.x, sim.warningZone.y, sim.warningZone.w, sim.warningZone.h);
  }

  if (String(sim.scenario.surface || '').toLowerCase().includes('мокр')) {
    ctx.fillStyle = 'rgba(110,160,255,0.09)';
    ctx.fillRect(0, 360, canvas.width, 180);
  }
}

function drawVehicle(v, isEgo = false, isNight = false) {
  ctx.save();
  ctx.fillStyle = isEgo ? '#4f8cff' : (v.color || '#ef5d6a');
  roundedRect(v.x, v.y, v.w, v.h, 10);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  roundedRect(v.x + 10, v.y + 6, v.w - 24, v.h - 12, 8);
  ctx.fill();

  ctx.fillStyle = '#09111f';
  ctx.beginPath();
  ctx.arc(v.x + 16, v.y + v.h, 7, 0, Math.PI * 2);
  ctx.arc(v.x + v.w - 16, v.y + v.h, 7, 0, Math.PI * 2);
  ctx.fill();

  if (isEgo && isNight) {
    ctx.fillStyle = 'rgba(255,245,180,0.13)';
    ctx.beginPath();
    ctx.moveTo(v.x + v.w, v.y + 6);
    ctx.lineTo(v.x + v.w + 110, v.y - 18);
    ctx.lineTo(v.x + v.w + 110, v.y + v.h + 18);
    ctx.lineTo(v.x + v.w, v.y + v.h - 6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawParticles(sim) {
  if (sim.weather !== 'rain' && sim.weather !== 'snow') return;
  ctx.save();
  ctx.strokeStyle = sim.weather === 'snow' ? 'rgba(255,255,255,0.9)' : 'rgba(194,220,255,0.65)';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (const p of particles) {
    if (sim.weather === 'rain') {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + p.drift, p.y + p.speed * 2.2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawFog() {
  if (!fogDensity) return;
  ctx.save();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = `rgba(210,220,235,${fogDensity * 0.22})`;
    ctx.beginPath();
    ctx.ellipse(220 + i * 220, 220 + (i % 2) * 80, 220, 110, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function intersects(a, b) {
  return !(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y);
}

function nearConflict(a, b, threshold = 24) {
  const ax = a.x + a.w / 2;
  const ay = a.y + a.h / 2;
  const bx = b.x + b.w / 2;
  const by = b.y + b.h / 2;
  return Math.hypot(ax - bx, ay - by) < threshold + Math.max(a.w, b.w) * 0.35;
}

function updateParticles(sim) {
  for (const p of particles) {
    p.y += sim.weather === 'snow' ? p.speed * 0.6 : p.speed;
    p.x += p.drift;
    if (p.y > canvas.height) {
      p.y = -10;
      p.x = Math.random() * canvas.width;
    }
    if (p.x > canvas.width) p.x = 0;
  }
}

function updateSimulation(dt) {
  if (!simulation || !simulation.running) return;
  const sim = simulation;
  sim.elapsed += dt;

  if (!sim.ego.stopped) sim.ego.x += sim.ego.vx * dt * 60;

  for (const actor of sim.actors) {
    if (!actor.stopped) {
      actor.x += actor.vx * dt * 60;
      actor.y += actor.vy * dt * 60;
    }
  }

  if (sim.road === 'intersection') {
    const cross = sim.actors[0];
    if (cross && cross.y > 250 && cross.y < 390 && sim.ego.x > 360) {
      sim.conflict = true;
      if (nearConflict(sim.ego, cross, 50)) {
        sim.ego.stopped = true;
        cross.stopped = true;
        sim.collision = intersects(sim.ego, cross);
        sim.message = sim.collision ? 'Зафиксировано столкновение в конфликтной зоне.' : 'Опасное сближение: участники остановлены в конфликтной зоне.';
      }
    }
  } else {
    const lead = sim.actors[0];
    if (lead && sim.ego.x + sim.ego.w + 28 > lead.x) {
      sim.conflict = true;
      lead.stopped = true;
      sim.ego.stopped = true;
      sim.collision = intersects(sim.ego, lead);
      sim.message = sim.collision ? 'Зафиксировано попутное столкновение.' : 'Риск наезда: машины остановлены до пересечения.';
    }
  }

  if (sim.ego.x > canvas.width - 120 && !sim.conflict) {
    sim.running = false;
    sim.message = 'Сценарий завершён без конфликта.';
  }

  updateParticles(sim);
}

function drawScene() {
  if (!simulation) return;
  const sim = simulation;
  drawRoad(sim);

  ctx.save();
  ctx.fillStyle = 'rgba(244,163,64,0.10)';
  ctx.fillRect(sim.warningZone.x, sim.warningZone.y, sim.warningZone.w, sim.warningZone.h);
  ctx.restore();

  for (const actor of sim.actors) drawVehicle(actor, false, false);
  drawVehicle(sim.ego, true, sim.isNight);
  drawParticles(sim);
  drawFog();

  ctx.fillStyle = '#edf2ff';
  ctx.font = '600 14px Inter, sans-serif';
  ctx.fillText(`Сценарий: ${sim.scenario.id || ''}`, 18, 28);
  ctx.fillStyle = '#8e9bb8';
  ctx.font = '13px Inter, sans-serif';
  ctx.fillText(sim.message, 18, 50);

  eventBanner.className = 'event-banner';
  if (sim.collision) eventBanner.classList.add('alert');
  else if (sim.conflict) eventBanner.classList.add('warn');
  eventBanner.textContent = sim.message;
}

let lastTime = 0;
function loop(timestamp) {
  if (!lastTime) lastTime = timestamp;
  const dt = Math.min(0.033, (timestamp - lastTime) / 1000);
  lastTime = timestamp;
  updateSimulation(dt);
  drawScene();
  requestAnimationFrame(loop);
}

scenarioSelect.addEventListener('change', () => applyScenario(Number(scenarioSelect.value || 0)));
playBtn.addEventListener('click', () => {
  if (!simulation) return;
  simulation.running = true;
  simulation.message = 'Симуляция запущена.';
  drawScene();
});
resetBtn.addEventListener('click', () => applyScenario(Number(scenarioSelect.value || 0)));

loadPayload();
loop(0);
