<template>
    <div>
        <TheNavbar />

        <main>
            <slot />
        </main>
        <TheFooter />

    </div>
</template>

<style>
/* CSS di sini TIDAK 'scoped'. Ini adalah CSS global 
  untuk me-reset beberapa gaya browser.
*/

html {
    scroll-behavior: smooth;
}

body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background-color: #f9f9f9;
    /* Warna latar belakang body */
}

main {
  /* Memberi jarak 2rem di ATAS dan BAWAH semua konten */
  padding-top: 2rem;
  padding-bottom: 2rem;
}
</style>