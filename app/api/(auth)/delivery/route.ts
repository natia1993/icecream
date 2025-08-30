import { NextResponse } from 'next/server';
import data from '../../../../delivery.json'; // Adjust path as needed

export async function GET() {
  
    return NextResponse.json({ data });
 
}