import { NextResponse } from 'next/server';
import { SanityContentRepository } from '@/infrastructure/repositories/SanityContentRepository';

export async function GET(_request: Request) {
  try {
    const allPackages = await new SanityContentRepository().listPackages();
    // Filter out packages that are quotations as they are handled in separate sections
    const packages = allPackages.filter(pkg => !pkg.isQuotation);

    if (!packages || !Array.isArray(packages)) {
      throw new Error('Invalid packages data');
    }

    const mappedPackages = packages.map(pkg => {
      const mapped: Record<string, unknown> = {
        id: pkg.id,
        name: pkg.name,
        price: pkg.price / 100, // Convert cents to reais
        description: pkg.description,
        features: pkg.features || [],
        shape: pkg.shape || 'hexagon',
        color: pkg.color || 'forest-500',
        duration: pkg.duration || '1 dia',
        maxParticipants: pkg.maxParticipants || 8,
        popular: pkg.popular || false,
        disabled: pkg.disabled || false,
        requiresExperience: pkg.requiresExperience || false,
        minAge: pkg.minAge || 12,
        cancellationPolicy: pkg.cancellationPolicy || '',
      };

      if (pkg.originalPrice !== undefined) {
        mapped.originalPrice = pkg.originalPrice / 100; // Convert cents to reais
      }

      if (pkg.bonus !== undefined) {
        mapped.bonus = pkg.bonus;
      }

      return mapped;
    });

    return NextResponse.json({
      success: true,
      data: mappedPackages,
    });
  } catch (error) {
    console.error('Error serving packages:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch packages' },
      { status: 500 }
    );
  }
}
