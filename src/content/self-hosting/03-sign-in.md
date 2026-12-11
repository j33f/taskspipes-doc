---
title: Sign-in methods
description: Set up sign-in for TasksPipes: Outline OAuth (recommended) or Outline API keys, e-mail accounts with sign-in links, and company sign-in with OpenID Connect or SAML 2.0, with SCIM provisioning.
---

Each method below can be set in `.env` or, by an administrator, in **Administration › Settings**.

## Outline OAuth (recommended)

People sign in with their Outline account in one click. It works with the server set as the main Outline server, and
needs an admin of the Outline workspace:

1. In Outline, **Settings › Applications › New application**: name `TasksPipes`, redirect URL
   `<APP_URL>/auth/outline/callback`.
2. Copy its **Client ID** and **Client secret** into the settings (or `OUTLINE_OAUTH_CLIENT_ID` and
   `OUTLINE_OAUTH_CLIENT_SECRET`).

The redirect URL must match exactly, including `https`.

## Outline API keys

With API key sign-in on, people can paste a personal API key created in Outline (**Settings › API**), with read and
write access to documents. They type the address of their Outline server; only public https servers are accepted,
unless internal addresses are allowed.

## E-mail accounts

People without Outline sign in with one-time links sent by e-mail: set up SMTP. They get an account by **signing up**
or by being **invited**. Without SMTP, sign-up is not offered and an invitation shows the link for the inviter to pass
on. The allowed **e-mail domains** can be restricted.

## Company sign-in (OpenID Connect)

Any OpenID Connect provider works (Keycloak, Okta, Entra ID, Google Workspace, Authentik…):

1. Register a **confidential client** with the redirect URI `<APP_URL>/auth/oidc/callback`.
2. Set the issuer URL, client id and secret, and the button's label.

The flow uses PKCE, and the ID token is checked against the provider's keys. An e-mail account with the same address
is linked only when the provider vouches for it (`email_verified`).

## Company sign-in (SAML 2.0)

For Okta, Entra ID, Google Workspace, ADFS and other SAML identity providers, create a SAML 2.0 application there:

- **Entity ID / audience**: `<APP_URL>/auth/saml/metadata` (the metadata is served there too);
- **Reply URL (ACS)**: `<APP_URL>/auth/saml/acs` (HTTP-POST);
- **NameID**: persistent, or the e-mail address (a transient one is refused: it changes at each sign-in);
- **attributes**: `email` and `displayName` (or `firstName` and `lastName`); the usual names of Entra ID, Google and
  ADFS are understood too;
- sign the assertion with SHA-256.

Then set its single sign-on URL and signing certificate in *Administration › Settings › Company sign-in (SAML 2.0)*
(or `SAML_ENTRY_POINT` and `SAML_IDP_CERT`). Sign-in starts from TasksPipes only: the answer must be for the request
this browser made, and an assertion is accepted once. People get a **Continue with …** button on the sign-in page.

## Provisioning (SCIM 2.0)

The identity provider can create, update and deactivate accounts, and turn its groups into teams. Set a long random
token (`openssl rand -hex 32`) in *Administration › Settings › Provisioning (SCIM 2.0)* or `SCIM_TOKEN`, then in the
provider's provisioning: base URL `<APP_URL>/scim/v2`, authentication *bearer token*, the token.

- **Users**: `userName` is the e-mail address. A person deactivated or removed there is disabled here (*Disabled by
  the identity provider* in *Administration › Accounts*), signed out, and enabled again if reactivated.
- **Groups** become team spaces whose members follow the group. Deleting a group deletes its team when it holds no
  task; otherwise the team stays, no longer managed by the provider.
- Filters are `eq` on `userName`, `externalId`, `emails.value`, `displayName` or `id`; no bulk, sort or ETags; at
  most 600 requests a minute per address.
