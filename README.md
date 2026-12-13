# জিন্দা পার্ক ভ্রমণ · Zinda Park Trip

ঢাকা থেকে এক দিনে জিন্দা পার্ক (রূপগঞ্জ, নারায়ণগঞ্জ) ঘুরে আসার অভিজ্ঞতা। সাইটটা বাংলা ও ইংরেজি দুই ভাষায়, আর তিনভাবে দেখা যায়: ব্লগ, গ্যালারি আর প্রেজেন্টেশন।
শুধু HTML, CSS আর JS দিয়ে বানানো। কোনো build step বা dependency নেই।

**লাইভ সাইট:** https://salehinislam.github.io/zinda-park-travel/

## GitHub Pages-এ চালু করবেন যেভাবে

1. GitHub-এ **`zinda-park-travel`** নামে একটা public repository খুলুন। নামটা হুবহু এটাই রাখুন, কারণ সব লিংক এই নাম ধরে বানানো।
2. এই ফোল্ডারের সব ফাইল repository-র root-এ আপলোড করুন (Add file → Upload files)। `.nojekyll` ফাইলটাও আপলোড করবেন।
3. **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)`** বেছে Save করুন।
4. ১–২ মিনিট পরে সাইট চালু হয়ে যাবে।

## Google-এ দ্রুত আনার জন্য

1. [Google Search Console](https://search.google.com/search-console)-এ গিয়ে URL prefix হিসেবে `https://salehinislam.github.io/zinda-park-travel/` যোগ করুন। ভেরিফিকেশনের জন্য ওরা যে HTML ফাইল দেবে, সেটা repo-তে আপলোড করলেই হবে।
2. Sitemaps অংশে `sitemap.xml` জমা দিন।
3. URL Inspection টুলে হোম, ব্লগ আর `en/blog/` পেজের জন্য "Request indexing" চাপুন।
4. চাইলে [Bing Webmaster Tools](https://www.bing.com/webmasters)-এও একই কাজ করুন। ChatGPT সার্চ Bing-এর ডেটা ব্যবহার করে।

## ফাইলগুলো

| পাথ | কী |
|---|---|
| `index.html`, `blog/`, `gallery/`, `presentation/` | বাংলা পেজ |
| `en/...` | ইংরেজি পেজ (একই কাঠামো) |
| `assets/css/style.css` | ডিজাইন, লাইট আর ডার্ক থিম |
| `assets/js/main.js` | থিম বদল, মেনু, গ্যালারি লাইটবক্স, স্লাইড |
| `assets/img/` | ছবি (WebP, প্রতিটার ছোট `-sm` সংস্করণও আছে) |
| `sitemap.xml`, `robots.txt` | সার্চ ইঞ্জিনের জন্য |
| `llms.txt` | AI সার্চের (ChatGPT, Perplexity ইত্যাদি) জন্য সারসংক্ষেপ |
| `404.html` | ভুল লিংকে গেলে এই পাতা দেখায় |

## কিছু বদলাতে চাইলে

- **লেখা:** সংশ্লিষ্ট `index.html` খুলে সরাসরি এডিট করুন। বাংলা আর ইংরেজি দুই ফাইলেই বদলাতে হবে।
- **লেখকের নাম:** দুই ভাষার সব HTML-এ "সালেহীন ইসলাম" আর "Salehin Islam" খুঁজে (Find & Replace) বদলে দিন। `llms.txt`-এও আছে।
- **রঙ:** `style.css`-এর শুরুতে `:root` (লাইট) আর `html[data-theme="dark"]` (ডার্ক) অংশে রঙ বদলান।

## লোকাল কম্পিউটারে দেখতে চাইলে

পেজগুলো ফোল্ডার URL (`blog/`) ব্যবহার করে, তাই সরাসরি ফাইলে ডাবল ক্লিক করলে লিংক ঠিকমতো কাজ নাও করতে পারে। এই ফোল্ডারের ঠিক বাইরের ফোল্ডারে গিয়ে চালান:

```
python -m http.server 8000
```

তারপর ব্রাউজারে খুলুন `http://localhost:8000/zinda-park-travel/`।
