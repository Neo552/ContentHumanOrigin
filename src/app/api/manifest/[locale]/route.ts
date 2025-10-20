import { NextRequest, NextResponse } from 'next/server';
import { getMarkdownContent } from '@/lib/markdown';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ locale: string }> }
) {
  try {
    const { locale } = await params;

    // Validate locale
    if (!['de', 'en'].includes(locale)) {
      return NextResponse.json(
        { success: false, error: 'Invalid locale' },
        { status: 400 }
      );
    }

    // Get manifest content
    const { content, frontmatter } = await getMarkdownContent('manifest', locale);

    return NextResponse.json({
      success: true,
      content,
      frontmatter,
    });
  } catch (error) {
    console.error('Error loading manifest:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to load manifest' },
      { status: 500 }
    );
  }
}
