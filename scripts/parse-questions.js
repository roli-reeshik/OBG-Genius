const mammoth = require("mammoth");
const fs = require("fs");
const path = require("path");

async function parseQuestions() {
  try {
    const docxPath = path.join(__dirname, "..", "Quiz questions Reproductive male female.docx");
    
    console.log("Reading Word document...");
    const result = await mammoth.extractRawText({ path: docxPath });
    const text = result.value;
    
    console.log("Parsing questions...");
    
    // Split by lines and process
    const lines = text.split("\n").map(line => line.trim()).filter(line => line.length > 0);
    
    const questions = [];
    let currentQuestion = null;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Skip header lines
      if (line.match(/^(Unit|Male Female|Quiz Competition|Multiple Choice|Male Reproductive|Female Reproductive)/i)) {
        continue;
      }
      
      // Check if line contains "Answer:" or "Correct Answer:"
      const answerMatch = line.match(/(?:Correct\s+)?Answer:\s*([A-Da-d])/i);
      if (answerMatch && currentQuestion) {
        const answerLetter = answerMatch[1].toUpperCase();
        const answerIndex = answerLetter.charCodeAt(0) - 65; // A=0, B=1, C=2, D=3
        currentQuestion.correctAnswer = answerIndex;
        questions.push(currentQuestion);
        currentQuestion = null;
        continue;
      }
      
      // Check if line contains question with options (has A., B., C., D. pattern)
      // Pattern: Question text followed by A.Option1B.Option2C.Option3D.Option4
      const optionPattern = /([A-Da-d])\.\s*/g;
      const optionMatches = [...line.matchAll(optionPattern)];
      
      if (optionMatches.length >= 4) {
        // Find where the question ends and options begin
        const firstOptionIndex = optionMatches[0].index;
        const questionText = line.substring(0, firstOptionIndex).trim();
        
        // Extract options
        const options = [];
        for (let j = 0; j < optionMatches.length; j++) {
          const startIndex = optionMatches[j].index + optionMatches[j][0].length;
          const endIndex = j < optionMatches.length - 1 
            ? optionMatches[j + 1].index 
            : line.length;
          const optionText = line.substring(startIndex, endIndex).trim();
          options.push(optionText);
        }
        
        // Ensure we have exactly 4 options
        if (options.length >= 4) {
          currentQuestion = {
            id: `q-${questions.length + 1}`,
            question: questionText,
            options: options.slice(0, 4), // Take only first 4
            correctAnswer: -1 // Will be set from next line
          };
        }
      }
    }
    
    // Filter out questions without correct answers
    const validQuestions = questions.filter(q => 
      q.correctAnswer >= 0 && 
      q.correctAnswer <= 3 && 
      q.options.length === 4 &&
      q.question.length > 0
    );
    
    console.log(`\nParsed ${validQuestions.length} questions successfully!`);
    
    if (validQuestions.length === 0) {
      console.log("\n⚠️  No questions found. Check the document format.");
      return [];
    }
    
    // Save to JSON file
    const outputPath = path.join(__dirname, "..", "questions.json");
    fs.writeFileSync(outputPath, JSON.stringify(validQuestions, null, 2));
    console.log(`\nQuestions saved to: ${outputPath}`);
    
    // Preview first 5 questions
    console.log("\n=== First 5 questions preview ===");
    validQuestions.slice(0, 5).forEach((q, i) => {
      console.log(`\n${i + 1}. ${q.question}`);
      q.options.forEach((opt, idx) => {
        const marker = idx === q.correctAnswer ? "✓" : " ";
        const letter = String.fromCharCode(65 + idx);
        console.log(`   ${marker} ${letter}. ${opt}`);
      });
    });
    
    console.log(`\n... and ${validQuestions.length - 5} more questions`);
    
    return validQuestions;
  } catch (error) {
    console.error("Error parsing questions:", error);
    throw error;
  }
}

// Run if called directly
if (require.main === module) {
  parseQuestions()
    .then(() => {
      console.log("\n✅ Done!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Failed:", error);
      process.exit(1);
    });
}

module.exports = { parseQuestions };
