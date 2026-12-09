// Sign-off Roulette: shared logic (picking a line and building the signature HTML).
// No need to edit this file.

var SignoffPicker = (function () {
  function monthDay(text) {
    var parts = String(text).split("/");
    return parseInt(parts[0], 10) * 100 + parseInt(parts[1], 10);
  }

  function inSeason(season, date) {
    var today = (date.getMonth() + 1) * 100 + date.getDate();
    var start = monthDay(season.start);
    var end = monthDay(season.end);
    if (start <= end) return today >= start && today <= end;
    return today >= start || today <= end; // wraps past New Year's Eve
  }

  function activeSeason(config, date) {
    var seasons = config.seasons || [];
    for (var i = 0; i < seasons.length; i++) {
      if (inSeason(seasons[i], date)) return seasons[i];
    }
    return null;
  }

  function fillTokens(text, date) {
    var newYear = date.getMonth() === 11 ? date.getFullYear() + 1 : date.getFullYear();
    return String(text).replace(/\{newYear\}/g, String(newYear));
  }

  function poolFor(config, date, rand) {
    var season = activeSeason(config, date);
    if (!season) return config.everyday || [];
    var classic = season.classic || [];
    var whimsical = season.whimsical || [];
    var chance = typeof config.whimsyChance === "number" ? config.whimsyChance : 0.4;
    var pool = whimsical.length && rand() < chance ? whimsical : classic;
    return pool.length ? pool : classic.concat(whimsical);
  }

  function pick(config, date, lastPick, rand) {
    rand = rand || Math.random;
    date = date || new Date();
    var pool = poolFor(config, date, rand);
    if (!pool.length) return "Best,";
    var choice = fillTokens(pool[Math.floor(rand() * pool.length)], date);
    // Avoid sending the same line twice in a row.
    for (var tries = 0; choice === lastPick && pool.length > 1 && tries < 6; tries++) {
      choice = fillTokens(pool[Math.floor(rand() * pool.length)], date);
    }
    return choice;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // A blank line (so your typing doesn't run into it), the sign-off line,
  // another blank line, then the company signature exactly as pasted.
  function buildHtml(signoff, signatureHtml) {
    var line =
      '<div style="font-family: Arial, Helvetica, sans-serif; font-size: 10pt;"><br></div>' +
      '<div style="font-family: Arial, Helvetica, sans-serif; font-size: 10pt; color: #000000;">' +
      escapeHtml(signoff) +
      "</div>" +
      '<div style="font-family: Arial, Helvetica, sans-serif; font-size: 10pt;"><br></div>';
    return line + (signatureHtml || "");
  }

  var api = {
    pick: pick,
    buildHtml: buildHtml,
    activeSeason: activeSeason,
    fillTokens: fillTokens,
    escapeHtml: escapeHtml
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})();
