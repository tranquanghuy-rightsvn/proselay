# User guide

Proselay AI Article Designer turns WordPress posts into visual articles, to raise their quality, make them easier to read and indirectly support your SEO. The AI you choose designs each post around its content, with no templates and no fixed list of blocks: if you can describe a layout, you can ask for it. Proselay Pro also writes new SEO posts with photos.

## 1. Install and connect an AI provider

1. Install and activate the plugin (**Plugins → Add New**, search "Proselay AI Article Designer").
2. Go to **Proselay → Settings** and pick an AI provider:
   - **WordPress AI connection** (WordPress 7.0 or later): use the provider already connected in **Settings → Connectors**. No key to paste here.
   - **Claude (Anthropic)**: create a key at platform.claude.com (API keys). Pay as you go; buy credit first.
   - **ChatGPT (OpenAI)**: create a key at platform.openai.com/api-keys. Pay as you go.
   - **Google Gemini**: create a key at aistudio.google.com/apikey. Flash models have a free tier with rate limits; on the free tier Google may use the data you send to improve its products.
3. If you chose Claude, ChatGPT or Gemini, paste the key and save. Keys are stored in your WordPress database. To keep them out of the database, define them in `wp-config.php` instead: `SCSEO_API_KEY` (Claude), `SCSEO_OPENAI_KEY`, `SCSEO_GEMINI_KEY`.
4. Click **Detect from site** under *Site style* so designs use your theme's colours and fonts, then save. Add a short *Style description* if you want (for example "minimal, square corners, no shadows").
5. Optional: add a free **Pexels** API key for better stock photos (pexels.com/api). Strongly recommended: without it the plugin searches Wikimedia Commons and Openverse, which have fewer photos suited to business posts. Only public-domain, CC0 and CC BY photos are used; CC BY photos get a credit line automatically while the plugin is active.

**Which model?** The default (the provider's top model) gives the best designs. Faster and cheaper models work well for simple posts. The **Proselay → Dashboard** page shows the estimated AI cost per month so you can compare.

## 2. Write a post with AI (Pro)

1. Click **Posts → Write with AI** (or the **✦ Write with AI** button next to *Add New*).
2. Enter the **title**, a **description** (what the post covers, who it is for, and any business facts such as prices, services or service area), **SEO keywords** and the **length**.
3. Leave **Design with Proselay as soon as the post is written** ticked to get the designed version right away, or untick it to get a normal post.
4. Click **Create post**. The AI plans the post, writes it, adds photos that fit and, if ticked, designs it with Proselay. Keep the tab open until the design starts; if you close it earlier, the written post waits for you in the AI Writer (**Insert the AI-written post into the editor**).

Prefer to check the plan first? Click **Review outline first** instead. Rename headings, change each section's word budget, edit key points and choose photos, then click **Create post from this outline**. Planning costs only a fraction of writing, so changes are cheapest here.

Replace any photo in the finished post with one click.

**Internal links.** Related posts of your site are filled in automatically, and the AI links to the ones that help the reader. Remove any you do not want, search for others, or paste a link of your site. Links you add yourself are placed whenever possible; if one does not fit, the plugin tells you.

**Facts and numbers.** The AI only uses figures you give it in the title, description or keywords. It does not make up prices, statistics or ranges. Where a reader would need a number you did not give, it explains what the number depends on instead. Add the facts you want used to the description.

## 3. Design a post with Proselay

1. Open any post and click **Design with Proselay** (top bar or side box). The post is saved first.
2. Choose how to treat the text: **keep my text** (only restructured and designed) or **let AI rewrite** (tightened and expanded, no new facts). Add instructions if you like ("use a timeline for the steps").
3. Wait about one to two minutes. You can close the tab: the work continues on the server.
4. Preview on desktop, tablet and mobile widths.

Your original post is kept. **Revert to original post** restores it at any time.

## 3a. Convert many posts at once (Pro)

In **Posts**, tick the posts, choose **Design with Proselay** under *Bulk actions* and click **Apply**. You see which posts can be converted and the estimated AI cost before anything starts. Posts are converted one after another in the background. New designs of live posts wait for your review unless you tick *Show the new designs right away*.

## 3b. Content plan (Pro)

**Proselay → Content plan** writes posts for you on a schedule.

- **Let AI plan the topics:** choose how many posts and how often (for example 30 posts, one every day). The AI reads what your site is about and which posts exist, and suggests topics you do not cover yet. Edit titles, dates and lengths, then **Approve** the ones you want. Nothing is written before you approve it.
- **I have my own titles:** paste one title per line. Add `| 1500` after a title to set its number of words.

Approved posts are written about a day before their date and appear under **Posts → Scheduled**, so you can still check them. Choose *Keep it as a draft for me to review* if nothing should go live on its own. If two posts in a row fail (for example because your AI credit ran out), the plan pauses until you click **Resume**.

The plan relies on WP-Cron, which runs when your site gets visits. On a site with very little traffic, ask your host to call `wp-cron.php` every few minutes.

## 4. Revise by commenting

Select part of the article (or click it), write what to change ("make this a slider", "shorter", "add a comparison table") and click **Add comment**. Add as many comments as you need, then click **Ask AI to revise all**. Every revision is saved under **Versions**, so you can go back.

Change the post's **primary** and **accent** colours instantly, without an AI call.

## 5. Publish

Publish or schedule like any other post. For a post that is already live, a new design goes live only when you click **Update post**. Proselay posts stay in your normal Posts list with a badge, a column and filters. Each post's CSS is scoped to that post, so it never affects your theme.

## 6. SEO

- The content is normal HTML in the post, so SEO plugins (Yoast SEO, Rank Math) and caching plugins work as usual.
- FAQ sections automatically get **FAQPage** structured data (JSON-LD), unless the post already uses the Yoast or Rank Math FAQ block. Turn it off with the `scseo_faq_schema` filter. Google stopped showing FAQ rich results in May 2026, so do not expect an expanded listing there; other services can still read the data.
- Images from your Media Library get responsive `srcset`, so phones download smaller files.

## 7. Costs

AI usage is billed by your provider to your API key. After each task the plugin shows the estimated cost. The Posts list shows the cost per post, and the Dashboard shows monthly totals. Estimates use the provider's list prices; your provider's bill is the exact amount.

## 8. Troubleshooting

| Problem | What to do |
|---|---|
| "The API key is invalid or not allowed to use the model" | Check the key and model name in Settings, and that your provider account has credit. |
| "Your account has hit a limit" | Wait a few minutes (rate limit), or upgrade your provider plan or tier. |
| "The provider is overloaded" | The plugin retries automatically up to three times. If it still fails, try again later. |
| "The hosting time limit stopped the task" | Ask your host to raise PHP `max_execution_time`, or choose a faster model. |
| "This post is built with Elementor" (or Divi, Beaver Builder...) | Page builders show their own design instead of the post content. Create a new post, or switch that post back to the WordPress editor. |
| The task stays "waiting" | Your host may block requests the site makes to itself, and WP-Cron may be disabled. Keep the tab open: the browser then runs the task itself. |
| The design looks different from my theme | Click **Detect from site** in Settings, or set colours and fonts manually. |
| "... may look wrong on phones" | New designs are checked at phone and tablet widths and fixed by the AI once, automatically, while the Proselay editor is open. If something is left, or the post was made in the background, click **Ask AI to fix it**, or leave a comment on that part. |

## 9. Uninstall

Deleting the plugin always removes its settings (including API keys) and pending tasks. To also remove all designs and restore every Proselay post to its original content, first turn on **Delete all Proselay data when the plugin is deleted** in Settings. The designed version stays in each post's revisions. Photos in the Media Library are kept.

## 10. Support

- Free: the support forum on WordPress.org.
- Pro: [support@proselay.com](mailto:support@proselay.com), usually answered within one business day.
