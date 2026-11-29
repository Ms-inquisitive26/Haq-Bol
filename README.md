[README.md](https://github.com/user-attachments/files/35572660/README.md)
# Haq Bol

Voice-first assistant that tells rural Indians which government welfare schemes they likely qualify for. A person speaks in Telugu, Hindi or English, and hears back which schemes fit, which documents to carry and where to apply.

## Run it

No install, no build, no API keys. Open `index.html` in **Chrome or Edge** (voice input needs the browser’s speech recognition).

```
python3 -m http.server 8000   # then open http://localhost:8000
```

Deploy free with GitHub Pages: Settings → Pages → deploy from the `main` branch.

## How it works

1. Choose a language (Telugu, Hindi, English).
2. Tap the microphone and speak freely, for example “I am 58, my husband passed away, I have no land.”
3. The app extracts age, gender, family situation, work, land and ration card from the speech, and asks at most three short follow-up questions for what is missing.
4. It reads back what it understood and asks “Is this correct?” before matching.
5. It speaks the top three schemes and shows a card for each with the reason, documents and where to apply, plus a “send to family” WhatsApp link.

“Try a sample” runs the flow without a microphone, which is handy for demos.

## Handling noise, accents and mixed languages

- Unclear or empty speech: asks the user to try again; after two failures it switches to tap-only mode.
- Mixed languages: keyword matching works across Telugu, Hindi and English words in one sentence.
- Misheard facts: always read back and confirmed before matching; “No” restarts the questions.
- Emergencies: shows a “call 108” banner. Out-of-scope requests (loans, court, police) get a polite redirect.
- No voice installed for a language: text is shown instead.

## Privacy

No Aadhaar, OTP, bank or phone details are asked for. Nothing is stored. Speech recognition is performed by the browser’s own service.

## Limits

- Scheme rules in `index.html` (`SC` and `match()`) are simplified and illustrative. Eligibility, amounts and offices vary by state.
- Marathi is not included yet. Adding a language means adding one more entry to each text table.
- Telugu and Hindi voice quality depends on the browser and phone.
