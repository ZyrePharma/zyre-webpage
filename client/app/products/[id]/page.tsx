import { notFound } from 'next/navigation';
import { getStrapiCollection, getImageUrl } from '../../../lib/strapi';
import ProductDetailClient from './ProductDetailClient';

// Strapi component interfaces
interface PharmaceuticalDetail {
    label: string;
    description: string;
    order?: number;
}

interface Distributor {
    name?: string;
    address?: string;
    email?: string;
    contact?: string;
    logo?: {
        url: string;
    };
}

// Strapi Product interface matching the schema
interface StrapiProduct {
    documentId: string;
    slug?: string;
    brandName: string;
    genericName: string;
    category: string;
    size?: string;
    images?: Array<{
        url: string;
    }>;
    fdaId?: string;
    price?: number;
    featured?: boolean;
    productDetails?: PharmaceuticalDetail[];
    Distributor?: Distributor;
}

// Product interface for the client component
export interface Product {
    id: string;
    name: string;
    genericName: string;
    category: string;
    size: string;
    images: string[];
    fdaId: string;
    price?: number;
    productDetails: Array<{
        label: string;
        description: string;
    }>;
    distributor?: {
        name: string;
        address: string;
        email: string;
        contact: string;
        logo?: string | undefined;
    };
    relatedProducts?: Array<{
        id: string;
        name: string;
        genericName: string;
        category: string;
        size: string;
        images: string[];
        fdaId: string;
        price?: number;
    }>;
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    // Await params in Next.js 15
    const { id } = await params;

    try {
        // Try to fetch product from Strapi by slug first
        let response = await getStrapiCollection<StrapiProduct>('products', {
            filters: {
                slug: {
                    $eq: id
                }
            },
            populate: '*',
        });

        // If not found by slug, try by documentId
        if (!response || !response.data || response.data.length === 0) {
            response = await getStrapiCollection<StrapiProduct>('products', {
                filters: {
                    documentId: {
                        $eq: id
                    }
                },
                populate: '*',
            });
        }

        // Check if we found a product
        if (!response || !response.data || response.data.length === 0) {
            notFound();
        }

        const item = response.data[0]; // Get the first (and should be only) result

        // Transform images array from Strapi
        const images = item.images && item.images.length > 0
            ? item.images.map(img => getImageUrl(img.url))
            : ['/assets/product.png'];

        // Sort product details by order if available
        const productDetails = item.productDetails
            ? [...item.productDetails]
                .sort((a, b) => (a.order || 0) - (b.order || 0))
                .map(detail => ({
                    label: detail.label,
                    description: detail.description
                }))
            : [];

        // Transform distributor data
        const distributor = item.Distributor ? {
            name: item.Distributor.name || 'Unknown',
            address: item.Distributor.address || 'N/A',
            email: item.Distributor.email || 'N/A',
            contact: item.Distributor.contact || 'N/A',
            logo: getImageUrl(item.Distributor.logo?.url)
        } : undefined;

        // Fetch related products from the same category
        const relatedProductsResponse = await getStrapiCollection<StrapiProduct>('products', {
            filters: {
                category: {
                    $eq: item.category
                },
                documentId: {
                    $ne: item.documentId // Exclude current product
                }
            },
            populate: 'images',
            pagination: {
                limit: 3
            }
        });

        // Transform related products
        const relatedProducts = relatedProductsResponse?.data?.map(relatedItem => ({
            id: relatedItem.slug || relatedItem.documentId,
            name: relatedItem.brandName || 'Unknown Product',
            genericName: relatedItem.genericName || '',
            category: relatedItem.category || 'Uncategorized',
            size: relatedItem.size || 'N/A',
            images: relatedItem.images && relatedItem.images.length > 0
                ? relatedItem.images.map(img => getImageUrl(img.url))
                : ['/assets/product.png'],
            fdaId: relatedItem.fdaId || 'N/A',
            ...(relatedItem.price !== undefined && { price: relatedItem.price })
        })) || [];

        // Transform product data
        const product: Product = {
            id: item.slug || item.documentId || id,
            name: item.brandName || 'Unknown Product',
            genericName: item.genericName || '',
            category: item.category || 'Uncategorized',
            size: item.size || 'N/A',
            images,
            fdaId: item.fdaId || 'N/A',
            ...(item.price !== undefined && { price: item.price }),
            productDetails,
            ...(distributor && { distributor }),
            relatedProducts
        };

        return <ProductDetailClient product={product} />;
    } catch (error) {
        console.error('Failed to fetch product:', error);
        notFound();
    }
}