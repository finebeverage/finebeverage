# Fine Beverage website

The website for Fine Beverage, 7159 Ogontz Ave, Philadelphia. It is a static site: pages, pictures and links only, with no ordering or forms. Vercel builds it: every change saved to the `main` branch goes live a minute or two later, and every pull request gets its own preview address.

## Change something

Open the file on GitHub, click the pencil, edit, then click **Commit changes**.

| To change | Edit |
| --- | --- |
| Phone, email, address, hours, social links | `_data/store.yml` |
| Drinks on the Beers pages | `_data/single_bottles.yml`, `_data/single_cans.yml`, `_data/single_cans_malts.yml`, `_data/single_cans_seltzers.yml` |
| Home page pictures | `_data/gallery.yml` |
| Home page words | `index.html` |
| Colors and layout | `assets/css/site.css` |

**Add a drink:** upload its picture to `assets/images/beers/`, then copy an existing drink in the list and change the name, image and description.

**Add a blog post:** add a file in `_posts/` named like `2027-01-15-my-post.md` and copy the top part (between the `---` lines) from an existing post.

**Undo a change:** open the file's **History** on GitHub to see every earlier version.

## Preview on your computer (optional)

With Ruby installed: `bundle install`, then `bundle exec jekyll serve`, and open http://localhost:4000.

## Hosting

- **Code:** this repository.
- **Hosting:** Vercel, set up by `vercel.json`. It also forwards old Wix addresses such as `/blank` and `/game-day`.
- **Domain:** www.finebeveragephiladelphia.com, with DNS at Cloudflare.
