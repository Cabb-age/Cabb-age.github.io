# Portfolio Website

Personal portfolio foundation for a Computer Science student focused on game development, programming, UI/UX, digital art, and creative technical projects.

## Project Structure

- index.html - Main homepage
- css/style.css - Global styling, responsive rules, accessibility states
- js/main.js - Navigation, mobile menu, project rendering, project filters, reveal animations
- assets/images - Image assets (project images, artwork previews)
- assets/icons - Icon files
- assets/fonts - Optional custom fonts
- projects/project-template.html - Placeholder project case-study page
- art - Artwork pages or files
- resume - Resume files (PDF/HTML)

## 1) Run Locally

No backend is required.

Option A: Open index.html directly in your browser.

Option B (recommended): Use a local static server.

- VS Code Live Server extension
- Python command from project root:
	- py -m http.server 5500
	- Open http://localhost:5500

## 2) Add a Project

1. Open js/main.js.
2. Find the projectsData array.
3. Add a new object with this shape:

{
	title: "Your Project Name",
	description: "Short summary",
	category: "game-development", // game-development | software | web | ui-ux | experiments
	technologies: ["Tech 1", "Tech 2"],
	image: "assets/images/your-image.png", // or empty string for placeholder
	status: "In Progress", // or Completed / Prototype / etc.
	github: "", // optional
	demo: "", // optional
	featured: false,
	detailsPage: "projects/your-project-page.html" // optional, defaults to project template
}

4. Save the file. The project card and filters update automatically.

## 3) Add Artwork

1. Place images inside assets/images.
2. Add/update art pages inside the art folder.
3. Link artwork from the Art section in index.html when ready.

Tip: keep filenames simple and lowercase (example: pixel-forest-scene.webp).

## 4) Update Personal Information

Edit these in index.html:

- Hero title/subtitle/description
- About preview text
- Footer name/year
- Section placeholders as your content becomes ready

If you add project images, update each project.image value in js/main.js.

## 5) Deploy With GitHub Pages

1. Push your code to a GitHub repository.
2. Go to repository Settings > Pages.
3. Under Build and deployment:
	 - Source: Deploy from a branch
	 - Branch: main (or master), folder: / (root)
4. Save and wait for deployment.
5. Open the generated GitHub Pages URL.

## GitHub Pages Compatibility Checklist

- Uses relative paths only (no localhost dependencies in production code)
- No backend requirements
- Static HTML/CSS/JS only
- CSS and JS loaded from css/style.css and js/main.js
- Project links resolve through projects/project-template.html by default

## Notes

- Keep placeholders until real content is ready.
- Do not add fake achievements or experience.
