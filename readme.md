# Singlish to Sinhala Transliteration Testing - IT3040 Assignment 1

## Overview
මෙම ව්‍යාපෘතිය මගින් Swift Translator මෘදුකාංගයේ සිංහල පරිවර්තන හැකියාව පරීක්ෂා කිරීම සඳහා Playwright ස්වයංක්‍රීය පරීක්ෂණ 35ක් සිදු කර ඇත.
- 24 Positive Functional Tests (සාර්ථක පරිවර්තන)
- 10 Negative Functional Tests (පද්ධතියේ දුර්වලතා හඳුනා ගැනීම)
- 1 UI Test (Real-time updates පරීක්ෂා කිරීම)

## Setup Instructions
1. Node.js ස්ථාපනය කර ඇති බව තහවුරු කරගන්න.
2. ව්‍යාපෘතිය ඇති ෆෝල්ඩරය තුළ terminal එක විවෘත කර `npm install` විධානය ලබා දෙන්න.
3. `npx playwright install` මගින් අවශ්‍ය browsers ස්ථාපනය කරගන්න.

## Running Tests
සියලුම පරීක්ෂණ එකින් එක නැරඹීමට පහත විධානය භාවිතා කරන්න:
```bash
npx playwright test --headed --workers=1