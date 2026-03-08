import { NextResponse } from 'next/server';
import { DataService } from '../../../lib/dataService';

export async function GET() {
  try {
    const data = await DataService.getSalesData();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch sales data' }, { status: 500 });
  }
}
