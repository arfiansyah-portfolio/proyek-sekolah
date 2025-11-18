// server/api/posts/[id].patch.js
import { serverSupabaseClient } from '#supabase/server';

export default defineEventHandler(async (event) => {
    const client = await serverSupabaseClient(event);
    const postId = event.context.params?.id; // Get ID from the URL (e.g., /api/posts/5)
    const body = await readBody(event); // Get data to update (e.g., { is_published: true })

    if (!postId) {
        throw createError({ statusCode: 400, statusMessage: 'Post ID is required' });
    }

    // --- Prepare data for update ---
    const updateData = {};
    if (typeof body.is_published === 'boolean') {
        updateData.is_published = body.is_published;
        // Set published_at only when publishing, keep it if unpublishing
        if (body.is_published) {
            updateData.published_at = new Date().toISOString();
        }
    }
    // Add other fields here if this route handles full edits later
    updateData.updated_at = new Date().toISOString(); // Manually update timestamp

    if (Object.keys(updateData).length === 0) {
        throw createError({ statusCode: 400, statusMessage: 'No valid fields to update provided' });
    }

    // --- Update in Supabase ---
    const { data, error } = await client
        .from('post') // Use singular table name
        .update(updateData)
        .eq('id', postId) // Find the post with the matching ID
        .select('id, is_published, published_at') // Select updated fields
        .single(); // Expecting one row updated

    if (error) {
        console.error("Error updating post status:", error);
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to update post status: ${error.message}`,
        });
    }

    if (!data) {
        throw createError({ statusCode: 404, statusMessage: 'Post not found' });
    }

    console.log('Post status updated:', data);
    const mappedPost = data ? {
        ...data,
        isPublished: Boolean(data.is_published) // Ensure boolean
    } : null;
    return { success: true, post: mappedPost };
});