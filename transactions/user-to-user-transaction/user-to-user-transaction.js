/**
 * Dependencies.
 */

import axios from "axios";
import dotenv from "dotenv";
import path from "path";

// Dotenv configuration.
dotenv.config({ path: path.resolve() + "/.env" });

/**
 * Format API error response for printing in console.
 */

function formatError(error) {
  const responseStatus = `${error.response.status} (${error.response.statusText})`;

  console.log(
    `Request failed with HTTP status code ${responseStatus}`,
    JSON.stringify({
      url: error.config.url,
      response: error.response.data
    }, null, 2)
  );

  throw error;
}

/**
 * Obtain an OAuth access token using the client credentials grant.
 */

export async function getAccessToken() {
  const auth = Buffer.from(`${process.env.CLIENT_ID}:${process.env.CLIENT_SECRET}`).toString("base64");

  try {
    const response = await axios.request({
      method: "POST",
      url: `${process.env.BASE_URL}/oauth2/token`,
      headers: {
        Authorization: `Basic ${auth}`,
        "content-type": "application/x-www-form-urlencoded",
      },
      data: "grant_type=client_credentials",
    });

    return response.data.access_token;
  } catch (error) {
    formatError(error);
  }
}

/**
 * Create and commit a 1 USD transaction from a specific card.
 * Sending funds to another user requires a one-time password (OTP),
 * which is typically provided by an OTP application, e.g. Google Authenticator.
 */

export async function createAndCommitTransaction(accessToken, sourceCardID, otpToken) {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "content-type": "application/json",
  };

  if (otpToken) {
    headers["OTP-Token"] = otpToken;
  }

  try {
    const response = await axios.request({
      method: "POST",
      url: `${process.env.BASE_URL}/v0/me/cards/${sourceCardID}/transactions?commit=true`,
      data: {
        denomination: {
          amount: "1",
          currency: "USD",
        },
        destination: `${process.env.DESTINATION_EMAIL_ACCOUNT}`,
      },
      headers,
    });

    return response.data;
  } catch (error) {
    formatError(error);
  }
}

/**
 * Get the first card with available balance (if one exists).
 */

export async function getCardWithFunds(accessToken) {
  try {
    const response = await axios.request({
      method: "GET",
      url: `${process.env.BASE_URL}/v0/me/cards`,
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    // Get the the first card with nonzero available balance.
    return response.data.filter(card => {
      return Number(card.available) > 0
    })[0];
  } catch (error) {
    formatError(error);
  }
}
