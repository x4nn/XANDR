import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const selfImgServiceGallery = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/self-img-service-gallery' }),
  schema: z.object({
    image: z.string(),
    caption: z.string(),
  }),
});

export const collections = {
  'self-img-service-gallery': selfImgServiceGallery,
};
