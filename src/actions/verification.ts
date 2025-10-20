'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export interface VerificationFormData {
  userId: string; // Will be passed from logged-in user
  artistName: string;
  contentType: string;
  topics: string[];
  portfolioLinks: string[];
  contentExamples: string[];
  aiUsageDescription: string;
  aiTools: string[];
  realName: string;
  verificationProof: string;
}

export async function submitVerificationRequest(formData: VerificationFormData) {
  try {
    // Validate required fields
    if (!formData.userId) {
      return {
        success: false,
        error: 'You must be logged in to submit a verification request',
      };
    }

    if (!formData.artistName || !formData.contentType || !formData.realName) {
      return {
        success: false,
        error: 'Missing required fields',
      };
    }

    // Check if user exists and is a member
    const user = await prisma.user.findUnique({
      where: { id: formData.userId },
      include: { verificationRequest: true },
    });

    if (!user) {
      return {
        success: false,
        error: 'User not found',
      };
    }

    if (!user.emailVerified) {
      return {
        success: false,
        error: 'Please verify your email before submitting a verification request',
      };
    }

    // User must be a member (signed manifest) to request verification
    if (user.role !== 'member' && user.role !== 'admin') {
      return {
        success: false,
        error: 'You must sign the HOC Manifest first to request verification',
      };
    }

    // Check if user already has a verification request
    if (user.verificationRequest) {
      return {
        success: false,
        error: 'You have already submitted a verification request',
      };
    }

    // Create verification request
    const verificationRequest = await prisma.verificationRequest.create({
      data: {
        userId: formData.userId,
        artistName: formData.artistName,
        contentType: formData.contentType,
        topics: JSON.stringify(formData.topics),
        portfolioLinks: JSON.stringify(formData.portfolioLinks.filter(link => link.trim() !== '')),
        contentExamples: JSON.stringify(formData.contentExamples.filter(example => example.trim() !== '')),
        aiUsageDescription: formData.aiUsageDescription || null,
        aiTools: JSON.stringify(formData.aiTools.filter(tool => tool.trim() !== '')),
        realName: formData.realName,
        verificationProof: formData.verificationProof || null,
        status: 'PENDING',
        badgeId: null,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        subscriptionStatus: null,
      },
    });

    revalidatePath('/dashboard');

    return {
      success: true,
      verificationRequestId: verificationRequest.id,
      message: 'Verification request submitted successfully! We will review it within 1-2 days.',
    };
  } catch (error) {
    console.error('Error submitting verification request:', error);
    return {
      success: false,
      error: 'Failed to submit verification request. Please try again.',
    };
  }
}

export async function getVerificationRequestByUserId(userId: string) {
  try {
    const verificationRequest = await prisma.verificationRequest.findUnique({
      where: { userId },
      select: {
        id: true,
        artistName: true,
        contentType: true,
        status: true,
        badgeId: true,
        subscriptionStatus: true,
        createdAt: true,
        reviewedAt: true,
      },
    });

    if (!verificationRequest) {
      return {
        success: false,
        error: 'No verification request found',
      };
    }

    return {
      success: true,
      verificationRequest,
    };
  } catch (error) {
    console.error('Error fetching verification request:', error);
    return {
      success: false,
      error: 'Failed to fetch verification request status',
    };
  }
}
