# Romantic Valentine's Day Website

A premium, elegant, and modern single-page website dedicated to your crush. Built with React, Tailwind CSS, and Framer Motion.

## 💝 How to Customize

This website is designed to be easily personalized. Follow these steps:

### 1. Basic Information
Open `src/App.tsx` and update these two variables at the top of the `App` function:
- `crushName`: Change "Beautiful" to her actual name.
- `startDate`: Change the date to whenever your story began (Format: `YYYY-MM-DD`).

### 2. Personal Story
Open `src/components/Story.tsx` and replace the placeholder text in the `<p>` tags with your own words about how you met or why she's special.

### 3. Photo Gallery
Open `src/components/Gallery.tsx`. You'll see an array called `images`.
- Replace the Unsplash URLs with links to your own photos.
- To use local photos, put them in the `public/` folder and use paths like `/photo1.jpg`.

### 4. Memories Section
Open `src/components/Memories.tsx` and update the `memories` array with your specific titles, descriptions, and photo links.

### 5. Background Music
Open `src/components/MusicPlayer.tsx` and change the `src` in the `<audio>` tag to your favorite romantic song link.

## 🚀 How to Run

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## 🎨 Aesthetics
- **Colors:** Soft pinks (#fff5f6, #ffebee), Warm reds (#ff4d6d).
- **Typography:** `Playfair Display` (Serif) for headings, `Inter` (Sans) for body text.
- **Animations:** Subtle floating hearts, entrance fades, and heart-shaped photo frames.
