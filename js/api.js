/**
 * FTC Team 27406 – API integration
 * FIRST API / FTCScout and Google Calendar placeholder wiring.
 * Replace with your API keys and endpoints.
 */

(function () {
  'use strict';

  var FIRST_API_BASE = 'https://ftc-api.firstinspires.org/v2.0';
  var FIRST_API_KEY = ''; // Set in env or config
  var FTC_SCOUT_OR_TBA = ''; // Optional: The Blue Alliance or FTCScout endpoint
  var GOOGLE_CALENDAR_ID = ''; // e.g. xxx@group.calendar.google.com
  var GOOGLE_CALENDAR_API_KEY = '';

  // ----- Upcoming competitions (FIRST API) -----
  function loadUpcomingCompetitions() {
    var container = document.getElementById('upcoming-competitions');
    var loading = document.getElementById('competitions-loading');
    var errorEl = document.getElementById('competitions-error');
    if (!container) return;

    if (loading) loading.style.display = 'block';
    if (errorEl) errorEl.style.display = 'none';

    // FIRST API: GET /{season}/events – requires API key
    var season = new Date().getFullYear();
    var url = FIRST_API_BASE + '/' + season + '/events';
    var opts = { headers: {} };
    if (FIRST_API_KEY) opts.headers['Authorization'] = 'Basic ' + btoa(FIRST_API_KEY + ':');

    fetch(url, opts)
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (data) {
        if (loading) loading.style.display = 'none';
        var events = (data.events || []).slice(0, 6);
        if (events.length === 0) return;
        container.innerHTML = events.map(function (ev) {
          var start = ev.dateStart || ev.startDate || '';
          var end = ev.dateEnd || ev.endDate || '';
          var name = ev.name || 'Event';
          var loc = [ev.venue, ev.city, ev.stateProv].filter(Boolean).join(', ');
          var level = (ev.type || ev.eventType || 'Event') + '';
          return '<div class="competition-card">' +
            '<h3>' + escapeHtml(name) + '</h3>' +
            '<p class="competition-meta">' + escapeHtml(start + (end ? ' – ' + end : '')) + (loc ? ' · ' + escapeHtml(loc) : '') + '</p>' +
            '<p class="countdown" data-countdown="' + escapeHtml(start) + '">—</p>' +
            '<p class="competition-meta">Event level: ' + escapeHtml(level) + '</p>' +
            '</div>';
        }).join('');
        document.querySelectorAll('[data-countdown]').forEach(function (el) {
          var end = new Date(el.getAttribute('data-countdown')).getTime();
          function up() {
            var now = Date.now();
            if (now >= end) { el.textContent = 'Event started'; return; }
            var d = Math.floor((end - now) / 86400000);
            var h = Math.floor(((end - now) % 86400000) / 3600000);
            el.textContent = d + 'd ' + h + 'h';
          }
          up();
          setInterval(up, 60000);
        });
      })
      .catch(function () {
        if (loading) loading.style.display = 'none';
        if (errorEl) errorEl.style.display = 'block';
      });
  }

  function escapeHtml(s) {
    if (!s) return '';
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  if (document.getElementById('upcoming-competitions')) {
    if (FIRST_API_KEY) {
      document.addEventListener('DOMContentLoaded', loadUpcomingCompetitions);
    }
  }

  // ----- Live page: livestream URL -----
  var LIVESTREAM_URL = ''; // e.g. https://www.youtube.com/embed/xxxx
  (function () {
    var wrap = document.getElementById('livestream-wrap');
    var iframe = document.getElementById('livestream-iframe');
    var placeholder = document.getElementById('livestream-placeholder');
    if (LIVESTREAM_URL && wrap && iframe) {
      iframe.src = LIVESTREAM_URL;
      wrap.style.display = 'block';
      if (placeholder) placeholder.style.display = 'none';
    }
  })();

  // Export for live stats (set by your backend or TBA/FTCScout)
  window.ftc27406LiveRank = window.ftc27406LiveRank || 3;
  window.ftc27406LiveOPR = window.ftc27406LiveOPR || 127;
  window.ftc27406LiveWL = window.ftc27406LiveWL || '5–2';
  window.ftc27406LiveAlliance = window.ftc27406LiveAlliance || 'TBD';
})();
