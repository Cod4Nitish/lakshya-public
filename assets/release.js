/* Fills version / size / date / sha256 from release.json. The page already shows fallback values without JS. */
(function () {
  if (!window.fetch) return;
  fetch('release.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d) return;
    var mb = d.size_bytes ? (d.size_bytes / 1000000).toFixed(1).replace(/\.0$/, '') + ' MB' : d.size_label;
    var v = { version: d.version, size: mb, min_android: d.min_android, date: d.date, sha256: d.sha256 };
    Object.keys(v).forEach(function (k) {
      if (!v[k]) return;
      document.querySelectorAll('[data-rel="' + k + '"]').forEach(function (el) { el.textContent = v[k]; });
    });
    if (d.date) document.querySelectorAll('[data-rel="date-wrap"]').forEach(function (el) { el.hidden = false; });
  }).catch(function () {});
})();
