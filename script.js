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

  // Close sidebar on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });

  // ============================================
  // Sidebar Nav: active state + smooth scroll
  // ============================================
  const navItems = document.querySelectorAll('.nav-item');
  const allSections = [];

  // Collect all section elements referenced by nav links
  navItems.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      var target = document.getElementById(href.substring(1));
      if (target) allSections.push({ el: target, link: link, id: href.substring(1) });
    }

    // Update active on click
    link.addEventListener('click', function (e) {
      // Remove active from all nav items
      navItems.forEach(function (item) { item.classList.remove('active'); });
      link.classList.add('active');

      // Close sidebar on mobile
      if (window.innerWidth <= 768) {
        closeSidebar();
      }
    });
  });

  // IntersectionObserver: highlight active nav on scroll
  if (allSections.length > 0 && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      // Find the most visible section
      var best = null;
      var bestRatio = 0;
      entries.forEach(function (entry) {
        if (entry.intersectionRatio > bestRatio) {
          bestRatio = entry.intersectionRatio;
          best = entry.target;
        }
      });
      if (best) {
        var id = best.id;
        navItems.forEach(function (item) {
          var href = item.getAttribute('href');
          if (href === '#' + id) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    }, { threshold: [0, 0.15, 0.3, 0.5, 0.7, 0.9, 1] });

    allSections.forEach(function (s) {
      observer.observe(s.el);
    });
  }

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

    // Add connecting line if not already present
    let svg = document.querySelector('.graph-connector');
    const graphVis = document.querySelector('.graph-visual');
    if (graphVis && !svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'graph-connector');
      svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;';
      graphVis.appendChild(svg);
    }

    bars.forEach(function (bar, index) {
      const base = parseInt(bar.style.height);
      const drift = Math.round((Math.random() - 0.5) * 8);
      let newH = Math.min(90, Math.max(10, base + drift));
      if (index === bars.length - 1) newH = Math.min(90, Math.max(10, newH + 3));
      bar.style.height = newH + '%';
    });

    // Draw connecting lines between bars
    if (svg && graphVis) {
      const rect = graphVis.getBoundingClientRect();
      const barElements = graphVis.querySelectorAll('.graph-bar');
      const svgRect = svg.getBoundingClientRect();
      const offsetLeft = svgRect ? -svgRect.left + rect.left : 0;
      const offsetTop = svgRect ? -svgRect.top + rect.top : 0;

      let pathD = '';
      barElements.forEach(function (b, i) {
        const bRect = b.getBoundingClientRect();
        const x = bRect.left + bRect.width / 2 + offsetLeft;
        const y = bRect.top + offsetTop;
        if (i === 0) pathD += 'M' + x.toFixed(0) + ',' + y.toFixed(0);
        else pathD += ' L' + x.toFixed(0) + ',' + y.toFixed(0);
      });

      svg.innerHTML = '<path d="' + pathD + '" stroke="rgba(212,32,32,0.15)" stroke-width="1.5" fill="none" stroke-linejoin="round"/>';
    }
  }

  setInterval(animateMemoryGraph, 4000);

  // ============================================
  // Radar sweep — periodically pulse the sweep
  // ============================================
  const radarCard = document.querySelector('.card-worker-radar');
  if (radarCard) {
    setInterval(function() {
      radarCard.style.transition = 'box-shadow 0.3s ease';
      radarCard.style.boxShadow = '0 0 10px rgba(212,32,32,0.08)';
      setTimeout(function() {
        radarCard.style.boxShadow = 'none';
      }, 600);
    }, 6000);
  }

  // ============================================
  // Staggered row re-animation on refresh
  // ============================================
  function animateRows() {
    const rows = document.querySelectorAll('.activity-row');
    rows.forEach(function(row, i) {
      row.style.animation = 'none';
      row.offsetHeight; // force reflow
      row.style.animation = '';
      row.style.animationDelay = (i * 0.05) + 's';
    });
  }

  // Re-animate rows when timeline refreshes
  const origGenerate = generateActivity;
  generateActivity = function() {
    origGenerate();
    animateRows();
  };

  // ============================================
  // PC Status — subtle preview animation
  // ============================================
  const pcMetrics = [
    { barId: 'pcCpuBar',    valId: 'pcCpuPct',    basePct: 23, label: function(v) { return v + '%'; } },
    { barId: 'pcMemBar',    valId: 'pcMemVal',    basePct: 44, label: function(v) {
      var used = Math.round(32 * v / 100 * 10) / 10;
      return used + ' / 32 GB';
    }},
    { barId: 'pcGpuBar',    valId: 'pcGpuVal',    basePct: 45, label: function(v) { return 'NVIDIA RTX 4070 \u00b7 ' + v + '%'; } },
    { barId: 'pcTempBar',   valId: 'pcTempVal',   basePct: 41, label: function(v) {
      var temp = Math.round(35 + v * 0.7);
      return temp + '\u00b0C';
    }},
    { barId: 'pcDiskBar',   valId: 'pcDiskVal',   basePct: 50, label: function(v) {
      var used = Math.round(1024 * v / 100);
      return used + ' / 1024 GB';
    }},
    { barId: 'pcNetBar',    valId: 'pcNetVal',    basePct: 35, label: function(v) {
      var down = Math.round(10 + v * 1.2);
      var up   = Math.round(3 + v * 0.3);
      return '\u2193 ' + down + ' Mbps \u2191 ' + up + ' Mbps';
    }},
    { barId: 'pcUptimeBar',  valId: 'pcUptimeVal', basePct: 58, label: function() {
      var t = new Date();
      var days   = 3 + (t.getDate() % 2);
      var hours  = t.getHours();
      var mins   = t.getMinutes();
      return days + 'd ' + String(hours).padStart(2, '0') + 'h ' + String(mins).padStart(2, '0') + 'm';
    }},
    { barId: 'pcThermalBar', valId: 'pcThermalVal', basePct: 25, label: function(v) {
      if (v < 35) return 'Nominal';
      if (v < 65) return 'Elevated';
      return 'Critical';
    }},
  ];

  function animatePcStatus() {
    pcMetrics.forEach(function (m) {
      var bar = document.getElementById(m.barId);
      var val = document.getElementById(m.valId);
      if (!bar || !val) return;
      var drift = Math.round((Math.random() - 0.5) * 10);
      var newPct = Math.min(95, Math.max(5, m.basePct + drift));
      bar.style.width = newPct + '%';
      val.textContent = m.label(newPct);
    });
  }

  setInterval(animatePcStatus, 5000);

})();