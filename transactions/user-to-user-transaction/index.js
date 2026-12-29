/**
 * Dependencies.
 */

import { createAndCommitTransaction, getAccessToken, getCardWithFunds } from "./user-to-user-transaction.js";
import fs from "fs";

(async () => {
  // Check for the .env file.
  if (fs.existsSync('./.env') === false) {
    console.log("Missing .env file. Please follow the steps described in the README.");
    return;
  }

  try {
    // Obtain an OAuth access token using client credentials.
    const accessToken = await getAccessToken();

    // Locate a card that can be used as the source for the transaction.
    const sourceCard = await getCardWithFunds(accessToken);

    // Get the one-time password (OTP) from the command line, since it is only valid for a few seconds.
    const [otpToken] = process.argv.slice(2);

    // Create a transaction and log its outputs
    console.log(await createAndCommitTransaction(accessToken, sourceCard.id, otpToken));
  } catch (error) {
    // Unexpected error.
    return;
  }
})();
