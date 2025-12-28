import { MetadataRoute } from 'next';
import { getSdks } from '@/firebase/server-init';
import { collection, getDocs, Query } from 'firebase/firestore';
import type { Room } from '@/types/room';
import type { Blog } from '@/types/blog';

// The base URL of your website
const URL = 'https://your-website-url.com';

const safeGetDate = (timestamp: any): Date => {
    if (!timestamp) return new Date();
    if (timestamp.toDate) {
      return timestamp.toDate();
    }
    try {
      const date = new Date(timestamp);
      if (!isNaN(date.getTime())) {
        return date;
      }
    } catch (e) {
      // Invalid date format
    }
    return new Date();
  };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { firestore } = getSdks();

  // Fetch dynamic blog posts
  const blogsRef = collection(firestore, 'blogs');
  const blogsSnapshot = await getDocs(blogsRef);
  const blogPosts: MetadataRoute.Sitemap = blogsSnapshot.docs.map((doc) => {
    const data = doc.data() as Blog;
    return {
      url: `${URL}/blogs/${doc.id}`,
      lastModified: safeGetDate(data.createdAt),
      changeFrequency: 'weekly',
      priority: 0.7,
    };
  });

  // Fetch dynamic room pages
  const roomsRef = collection(firestore, 'rooms');
  const roomsSnapshot = await getDocs(roomsRef);
  const roomPages: MetadataRoute.Sitemap = roomsSnapshot.docs.map((doc) => ({
    url: `${URL}/booking?roomId=${doc.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Define static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: URL,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${URL}/dining`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${URL}/experiences`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${URL}/gallery`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
     {
      url: `${URL}/accommodations`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  return [...staticRoutes, ...blogPosts, ...roomPages];
}
