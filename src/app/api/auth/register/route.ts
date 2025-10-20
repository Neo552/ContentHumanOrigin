import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { generateVerificationToken } from '@/lib/auth';
import { sendEmail, generateVerificationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email, password, autoVerify } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate verification token if not auto-verifying
    const verificationToken = autoVerify ? null : generateVerificationToken();

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        // Auto-verify for join flow registrations, otherwise require email verification
        emailVerified: autoVerify ? new Date() : null,
        verificationToken,
        // role defaults to 'registered' in schema
      },
    });

    // Send verification email if not auto-verified
    if (!autoVerify && verificationToken) {
      const { subject, html } = generateVerificationEmail(
        email,
        verificationToken,
        'en' // TODO: Get from request or default
      );

      await sendEmail({
        to: email,
        subject,
        html,
      });
    }

    // Return user data (without password)
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        emailVerified: user.emailVerified,
      },
      message: autoVerify
        ? 'Account created successfully!'
        : 'Account created! Please check your email to verify your account.',
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create account' },
      { status: 500 }
    );
  }
}
