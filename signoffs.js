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
