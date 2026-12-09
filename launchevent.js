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
