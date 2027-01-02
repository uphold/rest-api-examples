# User-to-user transaction

This sample project demonstrates how to perform a transaction from one Uphold user to another,
with the latter identified by their email address.
For further background, please refer to the [API documentation](https://uphold.com/en/developer/api/documentation).

## Summary

This sample project performs the following actions:

- Obtain an access token using client credentials authentication
- Create and commit a transaction
- Display the data about the transaction

**Important notice:** In Uphold's production environment, client credentials authentication is only available for **business accounts**, and requires manual approval from Uphold.
Please [contact Uphold](mailto:developer@uphold.com) to obtain this permission.
For requests made in the sandbox environment, as is the case with this demo project, those requirements can be skipped.

## Requirements

- Node.js v13.14.0 or later
- An account at <https://sandbox.uphold.com> with at least $1 USD of available funds
- Two-factor authentication (2FA) active on that account, since sending funds to another user requires a one-time password (OTP)

## Setup

- Run `npm install` (or `yarn install`)
- [Create an app on Uphold Sandbox](https://sandbox.uphold.com/dashboard/profile/applications/developer/new) and note its client ID and secret
- Create a `.env` file based on the `.env.example` file, and populate it with the required data.

## Run

Run `node index.js <OTP>`, where `<OTP>` is the current code from your authenticator app.

The code will locate a card with nonzero balance in the source account, and prepare a $1 USD transaction
from that card to the account identified by the email in the `.env` file.

The result will depend on the status of the destination email:

- If it is already associated with an existing Sandbox account, the transaction will be completed immediately
  and the funds will become available in the recipient's account.
- If no Sandbox account exists with that email, the request will fail with a 409 HTTP error.
