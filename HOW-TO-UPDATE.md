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

## নতুন প্রজেক্ট যোগ করা

`# Projects`-এর নিচে এটা বসিয়ে নিজের তথ্য লিখুন:

```
title: Project name
link: https://github.com/siam1234-Brand/repository-name
built with: Python
image: images/my-picture.jpg
summary: One or two sentences about the project.
```

ছবি না থাকলে `image:` লাইনটা বাদ দিন।

## নতুন খবর যোগ করা

`# News`-এর ঠিক নিচে বসান, তাহলে সবার আগে দেখাবে:

```
title: What happened
date: Jan 2027
```

## ছবি যোগ করা

1. [images ফোল্ডারে আপলোড](https://github.com/siam1234-Brand/my-portfolio/upload/main/images) লিংকে গিয়ে ছবি দিন।
2. content.txt-এ লিখুন `image: images/ছবির-নাম.jpg`। নাম হুবহু মিলতে হবে, ছোট-বড় হাতের অক্ষরসহ।

## নিজের ছবি বদলানো

`images` ফোল্ডারে নতুন ছবি আপলোড করে content.txt-এর `photo:` লাইনে ফাইলের নাম লিখুন। ছবি সরাতে চাইলে লাইনটা মুছে দিন।

## ইমেইল আর CV যোগ করা

- ইমেইল: `email:`-এর পরের ঠিকানাটা বদলান।
- CV: নতুন PDF-এর নাম `Siam-CV.pdf` রেখে [এখানে আপলোড](https://github.com/siam1234-Brand/my-portfolio/upload/main) করুন, পুরোনোটা বদলে যাবে। সাইটের CV-তে ফোন নম্বর নেই, কারণ সাইটটা সবাই দেখতে পায়।

## নতুন পেপার যোগ করা

`# Publications`-এর নিচে বসান:

```
title: Paper title
authors: Md. Mahabubur Rahaman Siam, Co-author Name
place: Conference or journal name
summary: One or two sentences.
paper: https://doi.org/...
code: https://github.com/...
```

`paper:` লাইনে DOI দিলে "Read the paper" লিংক দেখাবে। না থাকলে লাইনটা বাদ দিন। বিশ্ববিদ্যালয়ের খবরের লিংক থাকলে `press:` লাইনে দিন।

## নতুন ভাগ যোগ করা

যেমন পড়ানোর অভিজ্ঞতা:

```
# Teaching
title: Lab assistant
place: AIUB
date: 2027
summary: What you did.
```

## রং বদলানো

[style.css](./style.css)-এর ওপরের দিকে রংগুলো আছে। `--field` হলো নীল রংটা।

## Google Sites-এ দেখানো

Google Sites-এ **Insert > Embed > By URL**-এ গিয়ে সাইটের লিংক বসান। এরপর GitHub-এ বদলালে সেখানেও বদলে যাবে।
