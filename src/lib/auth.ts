import { prisma } from './prisma';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

/**
 * Check if a user is an admin
 */
export async function isAdmin(email: string): Promise<boolean> {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { role: true },
    });

    return user?.role === 'admin';
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
}

/**
 * Check if a user's email is verified
 */
export async function isEmailVerified(email: string): Promise<boolean> {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { emailVerified: true },
    });

    // emailVerified is now a DateTime - return true if it's not null
    return user?.emailVerified !== null && user?.emailVerified !== undefined;
  } catch (error) {
    console.error('Error checking email verification:', error);
    return false;
  }
}

/**
 * Generate a verification token
 */
export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Hash a password
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

/**
 * Compare password with hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      role: true,
      emailVerified: true,
      createdAt: true,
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
}
