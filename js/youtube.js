/**
 * Latest YouTube video – set YOUR_CHANNEL_ID or VIDEO_ID below.
 * Uses YouTube oEmbed for a single video, or data-api-key for feed (requires API key).
 */
(function () {
  'use strict';

  // Replace with your channel's "Uploads" playlist ID or a specific video ID for latest
  var VIDEO_ID = ''; // e.g. 'dQw4w9WgXcQ' for single latest video
  var CHANNEL_UPLOADS_PLAYLIST_ID = ''; // e.g. 'UUxxxxxxxxxxxxxxxxxx' from channel page

  var placeholder = document.getElementById('latest-youtube-placeholder');
  var iframe = document.getElementById('latest-youtube-iframe');

  if (!placeholder || !iframe) return;

  function embedVideo(id) {
    iframe.src = 'https://www.youtube.com/embed/' + id + '?rel=0';
    iframe.style.display = 'block';
    placeholder.style.display = 'none';
  }

  function showPlaceholder() {
    iframe.style.display = 'none';
    placeholder.style.display = 'flex';
  }

  if (VIDEO_ID) {
    embedVideo(VIDEO_ID);
    return;
  }

  if (!CHANNEL_UPLOADS_PLAYLIST_ID) {
    showPlaceholder();
    return;
  }

  // Optional: fetch latest from playlist (public playlist doesn't need API key)
  var url = 'https://api.youtube.com/playlist_items?part=snippet&maxResults=1&playlistId=' +
    encodeURIComponent(CHANNEL_UPLOADS_PLAYLIST_ID) + '&key=';
  // Add API key if you have one: get from Google Cloud Console, YouTube Data API v3
  // For no API key, leave as is and use VIDEO_ID above for a fixed latest video
  fetch(url)
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var first = data.items && data.items[0];
      var id = first && first.snippet && first.snippet.resourceId && first.snippet.resourceId.videoId;
      if (id) embedVideo(id);
      else showPlaceholder();
    })
    .catch(function () { showPlaceholder(); });
})();
