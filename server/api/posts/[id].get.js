// server/api/posts/[id].get.js
import { serverSupabaseClient } from '#supabase/server';

export default defineEventHandler(async (event) => {
    const client = await serverSupabaseClient(event);
    const postId = event.context.params?.id;
    console.log(`>>> API: /api/posts/[id].get.js executing. ID received: ${postId}`);

    if (!postId) {
        throw createError({ statusCode: 400, statusMessage: 'Post ID is required' });
    }

    // Fetch the single post by ID
    const { data, error } = await client
        .from('post') // singular table name
        .select(`
      id,
      title,
      slug,
      content,
      category,
      image_url,
      is_published,
      published_at,
      created_at,
      updated_at
    `)
        .eq('id', postId)
        .single(); // Use single() to get one object or null

    if (error) {
        console.error("Error fetching single post:", error);
        // Handle potential 'PGRST116' error (PostgREST: row not found)
        if (error.code === 'PGRST116') {
            throw createError({ statusCode: 404, statusMessage: 'Post not found' });
        }
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to fetch post: ${error.message}`,
        });
    }

    if (!data) {
        // Should be caught by PGRST116, but good as a fallback
        throw createError({ statusCode: 404, statusMessage: 'Post not found' });
    }

    // Map to camelCase for consistency with frontend
    return {
        id: data.id,
        title: data.title,
        slug: data.slug,
        content: data.content,
        category: data.category,
        imageUrl: data.image_url, // Map image_url
        isPublished: Boolean(data.is_published), // Ensure boolean
        publishedAt: data.published_at,
        createdAt: data.created_at,
        updatedAt: data.updated_at
    };
});