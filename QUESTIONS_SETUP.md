# Questions Setup Guide

## ✅ Questions Successfully Parsed

**37 questions** have been extracted from the Word document and saved to `questions.json`.

## How to Load Questions into the App

### Method 1: Using Admin Panel (Recommended)

1. Go to **Admin Panel**: http://localhost:3000/admin
2. Login with credentials:
   - Username: `RK`
   - Password: `RKCON@`
3. Click the **"Load from File"** button (green button)
4. The questions will be automatically loaded from `questions.json`
5. Click **"Save Questions"** to store them in the app

### Method 2: Manual JSON Upload

1. Open `questions.json` file
2. Copy all the content
3. Go to Admin Panel
4. Paste the JSON into the textarea
5. Click **"Save Questions"**

## Question Format

Each question follows this structure:
```json
{
  "id": "q-1",
  "question": "The primary function of the testes is to:",
  "options": [
    "Secrete seminal fluid",
    "Produce sperm and testosterone",
    "Store sperm",
    "Transport sperm"
  ],
  "correctAnswer": 1
}
```

## Scoring System

The app automatically saves:
- ✅ Each user's selected answer for every question
- ✅ Whether each answer is correct or wrong
- ✅ Total score (correct/wrong)
- ✅ Time taken
- ✅ Session ID for tracking

All answers are stored in the `QuizResult` object with:
- `questionId`: The ID of the question
- `selectedAnswer`: The option index the user selected (0-3)
- `isCorrect`: Boolean indicating if the answer was correct

## Re-parsing Questions

If you need to update questions from the Word document:

```bash
node scripts/parse-questions.js
```

This will regenerate `questions.json` with the latest questions from the Word document.

## File Locations

- **Source Document**: `Quiz questions Reproductive male female.docx`
- **Parsed Questions**: `questions.json`
- **Parser Script**: `scripts/parse-questions.js`
