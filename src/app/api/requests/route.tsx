import { NextRequest, NextResponse } from 'next/server';
import { connectDB, Request } from '@/lib/db';

export async function GET(req: NextRequest) {
  await connectDB();
  const userId = req.nextUrl.searchParams.get('userId');
  const query = userId ? { userId } : {};
  const requests = await Request.find(query).sort({ createdAt: -1 });
  return NextResponse.json(requests);
}

export async function POST(req: NextRequest) {
  await connectDB();
  const data = await req.json();
  const request = await Request.create(data);
  return NextResponse.json(request);
}

export async function PUT(req: NextRequest) {
  await connectDB();
  const { id, status, collectorId, eta } = await req.json();
  const update: any = { status };
  if (collectorId) update.collectorId = collectorId;
  if (eta) update.eta = eta;
  const request = await Request.findByIdAndUpdate(id, update, { new: true });
  return NextResponse.json(request);
}