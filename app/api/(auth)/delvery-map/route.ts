
import { NextResponse } from 'next/server';
import delivery from "../../../../map.json"

// ასე ქმნი ასლს, რომელსაც უკვე შეგიძლია შეცვლა

export async function GET() {
  
    return NextResponse.json({ delivery });
  
 
}