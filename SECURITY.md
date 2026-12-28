# Reporting a security problem

This is about the website, <https://walka.dev>, and the accounts on it. For
Walka itself - the program and the game addon - see
[Walka's own SECURITY.md](https://github.com/AntonyPerez0/walka-addon/blob/HEAD/SECURITY.md).

If you have found a way to read or change an account that is not yours, or
anything else here that could be used against the people who use the site,
please say so in private first.

## How to report

Either way it goes to the maintainer, and is not public:

* **By e-mail,** to the address on the
  [privacy page](https://walka.dev/privacy/#your-rights), under *Your
  rights, and who to ask*.
* **On GitHub,** with Walka's
  [private vulnerability report](https://github.com/AntonyPerez0/walka-addon/security/advisories/new).
  It is the form of Walka's repository, and takes reports about the website
  too: say that yours is about the website.

Please do not open a public issue for it, and do not post the details
anywhere else until there is a fix.

Say what you did, what happened, and on which page or request. A way to
repeat it is worth more than anything else. Try it on an account of your
own: please do not open, change or keep anybody else's data to show that it
can be done.

Walka is a hobby project with one maintainer: there is no bounty, and no
promised time to answer. A report that concerns people's accounts is looked
at before anything else about the site.

## What counts

* Reading, changing or deleting rows of an account that is not yours, or
  seeing more of a public page than its owner switched on: a hole in the
  database's rules ([`supabase/migrations`](supabase/migrations)).
* Getting signed in as somebody else, or getting at the keys of a sign-in.
* Getting body numbers or a food diary kept without the person's agreement.
* Making a page of the site run a script that is not the site's.
* Putting something into the published site that is not built from this
  repository's code.
* A secret key in this repository or in the published pages. (The
  database's *publishable* key is meant to be there: it opens nothing by
  itself.)

Ordinary bugs go to the
[issue tracker](https://github.com/AntonyPerez0/walka-website/issues), which
is public.
