'use server';

import { prisma } from '@/lib/prisma';

export interface CreatorData {
  id: string;
  artistName: string;
  contentType: string;
  topics: string[];
  portfolioLinks: string[];
  aiUsageDescription: string | null;
  aiTools: string[];
  createdAt: Date;
}

export async function getApprovedCreators() {
  try {
    const verificationRequests = await prisma.verificationRequest.findMany({
      where: {
        status: 'APPROVED',
      },
      select: {
        id: true,
        artistName: true,
        contentType: true,
        topics: true,
        portfolioLinks: true,
        aiUsageDescription: true,
        aiTools: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Parse JSON strings into arrays
    const creators: CreatorData[] = verificationRequests.map(app => ({
      id: app.id,
      artistName: app.artistName,
      contentType: app.contentType,
      topics: JSON.parse(app.topics) as string[],
      portfolioLinks: JSON.parse(app.portfolioLinks) as string[],
      aiUsageDescription: app.aiUsageDescription,
      aiTools: JSON.parse(app.aiTools) as string[],
      createdAt: app.createdAt,
    }));

    return {
      success: true,
      creators,
    };
  } catch (error) {
    console.error('Error fetching creators:', error);
    return {
      success: false,
      creators: [],
      error: 'Failed to fetch creators',
    };
  }
}
