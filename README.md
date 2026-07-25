# Simple Quiz App

A clean and easy quiz application with everything in one JavaScript file.

## 📁 Files

- `index.html` - Single page with all sections
- `style.css` - All styling
- `app.js` - All JavaScript logic and quiz questions

## 🚀 How to Use

1. Open `index.html` in a browser
2. Click "Start Quiz"
3. Answer 10 questions
4. View results

## 📝 How to Add Questions

Edit `app.js` and add new questions to the `questions` array:

```javascript
{ question: "Your question?", answers: ["Option 1", "Option 2", "Option 3", "Option 4"], correct: 2 }
```

`correct` = index of the correct answer (0-3)

## 🎯 Key JavaScript Concepts Used

- **Variables** - Storing score, current question
- **Arrays** - Questions data
- **Objects** - Question structure
- **Functions** - startQuiz(), showQuestion(), checkAnswer()
- **DOM Manipulation** - Showing/hiding pages, updating content
- **Events** - onclick handlers for buttons
- **Conditionals** - if/else for feedback
- **Loops** - forEach for displaying answers

## ✨ Features

✅ Progress bar
✅ Score tracking
✅ Visual feedback (correct/incorrect)
✅ Performance messages
✅ Responsive design
✅ Easy to customize

That's it! No extra files, no complexity. Just pure JavaScript!
