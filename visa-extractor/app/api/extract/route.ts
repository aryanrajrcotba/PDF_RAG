
import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
// pdf-parse removed due to compatibility issues

// Use environment variable for API Key
const apiKey = process.env.OPENAI_API_KEY;

const openai = new OpenAI({
    apiKey: apiKey,
});

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        if (!apiKey) {
            return NextResponse.json({ error: 'OpenAI API Key is missing. Please set OPENAI_API_KEY in .env.local' }, { status: 500 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const mimeType = file.type;

        let extractedData = "";
        let isImage = false;

        if (mimeType === 'application/pdf') {
            // Handle PDF: Extract text using pdf2json
            try {
                const PDFParser = require("pdf2json");
                const pdfParser = new PDFParser(null, 1); // 1 = text only

                extractedData = await new Promise((resolve, reject) => {
                    pdfParser.on("pdfParser_dataError", (errData: any) => reject(errData.parserError));
                    pdfParser.on("pdfParser_dataReady", (pdfData: any) => {
                        // Extract raw text content
                        resolve(pdfParser.getRawTextContent());
                    });
                    pdfParser.parseBuffer(buffer);
                });

                // Truncate
                extractedData = extractedData.slice(0, 50000);
            } catch (pdfError) {
                console.error("PDF Parsing Error:", pdfError);
                return NextResponse.json({ error: 'Failed to parse PDF file.' }, { status: 400 });
            }
        } else if (mimeType.startsWith('image/')) {
            // Handle Image
            isImage = true;
            // Convert buffer to base64
            extractedData = `data:${mimeType};base64,${buffer.toString('base64')}`;
        } else {
            return NextResponse.json({ error: 'Unsupported file type. Please upload Image or PDF.' }, { status: 400 });
        }

        const systemPrompt = `
      You are an expert document extraction AI.
      Analyze the provided document (text or image).
      1. Identify if it is a 'Visa', 'Ticket' (Flight/Train/Bus), or 'Other'.
      2. Extract all relevant details such as Name, Dates, Numbers, Locations, PNR, Visa Type, etc.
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

        let messages: any[] = [
            { role: "system", content: systemPrompt }
        ];

        if (isImage) {
            messages.push({
                role: "user",
                content: [
                    { type: "text", text: "Extract details from this image." },
                    {
                        type: "image_url",
                        image_url: {
                            url: extractedData, // Base64 data URL
                            detail: "high"
                        }
                    }
                ]
            });
        } else {
            // Text content (PDF)
            messages.push({
                role: "user",
                content: `Extract details from this text content:\n\n${extractedData}`
            });
        }

        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: messages,
            temperature: 0,
            response_format: { type: "json_object" } // Force JSON mode
        });

        const content = response.choices[0].message.content;

        if (!content) {
            throw new Error("No content received from OpenAI");
        }

        const jsonResponse = JSON.parse(content);
        return NextResponse.json(jsonResponse);

    } catch (error: any) {
        console.error('Error processing file:', error);

        if (error.status === 401) {
            return NextResponse.json({ error: 'Invalid OpenAI API Key.' }, { status: 401 });
        }
        if (error.status === 429) {
            return NextResponse.json({ error: 'Rate limit exceeded (OpenAI).' }, { status: 429 });
        }

        return NextResponse.json({ error: 'Internal Server Error', details: String(error) }, { status: 500 });
    }
}
