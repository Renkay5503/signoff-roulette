// =====================================================================
//  Sign-off Roulette: YOUR SIGN-OFF LIST
//  This is the only file you need to edit to change sign-offs.
//  After editing, commit it on GitHub. Outlook picks up the change on
//  the next new email (sometimes after a restart of Outlook).
// =====================================================================
//
//  How it works:
//  - Each season has a start and end date (month/day, inclusive).
//    The first season that matches today's date is used.
//  - Inside a season, "classic" lines are safe-for-anyone, "whimsical"
//    lines are the fun ones. whimsyChance controls the mix
//    (0.4 = about 4 in 10 emails get a whimsical one).
//  - Outside every season, a line from "everyday" is used.
//  - {newYear} is replaced with the year that is starting
//    (2027 in late December 2026 and in early January 2027).
//  - Keep each line on one line, wrapped in quotes, with a comma after
//    the closing quote.

var SIGNOFF_CONFIG = {
  whimsyChance: 0.4,

  seasons: [
    {
      name: "New Year",
      start: "12/27",
      end: "01/02",
      classic: [
        "Happy New Year,",
        "Here's to a great {newYear},",
        "Wishing you a happy and healthy {newYear},",
        "All the best in the new year,",
        "Cheers to {newYear},"
      ],
      whimsical: [
        "Per my last email of the year,",
        "See you next year (Monday),",
        "Rolling into {newYear} on a technicality,",
        "Out with the old, in with the uncertain,",
        "Resolving nothing, regretting less,",
        "The calendar turned but the ticket remains open,",
        "The ball has dropped and so have my expectations,",
        "Like Janus, facing both directions at once,",
        "Closing the books on this year, emotionally,",
        "New year, same password requirements,",
        "Writing the wrong year on everything until March,",
        "Q1 me will handle it,",
        "Same me, new fiscal year,",
        "My resolution is under review,"
      ]
    },
    {
      name: "Holidays",
      start: "12/01",
      end: "12/26",
      classic: [
        "Happy Holidays,",
        "Warm wishes,",
        "Season's greetings,",
        "Wishing you a restful holiday season,",
        "With holiday cheer,",
        "Warmly,",
        "Stay warm out there,",
        "Merry and bright regards,"
      ],
      whimsical: [
        "The naughty list has been finalized,",
        "On the nice list, pending appeal,",
        "The Secret Santa draw was rigged,",
        "Regifting this email,",
        "Silent night, loud inbox,",
        "Out of office in spirit,",
        "Last one out turns off the tree,",
        "With a festive sweater and a heavy heart,",
        "The cookie tin contains sewing supplies,",
        "Dreaming of a white Christmas, settling for a gray one,",
        "Approaching the holidays at terminal velocity,",
        "Do not perceive me until January,",
        "The elf on the shelf saw that,",
        "Coal is a renewable resource,",
        "The partridge has left the pear tree,",
        "Following yonder star, allegedly,",
        "Chestnuts roasting on an open server,",
        "The tree is up, morale is TBD,",
        "Santa has been looped in,",
        "The North Pole has been cc'd,",
        "Joy to the world, effective immediately,",
        "The reindeer have requested a raise,",
        "12 days of Christmas, 3 days of PTO,",
        "Visions of sugarplums and spreadsheets,",
        "Snowed in, metaphorically,",
        "Deck the halls, not the common areas,"
      ]
    }
  ],

  everyday: [
    "Best,",
    "Thanks,",
    "Thank you,",
    "Best regards,"
  ]
};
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
// Sign-off Roulette: runs automatically every time you start a new email,
// reply or forward. No need to edit this file.
/* global Office, SIGNOFF_CONFIG, SignoffPicker */

Office.onReady();

function onNewMessageComposeHandler(event) {
  var finished = false;
  function done() {
    if (!finished) {
      finished = true;
      event.completed();
    }
  }

  try {
    var settings = Office.context.roamingSettings;
    var sigNew = settings.get("sigNew");
    var sigReply = settings.get("sigReply");

    // Not set up yet: leave Outlook's own signature alone and show a reminder.
    if (!sigNew && !sigReply) {
      Office.context.mailbox.item.notificationMessages.addAsync("signoffRouletteSetup", {
        type: Office.MailboxEnums.ItemNotificationMessageType.InformationalMessage,
        message: "Sign-off Roulette: open the add-in and paste your signature to finish setup.",
        icon: "Icon.16x16",
        persistent: false
      }, done);
      return;
    }

    Office.context.mailbox.item.getComposeTypeAsync(function (result) {
      try {
        var composeType =
          result.status === Office.AsyncResultStatus.Succeeded && result.value
            ? result.value.composeType
            : "newMail";
        var isReply = composeType === "reply" || composeType === "forward";
        var signature = isReply ? (sigReply || sigNew) : (sigNew || sigReply);

        var signoff = SignoffPicker.pick(SIGNOFF_CONFIG, new Date(), settings.get("lastSignoff"));
        var html = SignoffPicker.buildHtml(signoff, signature);

        Office.context.mailbox.item.body.setSignatureAsync(
          html,
          { coercionType: Office.CoercionType.Html },
          function () {
            settings.set("lastSignoff", signoff);
            settings.saveAsync(done);
          }
        );
      } catch (err) {
        done();
      }
    });
  } catch (err) {
    done();
  }
}

Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
