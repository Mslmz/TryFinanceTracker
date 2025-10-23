import { NextRequest, NextResponse } from 'next/server';
import { analyzeReceipt } from '@/lib/openai/client';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, userId, imageUrl } = await request.json();

    if (!imageBase64 || !userId) {
      return NextResponse.json(
        { error: 'Image and userId are required' },
        { status: 400 }
      );
    }

    // Verify user is authenticated
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user || user.id !== userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Analyze receipt with OpenAI
    const analysis = await analyzeReceipt(imageBase64);

    // Save to database
    const { data: transaction, error } = await supabase
      .from('transactions')
      .insert({
        user_id: userId,
        date: analysis.date,
        amount: analysis.amount,
        category: analysis.category,
        merchant: analysis.merchant,
        description: analysis.description,
        image_url: imageUrl,
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to save transaction' },
        { status: 500 }
      );
    }

    return NextResponse.json(transaction);
  } catch (error: any) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: error.message || 'Analysis failed' },
      { status: 500 }
    );
  }
}
