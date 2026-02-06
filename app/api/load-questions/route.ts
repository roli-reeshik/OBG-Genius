import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const questionsPath = path.join(process.cwd(), "questions.json");
    
    if (!fs.existsSync(questionsPath)) {
      return NextResponse.json(
        { error: "Questions file not found. Please run the parser script first." },
        { status: 404 }
      );
    }
    
    const questionsData = fs.readFileSync(questionsPath, "utf-8");
    const questions = JSON.parse(questionsData);
    
    return NextResponse.json({ 
      success: true, 
      count: questions.length,
      questions 
    });
  } catch (error) {
    console.error("Error loading questions:", error);
    return NextResponse.json(
      { error: "Failed to load questions" },
      { status: 500 }
    );
  }
}
