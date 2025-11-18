// server/api/posts/[id].delete.js
import { serverSupabaseClient } from '#supabase/server';

export default defineEventHandler(async (event) => {
    const client = await serverSupabaseClient(event);
    const postId = event.context.params?.id;

    if (!postId) {
        throw createError({ statusCode: 400, statusMessage: 'Post ID is required' });
    }

    // --- Delete from Supabase ---
    const { error } = await client
        .from('post') // Use singular table name
        .delete()
        .eq('id', postId); // Find the post with the matching ID

    if (error) {
        console.error("Error deleting post:", error);
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to delete post: ${error.message}`,
        });
    }

    // Supabase delete doesn't return data by default, error indicates failure
    console.log('Post deleted successfully, ID:', postId);
    // Return simple success or status code 204 (No Content)
    event.node.res.statusCode = 204;
    return true; // Indicate success
});