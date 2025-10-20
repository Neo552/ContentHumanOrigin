import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Get user
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Check if user already signed
    if (user.manifestSignedAt) {
      return NextResponse.json(
        { success: false, error: 'You have already signed the manifest' },
        { status: 400 }
      );
    }

    // Check if user is registered
    if (user.role !== 'registered') {
      return NextResponse.json(
        { success: false, error: 'Only registered users can sign the manifest' },
        { status: 400 }
      );
    }

    // Update user to member role
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        role: 'member',
        manifestSignedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        role: updatedUser.role,
        manifestSignedAt: updatedUser.manifestSignedAt,
      },
      message: 'Manifest signed successfully! You are now a HOC Member.',
    });
  } catch (error) {
    console.error('Sign manifest error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to sign manifest' },
      { status: 500 }
    );
  }
}
