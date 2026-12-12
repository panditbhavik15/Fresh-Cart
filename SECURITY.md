# Security Policy

## Supported versions

Only the latest commit on `main` gets security fixes.

| Version | Supported |
| --- | --- |
| `main` (latest) | ✅ |
| Older commits | ❌ |

## Report a vulnerability

Do not open a public issue for a security problem. Use one of these private channels:

1. **GitHub private report** — open the **Security** tab of this repository, then **Report a vulnerability** (GitHub Advisory).
2. **Email** — write to the maintainer at the address on the [maintainer's GitHub profile](https://github.com/panditbhavik15).

Please include:

- A description of the problem and why it is a risk
- Steps to reproduce it
- The affected file, route or endpoint
- Your Node.js version and operating system
- Any proof of concept, if you have one

## What to expect

- A reply within 7 days
- A fix or a plan within 30 days when the report is valid
- Credit in the fix, if you want it

## Scope

FreshCart is a demo app. Keep these facts in mind:

- The cart and orders are kept in memory. Anyone who can reach the server can see the orders.
- There is no login, no personal data store and no payment provider in the code.
- The app has no secrets. It reads one setting, `PORT`.
- Do not deploy this app as is to public use without adding authentication and access control.

Reports about these limits are still welcome, but the fastest fix is often a pull request.

## Please do not

- Run automated scanners against a public deployment of someone else's copy
- Change or delete other people's data while testing
- Open a public issue that shows a working exploit
