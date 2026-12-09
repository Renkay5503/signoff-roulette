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
        "Auld lang regards,",
        "Confetti-ly yours,",
        "New year, same inbox. Best,",
        "Resolving to reply faster in {newYear},",
        "See you on the other side of the ball drop,",
        "Out with the old, in with the new. Cheers,"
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
        "Fa-la-la-la-later,",
        "Yule be hearing from me,",
        "Elf-fectively yours,",
        "Tinsel-ly yours,",
        "Sleigh it forward,",
        "Snow-kidding, thank you,",
        "Have a holly jolly rest of your day,",
        "Sending cocoa-flavored regards,",
        "May your inbox be lighter than Santa's sleigh,",
        "Wishing you zero work orders and plenty of cookies,",
        "Best wishes from the North Pole branch office,",
        "Running on cocoa and spreadsheets,"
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
