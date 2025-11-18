// server/api/berita/[slug].get.js
import { serverSupabaseClient } from '#supabase/server';

export default defineEventHandler(async (event) => {
    const client = await serverSupabaseClient(event);
    const slug = event.context.params?.slug; // Ambil slug dari URL
    console.log(`>>> API: /api/berita/[slug].get.js executing. Slug received: ${slug}`);

    if (!slug) {
        throw createError({ statusCode: 400, statusMessage: 'Slug is required' });
    }

    console.log(slug);


    // Ambil post berdasarkan slug DARI TABEL 'post' (singular)
    const { data, error } = await client
        .from('post') // Pastikan nama tabel benar (singular)
        .select(`
      title,
      slug,
      content,
      category,
      image_url,
      is_published,
      published_at,
      created_at
    `)
        .eq('slug', slug) // Cari berdasarkan slug
        .maybeSingle(); // Gunakan maybeSingle() -> null jika tidak ketemu, error jika > 1

    if (error) {
        console.error("Error fetching post by slug:", error);
        throw createError({
            statusCode: 500,
            statusMessage: `Failed to fetch post: ${error.message}`,
        });
    }

    // Jika post tidak ditemukan ATAU belum di-publish, kirim 404
    if (!data || !data.is_published) {
        throw createError({ statusCode: 404, statusMessage: 'Post not found or not published' });
    }

    // Map ke camelCase untuk frontend publik
    return {
        title: data.title,
        slug: data.slug,
        content: data.content,
        category: data.category,
        imageUrl: data.image_url, // Map image_url
        isPublished: Boolean(data.is_published), // Pastikan boolean
        publishedAt: data.published_at || data.created_at, // Gunakan created_at jika published_at null
        createdAt: data.created_at,
        // Map tanggal agar cocok dengan format di halaman detail
        tanggal: new Date(data.published_at || data.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })
    };
});