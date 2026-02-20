/**
 * Outreach – Add to Calendar (.ics) and Sync/Subscribe link
 */
(function () {
  'use strict';

  // Replace with your public Google Calendar subscribe URL (ical format)
  var CALENDAR_SUBSCRIBE_URL = 'https://calendar.google.com/calendar/ical/YOUR_CALENDAR_ID/public/basic.ics';

  var syncLink = document.getElementById('sync-calendar-link');
  if (syncLink) {
    syncLink.href = CALENDAR_SUBSCRIBE_URL;
    syncLink.target = '_blank';
    syncLink.rel = 'noopener';
  }

  function toICSDate(d) {
    return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }

  document.querySelectorAll('.btn-add-calendar').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var title = btn.getAttribute('data-title') || 'FTC 27406 Outreach';
      var dt = btn.getAttribute('data-dt') || '';
      var desc = btn.getAttribute('data-desc') || '';
      var loc = btn.getAttribute('data-loc') || '';
      var start = dt ? new Date(dt) : new Date();
      var end = new Date(start.getTime() + 2 * 60 * 60 * 1000);

      var ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//FTC 27406//Outreach//EN',
        'BEGIN:VEVENT',
        'DTSTART:' + toICSDate(start),
        'DTEND:' + toICSDate(end),
        'SUMMARY:' + (title || '').replace(/\n/g, ' '),
        'DESCRIPTION:' + (desc || '').replace(/\n/g, ' '),
        'LOCATION:' + (loc || '').replace(/\n/g, ' '),
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');

      var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'ftc27406-event.ics';
      a.click();
      URL.revokeObjectURL(url);
    });
  });

  var loadMore = document.getElementById('load-more-outreach');
  if (loadMore) {
    loadMore.addEventListener('click', function () {
      // Optional: append more events from Google Calendar API
      loadMore.textContent = 'No more events';
      loadMore.disabled = true;
    });
  }
})();
