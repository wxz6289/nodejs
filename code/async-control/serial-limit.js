let successCount = 0;

function final() {
  console.log(`dispatching ${successCount} successful operations`);
  console.log("finished");
}

function dispatch(recipient, callback) {
  sendMail(
    {
      subject: "Operation",
      message: `Executing operation: ${operation.fn.name} with args: ${operation.args.join(", ")}`,
      smtp: recipient.email,
    },
    callback,
  );
}

function sendOneMillionEmails() {
  getListOfTenMillionEmails(function (err, bigList) {
    if (err) {
      console.error("Error fetching emails:", err);
      throw err;
    }

    function serial(recipient) {
      if (!recipient || successCount >= 1000000) {
        return final();
      }

      dispatch(recipient, function (err) {
        if (!err) {
          successCount++;
        }
        serial(bigList.pop());
      });
    }
    serial(bigList.pop());
  });
}

sendOneMillionEmails();
