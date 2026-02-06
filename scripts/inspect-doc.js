const mammoth = require("mammoth");
const fs = require("fs");
const path = require("path");

async function inspectDocument() {
  try {
    const docxPath = path.join(__dirname, "..", "Quiz questions Reproductive male female.docx");
    
    console.log("Reading Word document...");
    const result = await mammoth.extractRawText({ path: docxPath });
    const text = result.value;
    
    // Save raw text for inspection
    fs.writeFileSync(path.join(__dirname, "..", "raw-text.txt"), text);
    console.log("Raw text saved to raw-text.txt");
    
    // Show first 2000 characters
    console.log("\n=== First 2000 characters ===");
    console.log(text.substring(0, 2000));
    
    // Count lines
    const lines = text.split("\n");
    console.log(`\nTotal lines: ${lines.length}`);
    console.log("\n=== First 50 lines ===");
    lines.slice(0, 50).forEach((line, i) => {
      if (line.trim()) {
        console.log(`${i + 1}: ${line}`);
      }
    });
    
  } catch (error) {
    console.error("Error:", error);
  }
}

inspectDocument();
