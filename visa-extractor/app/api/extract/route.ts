
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const GEN_AI_KEY = "AIzaSyA2rdFqcvf25Uel8sAo6H--CJeZqtOZPYY"; // As requested by user
const genAI = new GoogleGenerativeAI(GEN_AI_KEY);

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const mimeType = file.type;

        // Initialize Gemini model
        // User requested gemini-2.0-flash in the initial prompt.
        // The previous error indicated gemini-1.5-flash was not found (404).
        // Switching to gemini-2.0-flash.
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `
      Analyze this uploaded document (Image or PDF).
      1. Identify if it is a 'Visa', 'Ticket' (Flight/Train/Bus), or 'Other'.
      2. Extract all relevant available details.
         - For Visa: Name, Passport Number, Visa Type, Country, valid from/to dates, etc.
         - For Ticket: Passenger Name, Flight/Transport Number, Date, Time, From, To, Seat, Class, PNR, etc.
      3. Return the result in strictly valid JSON format with the following structure:
      {
        "documentType": "Visa" | "Ticket" | "Other",
        "details": {
           // key-value pairs of extracted data
        },
        "summary": "A brief 1-sentence summary of the document."
      }
      Do not include markdown formatting (like \`\`\`json) in the response, strictly raw JSON.
    `;

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: buffer.toString('base64'),
                    mimeType: mimeType,
                },
            },
        ]);

        const response = await result.response;
        const text = response.text();

        // Clean up markdown if present
        const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        let jsonResponse;
        try {
            jsonResponse = JSON.parse(cleanedText);
        } catch (e) {
            console.error("Failed to parse JSON:", text);
            return NextResponse.json({ error: 'Failed to parse extracted data', raw: text }, { status: 500 });
        }

        return NextResponse.json(jsonResponse);

    } catch (error: any) {
        console.error('Error processing file:', error);

        // specific handling for 429/Quota errors
        if (error.status === 429 || error.message?.includes('429') || error.message?.includes('Quota')) {
            return NextResponse.json(
                { error: 'Rate limit exceeded. Please wait a moment and try again.' },
                { status: 429 }
            );
        }

        return NextResponse.json({ error: 'Internal Server Error', details: String(error) }, { status: 500 });
    }
}
