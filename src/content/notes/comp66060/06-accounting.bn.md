---
subject: COMP66060
chapter: 6
title: "কতটি কাজ সময়মতো শেষ হলো তার হিসাব রাখুন"
language: bn
---

ব্যাচ পদ্ধতিতে গৃহীত কাজের ১০০ শতাংশই সময়মতো শেষ হয়। অথচ অর্ধেক গাড়ি সময়মতো কোনো ফল পায়নি। দুটি কথাই ঠিক। পার্থক্যটি হরে কোন কাজগুলো ধরছেন সেখানে।

`starter/report.py` খুলুন। `summarise(offers, events)` এমনভাবে লিখুন যাতে লগে ভুল থাকলে হিসাব করার আগেই ধরা পড়ে।

## ইনপুটের সঙ্গে লগ মেলান

`python3 dispatch.py` চালিয়ে একটি রেকর্ড দেখুন। প্রতিটি অনুরোধের জন্য ঠিক একটি সিদ্ধান্ত লাগবে। শুধু দুই তালিকার দৈর্ঘ্য মেলালে চলবে না। একটি কাজ হারিয়ে অন্যটি দুবার লেখা হলে সংখ্যাটি একই থাকবে।

`Counter` দিয়ে প্রতিটি অনুরোধ কতবার এসেছে ও কতবার লগে আছে মেলান। `Offer` অবজেক্টে চাবির পাশাপাশি গাড়ির নাম, প্রথম সংযোগ, কাজের সময় ও সময়সীমা আছে। এগুলোর কোনোটি বদলে গেলেও তাই ধরা পড়ে।

এরপর অন্য ঘরগুলো পরীক্ষা করুন। গৃহীত কাজের মোট সময় ও কাজ চলার সার্ভার থাকতে হবে। ফিরিয়ে দেওয়া কাজের ক্ষেত্রে এই দুটি ঘরই খালি থাকবে। খালি ঘরকে শূন্য ধরে নিলে মনে হবে কাজটি সঙ্গে সঙ্গে শেষ হয়ে গেছে।

## দুই ধরনের হিসাব মেলান

ল্যাবে প্রতিটি অনুরোধের জন্য তিনটির একটি সিদ্ধান্ত হয়।

$$N_{\mathrm{offered}} = N_{\mathrm{accepted}} + N_{\mathrm{gate}} + N_{\mathrm{full}}$$

গৃহীত কাজগুলো আবার দুই ভাগে পড়ে। কিছু সময়মতো শেষ হয়, কিছু দেরিতে। অন্য সার্ভারে পাঠানো কাজও এই দুই ভাগের কোনো একটিতে আছে। সেটিকে সিদ্ধান্তের আরেকটি ভাগ হিসেবে যোগ করলে কাজটি দুবার গোনা হবে।

অন্য হিসাবটি মিলিসেকেন্ডে। খালি কিউ থেকে শুরু করে প্রতিটি সিদ্ধান্তের পর `replay` এই সমতা পরীক্ষা করে।

$$W_{\mathrm{reserved}} = W_{\mathrm{served}} + W_{\mathrm{remaining}}$$

প্রতিবার সার্ভার বেছে একসঙ্গে চারটি কাজ নেওয়ার পর মোট ১২০ মিলিসেকেন্ড বরাদ্দ হয়েছে। এখনো সময় এগোয়নি। দুই সার্ভারে বাকি ৬০ মিলিসেকেন্ড করে। কাজের ক্রম ও সময় জানা বলে শেষ হওয়ার সময় হিসাব করতে পারি। বাস্তব গাড়িতে ফল পৌঁছেছে কি না জানতে আলাদা পর্যবেক্ষণ লাগবে।

## ভাগ করার সময় হর বাছুন

| ব্যাচের হিসাব | সংখ্যা |
|---|---:|
| মোট অনুরোধ | ৪ |
| গৃহীত | ২ |
| গেটে ফেরত | ২ |
| জায়গা না থাকায় ফেরত | ০ |
| সময়মতো শেষ | ২ |

গাড়ির দৃষ্টিতে সাফল্যের হার $2/4 = 50\%$। শুধু সার্ভারের গৃহীত কাজ দেখলে হার $2/2 = 100\%$। সিস্টেম তুলনা করতে আমি প্রথমটি ব্যবহার করেছি। কঠিন কাজগুলো ফিরিয়ে দিয়েও দ্বিতীয় হারটি বাড়ানো যায়।

হর শূন্য হলে `None` ফেরত দিন। রিপোর্টে `n/a` দেখাবে। বড় ট্রেসের কোনো সময়খণ্ডে কাজ না থাকলে এটি কাজে লাগে।

<details>
<summary>সম্পূর্ণ summarise ফাংশন দেখুন</summary>

```python
def summarise(offers, events):
    if Counter(job for job in offers) != Counter(e.job for e in events):
        raise ValueError("Each offer needs exactly one event")
    for e in events:
        if e.target not in SITES or e.decision not in {"accepted", "gate", "full"}:
            raise ValueError("Unknown target or admission decision")
        if e.decision == "accepted":
            if e.execution != e.target or e.latency_ms is None:
                raise ValueError("An accepted task needs an execution site and latency")
        elif e.execution is not None or e.latency_ms is not None:
            raise ValueError("Rejected work cannot run or have a completion latency")
    counts = Counter(e.decision for e in events)
    offered, admitted = len(offers), counts["accepted"]
    met = sum(e.on_time for e in events)
    return {
        "offered": offered, "accepted": admitted, "gate": counts["gate"],
        "full": counts["full"], "forwarded": sum(e.forwarded for e in events),
        "on_time": met, "late": admitted - met,
        "per_offer": met / offered if offered else None,
        "per_accepted": met / admitted if admitted else None,
    }
```

`e.on_time` সত্য বা মিথ্যা মান দেয়। যোগ করলে সফল কাজের সংখ্যা পাওয়া যায়। `dispatch.py`-এ মোট সময় খালি থাকলে কাজটি সফল হয় না। ঠিক সময়সীমায় শেষ হলে সফল হয়।

</details>

```sh
python3 -m unittest test_lab.Accounting
python3 run.py --policy batch
python3 run.py --policy batch --no-gate
```

## পরিবর্তনটি ব্যাখ্যা করুন

গেট বন্ধ করলে চারটি কাজই A-তে ঢোকে। শেষ হতে সময় লাগে ৩০, ৬০, ৯০ ও ১২০ মিলিসেকেন্ড। শেষ দুটি কাজ এবার ফিরিয়ে দেওয়ার বদলে দেরিতে শেষ হয়। চারটির মধ্যে সময়মতো শেষ হয় সেই দুটিই। গৃহীত কাজের মধ্যে সাফল্যের হার ১০০ থেকে ৫০ শতাংশে নেমে আসে।

<details>
<summary>একটি কাজ হারিয়ে অন্যটি দুবার লগে এলে কী হবে?</summary>

তখনও চারটি সারি থাকবে। কিন্তু একটি চাবি দুবার আর অন্যটি শূন্যবার দেখা যাবে। `Counter` এই পার্থক্য ধরবে। `test_lab.py`-এর `test_corrupt_logs` টেস্টে উদাহরণটি আছে।

</details>
