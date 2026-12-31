# সাইট আপডেট করার নিয়ম

সাইটের সব লেখা একটা ফাইলে আছে: **[content.txt](./content.txt)**। অন্য কোনো ফাইলে হাত দিতে হবে না।

## লেখা বদলানো

1. [content.txt এডিট করুন](https://github.com/siam1234-Brand/my-portfolio/edit/main/content.txt) লিংকে যান।
2. লেখা বদলান।
3. সবুজ **Commit changes** বাটনে দুইবার চাপুন।
4. এক-দুই মিনিট পরে সাইট খুলে দেখুন।

ভুল হলে ভয় নেই। ফাইলের **History** থেকে আগের লেখা ফিরে পাবেন।

## তিনটা নিয়ম

- `#` দিয়ে নতুন ভাগ শুরু হয়, যেমন `# Projects`।
- `title:` দিয়ে সেই ভাগে নতুন একটা জিনিস শুরু হয়।
- যে লাইন দরকার নেই, পুরো লাইনটা মুছে দিন।

## পেপারের DOI যোগ করা

content.txt-এ সেই পেপারের নিচে এই লাইনটা বসান:

```
doi: https://doi.org/10.1109/...
```

তখন "Paper (DOI)" বাটন নিজে থেকে আসবে, "DOI to follow" লেখাটা চলে যাবে, আর BibTeX-এও DOI বসে যাবে।

## নতুন পেপার যোগ করা

`# Research`-এর নিচে বসান:

```
title: Paper title
venue: IEEE ... 2027
authors: Md. Mahabubur Rahaman Siam, Co-author Name
conference: Full name of the conference
location: City, Country
year: 2027
month: jan
summary: One sentence about what the paper adds.
tags: Python, Machine learning
code: https://github.com/...
cite as: siam2027name
```

BibTeX এই লাইনগুলো থেকে নিজে তৈরি হয়। পুরস্কার থাকলে `award:` লাইন দিন।

## Google Scholar আর ORCID

content.txt-এর `# About`-এ `// scholar:` আর `// orcid:` লাইন দুটো আছে। নিজের লিংক বসিয়ে সামনের `//` মুছে দিন, আইকন চলে আসবে।

## প্রজেক্ট যোগ করা

বড় প্রজেক্ট (কার্ডে দেখাবে):

```
title: Project name
problem: What was wrong or missing.
architecture: How it is built.
impact: What it achieved.
tags: Python, SQL Server
code: https://github.com/siam1234-Brand/repository-name
```

ছোট প্রজেক্ট ("More projects"-এ দেখাবে):

```
title: Project name
code: https://github.com/siam1234-Brand/repository-name
tags: Python
image: images/my-picture.jpg
summary: One or two sentences.
```

## CV বদলানো

নতুন PDF [এখানে আপলোড](https://github.com/siam1234-Brand/my-portfolio/upload/main) করুন, নাম হুবহু রাখুন:

- `Siam-CV.pdf` হলো Academic CV
- `Siam-Resume.pdf` হলো Software/ML Resume
- `Siam-Bank-IT-Resume.pdf` হলো Bank IT Resume

সাইটটা সবাই দেখতে পায়, তাই এই তিনটা ফাইলে ফোন নম্বর রাখা হয়নি।

## ছবি যোগ করা

1. [images ফোল্ডারে আপলোড](https://github.com/siam1234-Brand/my-portfolio/upload/main/images) লিংকে গিয়ে ছবি দিন।
2. content.txt-এ লিখুন `image: images/ছবির-নাম.jpg`। নাম হুবহু মিলতে হবে, ছোট-বড় হাতের অক্ষরসহ।

নিজের ছবি বদলাতে `photo:` লাইনে নতুন ফাইলের নাম লিখুন।

## যোগাযোগের লিংক

`whatsapp:`, `teams:` আর `facebook:` লাইনগুলো শুধু Contact অংশে দেখায়। কোনোটা না চাইলে লাইনটা মুছে দিন।

## রং বদলানো

[style.css](./style.css)-এর ওপরের দিকে রংগুলো আছে। `light-dark(A, B)`-তে A হলো হালকা মোডের রং, B গাঢ় মোডের।

## Netlify-তে দিতে চাইলে

Netlify-তে নতুন সাইট বানানোর সময় GitHub থেকে এই রিপোটা import করুন। Build command ফাঁকা রাখুন, আর Publish directory-তে `.` দিন।

## Google-এ সাইট আনা

1. [Google Search Console](https://search.google.com/search-console)-এ নিজের Gmail দিয়ে ঢুকুন।
2. **URL prefix** বেছে এই ঠিকানা দিন: `https://siam1234-brand.github.io/my-portfolio/`
3. যাচাইয়ের জন্য **HTML tag** বেছে নিন। যে লাইনটা দেবে, সেটা `index.html`-এ `<head>`-এর ঠিক নিচে বসিয়ে Commit করুন। এক-দুই মিনিট পরে **Verify** চাপুন।
4. **Sitemaps**-এ গিয়ে `sitemap.xml` জমা দিন।
5. ওপরের **URL inspection** বক্সে সাইটের ঠিকানা দিয়ে **Request indexing** চাপুন।
