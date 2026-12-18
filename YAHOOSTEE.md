# Yahoostee service endpoints

The Minecraft mod reads two public, plain-text endpoints:

- `https://wondayss.fun/yahoostee/lastbuild`
- `https://wondayss.fun/yahoostee/announcements`

## Build number

The last-build endpoint returns one integer and nothing else, for example `120`.

In Vercel → Project → Settings → Environment Variables, set:

- `YAHOOSTEE_LAST_BUILD=120`

If the variable is absent, the endpoint defaults to Build 120. Increase this value when publishing a newer mod build. The endpoint is not cached.

## Announcements

Set the Vercel environment variable:

- `YAHOOSTEE_ANNOUNCEMENT=Yahoostee 1.2 is available!`

The endpoint returns its value as UTF-8 plain text. Newlines are supported. The mod displays the message in the in-game chat.

If the variable is missing or empty, the endpoint returns HTTP 404. The mod treats 404 as "no announcement".

After changing environment variables, redeploy the Vercel project for the new values to become active.

## Routes

Vercel rewrites the clean public paths above to the serverless handlers in `api/yahoostee/`. Both endpoints allow cross-origin GET requests and OPTIONS preflight, reject other methods, and send `Cache-Control: no-store`.
