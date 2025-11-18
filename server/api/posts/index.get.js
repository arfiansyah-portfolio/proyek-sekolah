// server/api/posts/index.get.js
import { serverSupabaseClient } from '#supabase/server'; // Import Supabase client untuk server

export default defineEventHandler(async (event) => {
    const client = await serverSupabaseClient(event);

    // Ambil data langsung dari tabel 'posts'
    const { data, error } = await client
        .from('post')
        .select(`
      id, 
      title, 
      slug, 
      category, 
      is_published, 
      created_at 
    `) // Pilih kolom yang dibutuhkan tabel admin
        .order('created_at', { ascending: false }); // Urutkan dari terbaru

    if (error) {
        console.error("Error fetching posts from Supabase:", error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to fetch posts',
        });
    }

    console.table(data); // Debug: Tampilkan data mentah dari Supabase
    const posts = data.map(post => ({
        id: post.id,
        title: post.title,
        slug: post.slug,
        category: post.category,
        // --- FIX HERE ---
        isPublished: post.is_published === 'true' ? true : false, // Ensure it's a boolean
        // ---------------
        tanggalTerbit: post.created_at,
    }));
    console.table(posts); // Debug: Tampilkan data yang di-fetch

    // Map kolom (snake_case) ke nama properti (camelCase) yang diharapkan frontend
    return posts;
});