# Turning on Firebase App Check

App Check makes the Realtime Database answer only requests that come from the Sina website.
Without it, anyone can talk to the database directly with a script: create endless anonymous
sign-ins, upload pictures in bulk, or set the "Sina account" mark on their own messages.

The code is already in `js/community.js`. It stays off until a site key is filled in.

## 1. Get a Fraud Defense key (reCAPTCHA Enterprise)

reCAPTCHA Classic (v3) is deprecated in Firebase, so the site uses Fraud Defense.

1. Google Cloud Console, project of the Firebase app → **Security → Fraud Defense** (formerly reCAPTCHA) → **Keys** → **Create key**.
2. Platform: **Website**. Domain: `sina-med.github.io`. Checkbox challenge: off (score based).
3. Copy the key **ID** (the site key). It is public.

## 2. Register the website in Firebase

1. Firebase console → **App Check** → **Apps** → the web app used by `js/community.js` → **Fraud Defense**.
2. Paste the key ID, save.

## 3. Put the site key in the code

In `js/community.js`, near the top:

```js
var APPCHECK_SITE_KEY = "";
```

Paste the **Fraud Defense key ID** between the quotes. The code uses `ReCaptchaEnterpriseProvider` (it is public, like the Firebase config). Raise the cache number in
`sw.js`, then commit, open a pull request and merge as usual.

## 4. Watch, then enforce

1. Firebase console → **App Check** → **APIs** → **Realtime Database**. It shows how many requests carry a valid token.
2. Wait 2 to 3 days, until almost all requests are verified (students need the updated site first).
3. Click **Enforce**. From then on, requests without a token are refused.

Enforcing too early locks out students still on the old version of the site until they reload.

## Testing on your computer

On `localhost` or `127.0.0.1`, the site prints an App Check **debug token** in the browser console.
Add it in Firebase console → App Check → Apps → ⋮ → **Manage debug tokens**, so local tests keep working
after enforcement. Never put a debug token in the code.
