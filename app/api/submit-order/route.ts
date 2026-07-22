import { NextResponse } from 'next/server';
import { google } from 'googleapis';

// These should be in .env.local
// GOOGLE_SERVICE_ACCOUNT_EMAIL=...
// GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
// GOOGLE_SPREADSHEET_ID=...

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { products, totalPrice, name, email, phone, bloodSendingMethod, details } = body;

    // Optional: Log it so the user can verify it works even without credentials
    console.log('Received order:', body);

    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;

    // If credentials aren't set up yet, return success so the UI works in demo mode.
    if (!clientEmail || !privateKey || !spreadsheetId) {
      console.warn('Google Sheets credentials are not set up. Bypassing sheet insertion.');
      return NextResponse.json({ success: true, message: 'Saved (mock)' }, { status: 200 });
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Generate today's date for the sheet name
    const dateStr = new Date().toISOString().split('T')[0];
    const sheetTitle = `Orders_${dateStr}`;

    // 1. Check if the sheet exists
    const spreadsheet = await sheets.spreadsheets.get({
      spreadsheetId,
    });

    const sheetExists = spreadsheet.data.sheets?.some(
      (sheet) => sheet.properties?.title === sheetTitle
    );

    // 2. If it doesn't exist, create it with headers
    if (!sheetExists) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
          requests: [
            {
              addSheet: {
                properties: {
                  title: sheetTitle,
                },
              },
            },
          ],
        },
      });

      // Add Headers
      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: `${sheetTitle}!A1:H1`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [
            ['Timestamp', 'Products', 'Total Price', 'Name', 'Email', 'Phone', 'Blood Sending', 'Details'],
          ],
        },
      });
    }

    // 3. Append the order data
    const timestamp = new Date().toISOString();
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetTitle}!A:H`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [
            timestamp,
            products,
            totalPrice,
            name,
            email,
            phone,
            bloodSendingMethod || 'N/A',
            details || 'N/A',
          ],
        ],
      },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error submitting to Google Sheets:', error);
    return NextResponse.json({ error: 'Failed to process order' }, { status: 500 });
  }
}
