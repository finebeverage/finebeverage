# Fine Beverage website

The website for Fine Beverage, 7159 Ogontz Ave, Philadelphia. GitHub Pages builds it: every change saved to the `main` branch is live a minute or two later.

## Change something

Open the file on GitHub, click the pencil, edit, then click **Commit changes**.

| To change | Edit |
| --- | --- |
| Phone, email, address, hours, social links | `_data/store.yml` |
| Drinks on the Beers pages | `_data/single_bottles.yml`, `_data/single_cans.yml`, `_data/single_cans_malts.yml`, `_data/single_cans_seltzers.yml` |
| Drinks in the Game Day six-pack builder | `_data/six_pack.yml` |
| Home page pictures | `_data/gallery.yml` |
| Home page words | `index.html` |
| Colors and layout | `assets/css/site.css` |

**Add a drink:** upload its picture to `assets/images/beers/`, then copy an existing drink in the list and change the name, image and description.

**Add a blog post:** add a file in `_posts/` named like `2027-01-15-my-post.md` and copy the top part (between the `---` lines) from an existing post.

**Undo a change:** open the file's **History** on GitHub to see every earlier version.

Six-pack orders are emailed through the store's EmailJS account. The address they go to and the email's wording are set there, not here.

## Preview on your computer (optional)

With Ruby installed: `bundle install`, then `bundle exec jekyll serve`, and open http://localhost:4000.

## Publish

1. In the repository, **Settings > Pages**: deploy from the `main` branch, `/ (root)` folder.
2. Check the preview address that GitHub shows.
3. In **Settings > Pages > Custom domain**, enter `www.finebeveragephiladelphia.com`.
4. In Wix, **Domains > Manage DNS Records**, replace the old `A` and `www` `CNAME` records:
   - `A` records, blank host: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME`, host `www`: `finebeverage.github.io`
   - Leave any `MX` and `TXT` records as they are.
5. Back in **Settings > Pages**, turn on **Enforce HTTPS** once GitHub allows it.

Old Wix addresses such as `/blank` forward to the new pages.
