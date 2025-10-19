'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export interface ApplicationFormData {
  artistName: string;
  contentType: string;
  topics: string[];
  portfolioLinks: string[];
  contentExamples: string[];
  aiUsageDescription: string;
  aiTools: string[];
  realName: string;
  verificationProof: string;
  manifestAccepted: boolean;
}

export async function submitApplication(formData: ApplicationFormData) {
  try {
    // TODO: Get userId from session/auth
    // For now, we'll create a temporary user
    const userId = 'temp-user-' + Date.now();

    // Validate required fields
    if (!formData.artistName || !formData.contentType || !formData.realName) {
      return {
        success: false,
        error: 'Missing required fields',
      };
    }

    if (!formData.manifestAccepted) {
      return {
        success: false,
        error: 'You must accept the CHO Manifest',
      };
    }

    // Check if user already has an application
    const existingApplication = await prisma.application.findUnique({
      where: { userId },
    });

    if (existingApplication) {
      return {
        success: false,
        error: 'You have already submitted an application',
      };
    }

    // Create application
    const application = await prisma.application.create({
      data: {
        userId,
        artistName: formData.artistName,
        contentType: formData.contentType,
        topics: JSON.stringify(formData.topics),
        portfolioLinks: JSON.stringify(formData.portfolioLinks.filter(link => link.trim() !== '')),
        contentExamples: JSON.stringify(formData.contentExamples.filter(example => example.trim() !== '')),
        aiUsageDescription: formData.aiUsageDescription || null,
        aiTools: JSON.stringify(formData.aiTools.filter(tool => tool.trim() !== '')),
        realName: formData.realName,
        verificationProof: formData.verificationProof || null,
        manifestAccepted: formData.manifestAccepted,
        manifestAcceptedAt: new Date(),
        status: 'PENDING',
      },
    });

    // Revalidate any pages that show application data
    revalidatePath('/dashboard');

    return {
      success: true,
      applicationId: application.id,
      message: 'Application submitted successfully! We will review it within 1-2 days.',
    };
  } catch (error) {
    console.error('Error submitting application:', error);
    return {
      success: false,
      error: 'Failed to submit application. Please try again.',
    };
  }
}

export async function getApplicationStatus(userId: string) {
  try {
    const application = await prisma.application.findUnique({
      where: { userId },
      select: {
        id: true,
        status: true,
        createdAt: true,
        reviewedAt: true,
        artistName: true,
      },
    });

    if (!application) {
      return {
        success: false,
        error: 'No application found',
      };
    }

    return {
      success: true,
      application,
    };
  } catch (error) {
    console.error('Error fetching application:', error);
    return {
      success: false,
      error: 'Failed to fetch application status',
    };
  }
}
