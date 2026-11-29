[README.md](https://github.com/user-attachments/files/35573710/README.md)
# Haq Bol

Voice-first assistant that tells rural Indians which government welfare schemes they likely qualify for. A person speaks in Telugu, Hindi or English, and hears back which schemes fit, which documents to carry and where to apply.

## Start it with one command

```
docker compose up --build
```

Then open **http://localhost:3000** (use `localhost`, because browsers only allow the microphone on localhost or https). Use Chrome or Edge for voice input. Stop with `Ctrl+C`.

- No secret keys are needed. The app starts and works without a `.env` file.
- To change the port, copy `.env.example` to `.env` and edit `PORT`.
- Without Docker: open `index.html` in Chrome, or run `python3 -m http.server 3000`.

## Files

| File | Purpose |
|---|---|
| `index.html`, `style.css` | Screen and styling |
| `app.js` | Speech input and output, fact extraction, scheme matching, screens |
| `data.js` | Telugu, Hindi and English text, questions, scheme rulebook |
| `numbers.js` | Understands ages spoken as words, such as “యాభై ఎనిమిది” or “fifty eight” |
| `Dockerfile`, `docker-compose.yml` | Serves the app on port 3000 |

## How it works

1. Choose a language (Telugu, Hindi, English).
2. Tap the microphone and speak freely, for example “I am 58, my husband passed away, I have no land.”
3. The app extracts age, gender, family situation, work, land and ration card, and asks at most three short follow-up questions for what is missing.
4. It reads back what it understood and asks “Is this correct?” before matching.
5. It speaks the top three schemes and shows a card for each with the reason, documents and where to apply, plus a “send to family” WhatsApp link.

“Try a sample” runs the flow without a microphone.

## Noise, accents and mixed languages

- Unclear or empty speech: asks the user to try again; after two failures it switches to tap-only mode.
- Mixed languages: keyword matching works across Telugu, Hindi and English words in one sentence.
- Misheard facts: always read back and confirmed before matching; “No” restarts the questions.
- Emergencies show a “call 108” banner. Out-of-scope requests (loans, court, police) get a polite redirect.

## Dependencies and what happens if they fail

- Browser speech recognition (Chrome or Edge). If missing or failing, the app switches to tap-only mode.
- Browser text-to-speech. If a device has no voice for the language, an online voice is used; if that stops working, all answers still appear as text.
- No paid APIs, no AI model calls and no secret keys, so there is no usage cost.

## Limits

- Scheme rules in `data.js` and `match()` in `app.js` are simplified and illustrative. Eligibility, amounts and offices vary by state.
- Marathi is not included yet. Adding a language means adding one more entry to each text table.
