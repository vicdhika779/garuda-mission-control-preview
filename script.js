/**
 * Garuda Mission Control — Dashboard Scripts
 * Live clock, sidebar toggle, activity feed
 */

(function () {
  'use strict';

  // ============================================
  // Sidebar Drawer (mobile)
  // ============================================
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const toggleBtn = document.getElementById('sidebarToggle');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  // Close sidebar on nav link click (mobile)
  document.querySelectorAll('.nav-item').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 768) {
        closeSidebar();
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });

  // ============================================
  // Live Clock
  // ============================================
  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const clock = document.getElementById('clock');
    if (clock) clock.textContent = h + ':' + m + ':' + s;
  }

  updateClock();
  setInterval(updateClock, 1000);

  // ============================================
  // Activity Timeline
  // ============================================
  const agents = [
    { agent: 'Hermes Core',   states: ['RUN', 'IDLE', 'RUN', 'PASS', 'RUN', 'WARN', 'RUN', 'IDLE'] },
    { agent: 'Web Scraper',   states: ['IDLE', 'RUN', 'PASS', 'IDLE', 'RUN', 'RUN', 'PASS', 'IDLE'] },
    { agent: 'Report Gen',    states: ['WARN', 'IDLE', 'RUN', 'RUN', 'PASS', 'IDLE', 'IDLE', 'WARN'] },
    { agent: 'Gateway Proxy', states: ['RUN', 'RUN', 'PASS', 'IDLE', 'RUN', 'RUN', 'PASS', 'RUN'] },
    { agent: 'Memory Worker', states: ['IDLE', 'PASS', 'IDLE', 'WARN', 'IDLE', 'PASS', 'RUN', 'IDLE'] },
    { agent: 'Cron Dispatch', states: ['PASS', 'IDLE', 'RUN', 'PASS', 'IDLE', 'RUN', 'PASS', 'IDLE'] },
  ];

  const descriptions = {
    'Hermes Core':   ['Model query routed', 'Session idle', 'Tool call: search_files', 'Pipeline validated', 'Agent spawned', 'Rate limit hit', 'Response compiled', 'Awaiting input'],
    'Web Scraper':   ['Cooldown period', 'Fetching garudalogistik.com', 'Page parsed OK', 'Standing by', 'Extracting content', 'DOM traversal', 'Links validated', 'Pool idle'],
    'Report Gen':    ['Queue full — backing off', 'Waiting', 'Generating daily summary', 'Formatting Markdown', 'PDF rendered', 'Sleep cycle', 'Standby', 'Memory pressure high'],
    'Gateway Proxy': ['Streaming response', 'Tunneling request', 'Connection OK', 'Keepalive', 'Batch processing', 'Tokenizing output', 'ACK received', 'Forwarding active'],
    'Memory Worker': ['No-op cycle', 'Vector store sync OK', 'GC pause', 'Node cache stale', 'Eviction pass', 'Index rebuild OK', 'Query embedding', 'Pool drained'],
    'Cron Dispatch': ['Scheduled: heartbeat', 'Waiting window', 'Dispatch report_cron', 'Cron chain validated', 'Standby', 'Trigger: agent_health', 'All clear', 'Waiting for next window'],
  };

  const timeline = document.getElementById('activityTimeline');

  // Generate 12 timeline entries cycling through agents
  function generateActivity() {
    if (!timeline) return;
    timeline.innerHTML = '';

    const baseTime = new Date();
    baseTime.setSeconds(0, 0);

    for (let i = 0; i < 12; i++) {
      const agentIdx = i % agents.length;
      const agentObj = agents[agentIdx];
      const stateIdx = (Math.floor(i / agents.length) + i) % agentObj.states.length;
      const state = agentObj.states[stateIdx];
      const agentName = agentObj.agent;
      const descs = descriptions[agentName] || ['Processing'];
      const desc = descs[i % descs.length];

      // Timestamp going backwards from now
      const t = new Date(baseTime.getTime() - (11 - i) * 34000);
      const hh = String(t.getHours()).padStart(2, '0');
      const mm = String(t.getMinutes()).padStart(2, '0');
      const ss = String(t.getSeconds()).padStart(2, '0');
      const timeStr = hh + ':' + mm + ':' + ss;

      const row = document.createElement('div');
      row.className = 'activity-row';
      row.innerHTML =
        '<span class="activity-time">' + timeStr + '</span>' +
        '<span class="activity-state ' + state.toLowerCase() + '">' + state + '</span>' +
        '<span class="activity-agent">' + agentName + '</span>' +
        '<span class="activity-desc">' + desc + '</span>';
      timeline.appendChild(row);
    }
  }

  generateActivity();

  // Refresh activity every 30s to simulate live feel
  setInterval(generateActivity, 30000);

  // ============================================
  // Memory graph randomize (subtle animation)
  // ============================================
  function animateMemoryGraph() {
    const bars = document.querySelectorAll('.graph-bar');
    if (!bars.length) return;
    bars.forEach(function (bar, index) {
      const base = parseInt(bar.style.height);
      const drift = Math.round((Math.random() - 0.5) * 8);
      let newH = Math.min(90, Math.max(10, base + drift));
      if (index === bars.length - 1) newH = Math.min(90, Math.max(10, newH + 3));
      bar.style.height = newH + '%';
    });
  }

  setInterval(animateMemoryGraph, 4000);

})();