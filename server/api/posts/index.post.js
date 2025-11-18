// server/api/posts/index.post.js
import { serverSupabaseClient } from '#supabase/server';

export default defineEventHandler(async (event) => {
  const client = await serverSupabaseClient(event);
  const body = await readBody(event); // Read data sent from the form

  // --- Basic Validation ---
  if (!body.title || !body.slug || !body.content) {
    throw createError({
      statusCode: 400, // Bad Request
      statusMessage: 'Title, Slug, and Content are required',
    });
  }

  // --- Prepare data for Supabase (snake_case) ---
  const postData = {
    title: body.title,
    slug: body.slug,
    content: body.content,
    category: body.category || null, // Handle optional fields
    image_url: body.image_url || null, // Handle optional fields
    is_published: body.is_published,
    published_at: body.is_published ? new Date().toISOString() : null, // Set publish date if published now
    // created_at and updated_at are usually handled automatically by Supabase/DB
  };

  // --- Insert into Supabase ---
  const { data, error } = await client
    .from('post') // Use singular table name
    .insert([postData]) // insert expects an array
    .select() // Optionally select the inserted data to return it
    .single(); // Expecting only one row inserted

  if (error) {
    console.error("Error inserting post into Supabase:", error);
    // Check for specific errors like unique constraint violation (slug)
    if (error.code === '23505') { // PostgreSQL unique violation code
         throw createError({
            statusCode: 409, // Conflict
            statusMessage: `Slug "${body.slug}" already exists. Please change the title.`,
         });
    }
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to create post: ${error.message}`,
    });
  }

  console.log('Post created successfully:', data);
  return { success: true, post: data }; // Return success response
});