'use server';

import { prisma } from '@/lib/prisma';
import { hashPassword, verifyPassword, generateVerificationToken } from '@/lib/auth';
import { sendEmail, generateVerificationEmail } from '@/lib/email';

export interface RegisterData {
  email: string;
  password: string;
}

export async function registerUser(data: RegisterData) {
  try {
    // Validate
    if (!data.email || !data.password) {
      return {
        success: false,
        error: 'Email and password are required',
      };
    }

    if (data.password.length < 8) {
      return {
        success: false,
        error: 'Password must be at least 8 characters',
      };
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      return {
        success: false,
        error: 'An account with this email already exists',
      };
    }

    // Hash password and generate token
    const hashedPassword = await hashPassword(data.password);
    const verificationToken = generateVerificationToken();

    // Create user
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        emailVerified: null, // Will be set to Date when verified
        verificationToken,
        role: 'registered',
      },
    });

    // Send verification email
    const { subject, html } = generateVerificationEmail(
      data.email,
      verificationToken,
      'de' // TODO: Get from locale
    );

    await sendEmail({
      to: data.email,
      subject,
      html,
    });

    return {
      success: true,
      message: 'Account created! Please check your email to verify your account.',
      userId: user.id,
    };
  } catch (error) {
    console.error('Error registering user:', error);
    return {
      success: false,
      error: 'Failed to create account. Please try again.',
    };
  }
}

export async function verifyEmail(token: string) {
  try {
    const user = await prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) {
      return {
        success: false,
        error: 'Invalid or expired verification link',
      };
    }

    // Update user as verified
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: new Date(), // Set verification timestamp
        verificationToken: null,
      },
    });

    return {
      success: true,
      message: 'Email verified successfully! You can now log in.',
      email: user.email,
    };
  } catch (error) {
    console.error('Error verifying email:', error);
    return {
      success: false,
      error: 'Failed to verify email',
    };
  }
}

export async function loginUser(email: string, password: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        verificationRequest: {
          select: {
            id: true,
            status: true,
            badgeId: true,
            subscriptionStatus: true,
          },
        },
      },
    });

    if (!user) {
      return {
        success: false,
        error: 'Invalid email or password',
      };
    }

    const isValidPassword = await verifyPassword(password, user.password);

    if (!isValidPassword) {
      return {
        success: false,
        error: 'Invalid email or password',
      };
    }

    if (!user.emailVerified) {
      return {
        success: false,
        error: 'Please verify your email before logging in',
      };
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        emailVerified: user.emailVerified,
        verificationRequest: user.verificationRequest,
      },
    };
  } catch (error) {
    console.error('Error logging in:', error);
    return {
      success: false,
      error: 'Failed to log in',
    };
  }
}

export async function resendVerificationEmail(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return {
        success: false,
        error: 'User not found',
      };
    }

    if (user.emailVerified) {
      return {
        success: false,
        error: 'Email already verified',
      };
    }

    // Generate new token
    const verificationToken = generateVerificationToken();

    await prisma.user.update({
      where: { email },
      data: { verificationToken },
    });

    // Send email
    const { subject, html } = generateVerificationEmail(email, verificationToken, 'de');

    await sendEmail({
      to: email,
      subject,
      html,
    });

    return {
      success: true,
      message: 'Verification email sent!',
    };
  } catch (error) {
    console.error('Error resending verification:', error);
    return {
      success: false,
      error: 'Failed to resend verification email',
    };
  }
}
