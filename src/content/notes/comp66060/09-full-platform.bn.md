---
subject: COMP66060
chapter: 9
title: "মূল TrafficTwin অ্যাপের ডেমো চালান"
language: bn
---

এখন আপনার কাছে শিডিউলার, নিয়ন্ত্রিত তুলনা আর রিপোর্ট আছে। পরের প্রশ্ন হলো যিনি সিমুলেশন চালাননি, তিনিও কীভাবে পরে তার হিসাব পরীক্ষা করবেন? সে জন্যই TrafficTwin-এ রানের তথ্য ইমপোর্ট, যাচাই ও তুলনা করার ব্যবস্থা করেছিলাম।

শেষ পাঠে মূল পাইথন অ্যাপটি কৃত্রিম ডেটা দিয়ে চালাবেন। এতে ইমপোর্টার, SQLite রেজিস্ট্রি, মেট্রিক গণনার কোড, কমান্ড লাইন ও Streamlit ইন্টারফেস আছে। ল্যাবের ফাইলের গঠন ও মূল অ্যাপের ফাইলের গঠন ভিন্ন। কাজের ফোল্ডার দুটি আলাদা রাখুন।

## অ্যাপের কোড নিন

Git ও `uv` ইনস্টল করে ল্যাবের `traffictwin-lab` ফোল্ডারে টার্মিনাল খুলুন। এখানে `starter` ও `solution` পাশাপাশি দেখতে পাবেন। নিচের কমান্ড একটি নির্দিষ্ট সংস্করণের অ্যাপের প্রয়োজনীয় ফাইলগুলো বেছে নেবে। এতে পাঠের উদাহরণ ও মেনুর নাম মিলবে। প্রথম সেটআপের জন্য ইন্টারনেট লাগবে।

```sh
git init traffic-app
cd traffic-app
git remote add origin https://github.com/Abdulla4akash/traffictwin.git
git sparse-checkout set --no-cone "/src/" "/examples/" "/.streamlit/" "/pyproject.toml" "/uv.lock" "/README.md"
git fetch --depth=1 --filter=blob:none origin b063d22d0cdb55209cd3e32f66e2c70b617e2b8e
git checkout --detach FETCH_HEAD
uv sync --frozen --python 3.11
```

`uv` না থাকলে আগে [uv প্যাকেজ ম্যানেজার](https://docs.astral.sh/uv/getting-started/installation/) ইনস্টল করুন। বাকি কমান্ডগুলো `traffic-app` থেকে চালান।

## কৃত্রিম ডেটা দিয়ে কাজের পরিবেশ বানান

```sh
uv run --frozen traffictwin demo initialise .demo
uv run --frozen traffictwin demo status .demo
```

আউটপুটে `valid_workspace: True` ও `synthetic: true` খুঁজুন। এই সংস্করণে ৬২টি কৃত্রিম রান ইমপোর্ট হয়। পরে একই জায়গায় ফিরে এলে শুধু `demo status` দিয়ে পরীক্ষা করতে পারেন।

অ্যাপ খোলার আগে ফাইলগুলো দেখুন।

| ফাইল বা ফোল্ডার | কাজ |
|---|---|
| `.demo/bundles/baseline/manifest.yaml` | রানের পরিচয়, উৎস, ফাইল, কলাম ও একক |
| `.demo/bundles/baseline/tasks.csv` | একটি পরিস্থিতির কাজগুলোর রেকর্ড |
| `.demo/registry.sqlite` | রানের সূচক ও হিসাব থেকে পাওয়া রেকর্ড |
| `.demo/reports/` | তৈরি হওয়া রিপোর্ট ও তুলনা |

## একটি মেট্রিকের উৎস খুঁজুন

```sh
uv run --frozen traffictwin bundle validate .demo/bundles/baseline
uv run --frozen traffictwin metrics compute .demo/bundles/baseline
uv run --frozen traffictwin compare .demo/bundles/baseline .demo/bundles/stressed_demand
uv run --frozen traffictwin provenance metric .demo/bundles/baseline task.completion.rate
```

১. **যাচাই করুন।** `status: accepted` ও `may_import: True` দেখুন। ভুল থাকলে তুলনার আগে কারণটি খুঁজুন।

২. **হিসাব করুন।** `task.completion.rate` খুঁজুন। [মেট্রিকের কোডে](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/src/traffictwin/metrics/task.py) লব ও হরের জন্য কী নেওয়া হয়েছে দেখুন। কাজ দেরিতেও শেষ হতে পারে। তাই শেষ হওয়ার হার ও সময়মতো শেষ হওয়ার হার দুটি আলাদা প্রশ্নের উত্তর দেয়।

৩. **তুলনা করুন।** একই ধরনের মেট্রিকে স্বাভাবিক ও বেশি চাহিদার দুটি পরিস্থিতির পার্থক্য দেখুন। সিদ্ধান্ত নেওয়ার আগে কোন তুলনাগুলো করা যায়নি তা দেখুন।

৪. **উৎসে ফিরুন।** শেষ কমান্ডে মেট্রিক থেকে তার পেছনের রেকর্ডে যাওয়া যায়। এই উদাহরণে কিছু অংশের উৎস পাওয়া যায়। কতটুকু পাওয়া গেছে তা দেখে নিন।

## অ্যাপ খুলুন

```sh
uv run --frozen traffictwin demo launch .demo --port 8501
```

একই কম্পিউটারে `http://localhost:8501/` খুলুন। প্রথমে **Start Guided Demo**, তারপর **Start Synthetic Demo** বেছে নিন। সাতটি ধাপে মূল পরিস্থিতি ও তার পরিবর্তন অনুসরণ করুন। পোর্ট ব্যস্ত থাকলে কমান্ড ও ঠিকানা দুটোতেই ৮৫০২ ব্যবহার করুন। সার্ভার থামাতে টার্মিনালে Ctrl+C চাপুন।

কৃত্রিম ডেটার ডেমোটি আলাদাভাবে চলে। অ্যাপ ও ডেটা কীভাবে কাজ করে দেখতে প্রশিক্ষিত মডেল, শহরের সরাসরি তথ্য বা বড় কম্পিউটিং ক্লাস্টার লাগে না।

## নিজের চারটি কাজ ইমপোর্ট করুন

সার্ভার থামিয়ে `traffic-app` ফোল্ডারেই থাকুন। এবার নিজের রানের জন্য আলাদা ডেটাবেস বানাবেন। [ল্যাবের](/comp66060/traffictwin-lab.zip) `export_bundles.py` চারটি পদ্ধতি আবার চালায়, পাঠানোর সময় যোগ করে এবং প্রতিটি পদ্ধতির জন্য একটি ফোল্ডার তৈরি করে। স্টার্টারের কাজ শেষ না হলে প্রথম কমান্ডে `../starter/`-এর জায়গায় `../solution/` দিন।

```sh
uv run --frozen python ../starter/export_bundles.py lab-runs --forward-ms 10
uv run --frozen traffictwin bundle validate lab-runs/per_task
uv run --frozen traffictwin registry init lab.sqlite
uv run --frozen traffictwin bundle import lab-runs/batch --registry lab.sqlite
uv run --frozen traffictwin bundle import lab-runs/per_task --registry lab.sqlite
uv run --frozen traffictwin registry inspect lab.sqlite
uv run --frozen traffictwin compare lab-runs/batch lab-runs/per_task
```

আউটপুটে `may_import: True` দেখুন। ছোট উদাহরণে শুধু কাজের টেবিল আছে। তাই `accepted_with_warnings` দেখাবে। অবকাঠামো, ট্রাফিক ও যাত্রার টেবিল অনুপস্থিত বলে বিস্তৃত বিশ্লেষণের জন্য পর্যাপ্ত তথ্য নেই। তবে কাজের টেবিল দুটি ব্যবহার করা যায়। নতুন রেজিস্ট্রিতে `runs: 2` ও `bundle_imports: 2` দেখার কথা।

`lab-runs/per_task/tasks.csv` খুলুন। `0-0-2` কাজটি মডেলের হিসাবে ০.০৭০ সেকেন্ডে শেষ হয়েছে। মোট সময় ৭০ মিলিসেকেন্ড, সময়সীমা ৬০ মিলিসেকেন্ড। অ্যাপের হিসাবে কাজটি শেষ হয়েছে। আমাদের সময়সীমার হিসাবে এটি দেরি করেছে। ব্যাচ পদ্ধতিতে একই কাজ ফিরিয়ে দেওয়া হয়েছিল, তাই সেখানে শেষ হওয়ার সময় খালি।

| পাঠাতে ১০ মিলিসেকেন্ড লাগলে | FIFO মডেলে শেষ | সময়মতো শেষ |
|---|---|---|
| ব্যাচ | ৪টির মধ্যে ২টি | ৪টির মধ্যে ২টি |
| প্রতিটি কাজ আলাদাভাবে | ৪টির মধ্যে ৪টি | ৪টির মধ্যে ২টি |

`task.completion.rate`-এর পার্থক্য ০.৫। অথচ সময়মতো দুই পদ্ধতিতেই দুটি কাজ শেষ হয়েছে। এখন নির্দিষ্ট সারি দেখিয়ে এই পার্থক্য বুঝিয়ে বলতে পারবেন।

## এক্সপোর্টার বদলে নিন

প্রথমে `task_row` পড়ুন। সেকেন্ড, উপধাপ ও স্লট দিয়ে কাজের আইডি তৈরি হয়। শেষ হওয়ার সময় লিখতে মিলিসেকেন্ডকে সেকেন্ডে বদলানো হয়। কাজ ফিরিয়ে দিলে কোন সার্ভারে চলেছে সেই ঘরটি খালি থাকে। এই মডেলে গৃহীত সব কাজ একসময় শেষ হয় ধরে নিচ্ছি। বাস্তব ডেটায় কাজ শেষ হওয়ার রেকর্ড দরকার।

তারপর `seed.yaml` ও `manifest.yaml` দেখুন। প্রথমটিতে পরীক্ষার বিবরণ আছে। দ্বিতীয়টিতে রানের পরিচয়, টেবিলের একক ও চেকসাম লেখা আছে। দুটি ফাইলই এমন JSON বিন্যাসে লেখা যা অ্যাপের YAML রিডার পড়তে পারে।

নতুন ডেটা নিলে [একই গঠনে আনার ধাপটি](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/src/traffictwin/ingestion/canonicalise.py) অনুসরণ করুন। হার বের করার আগে রেকর্ড মেলান। কোনো মান মাপা না হলে সেটি অনুপস্থিত রাখুন। যেমন শক্তি খরচ না মাপলে ঘরটি বাদ দিন। শূন্য লিখলে বোঝাবে মেপে দেখেছেন কোনো শক্তি খরচ হয়নি।

<details>
<summary>নিজে করে দেখুন</summary>

পঞ্চম পদ্ধতি হিসেবে এমন একটি নিয়ম যোগ করুন যা অন্য সার্ভারে পাঠানোর সময়সহ সবচেয়ে আগে কাজ শেষ হবে কোথায় তা বেছে নেয়। `dispatch.py`-এর সিলেক্টরে কাজের তথ্য ও পাঠানোর সময় দিন। প্রতিটি সার্ভারের জন্য জমা কাজ, নিজের কাজের সময় ও প্রথম সংযোগ ছেড়ে অন্য জায়গায় যাওয়ার খরচ যোগ করুন। সমান হলে নামের ক্রমে বাছুন। কাজ গ্রহণের নিয়ম আগের মতো রাখুন। অন্য সার্ভারে অপেক্ষা ৫ মিলিসেকেন্ড কম কিন্তু পাঠাতে ১০ মিলিসেকেন্ড লাগলে নতুন নিয়মটির প্রথম সংযোগেই থাকার কথা।

</details>
