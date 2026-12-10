# Saron Girmay — Personal Portfolio

A responsive student portfolio built for the INSC3613 Internet Programming assignment using HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

## Project structure

```text
Saron_Girmay_Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── saron-portrait-1.jpg   # Main hero portrait
│   ├── saron-portrait-2.jpg   # Optional about photo
│   └── saron-portrait-3.jpg   # Optional personal photo
└── README.md
```

## Before publishing

1. Add Saron's real photos to the `images/` folder using the exact filenames above. The first photo is used in the hero; the other two are optional.
2. Review the bio and confirm the high-school spelling (`Merci Full`) and university name. The university name was not provided, so it is intentionally not invented.
3. Replace the sample project concepts with actual projects Saron has completed. Do not claim a sample concept as finished work until it has been built and tested.
4. Review the skill list and keep only technologies/concepts Saron has studied. Skill labels are presented as learning areas rather than proficiency ratings.
5. Add GitHub and LinkedIn URLs if available. No profile URLs were supplied, so none have been fabricated.

## Run locally

Open `index.html` in a browser, or use the Live Server extension in VS Code. Bootstrap and fonts are loaded from CDNs, so an internet connection is needed for those external assets.

## Features

- Six assignment sections: navigation, home, about, skills/projects, contact, and footer.
- Bootstrap 5 responsive grid and collapsible mobile navigation.
- Client-side form validation using `addEventListener('submit')` and `preventDefault()`.
- Dynamic time-based greeting, light/dark theme toggle, project filters, and scroll reveal.
- Contact form opens the visitor's email app using a `mailto:` link. It does not send or store form submissions on a server.

## Recommended deployment: GitHub + Netlify

For the easiest editing workflow, keep the source in GitHub and connect the repository to Netlify:

1. Create a GitHub repository named `saron-girmay-portfolio`.
2. Upload the contents of this folder (make sure `index.html` is at the repository root, not inside another nested folder).
3. Sign in to Netlify and choose **Add new site → Import an existing project**.
4. Connect GitHub, select the repository, and deploy. No build command is needed; set the publish directory to `.` if prompted.
5. Each time you edit the files and push changes to GitHub, Netlify automatically redeploys the website.

Alternative: GitHub Pages is also suitable for this static site. In the repository, open **Settings → Pages**, choose the `main` branch and `/ (root)` folder, then save. The site will be published at a `github.io` address after the build completes.

## Assignment checklist

- [x] Root `index.html`, `css/`, `js/`, and `images/` structure
- [x] Responsive Bootstrap navbar with hamburger toggle
- [x] Home, About, Skills & Projects, Contact, Footer
- [x] Contact form with empty-field and email validation
- [x] More than one interactive DOM feature
- [ ] Add real photos
- [ ] Replace sample project concepts with Saron's actual work
- [ ] Confirm education details and skill list
- [ ] Test the deployed site in a private/incognito browser
- [ ] Submit the live URL and a ZIP of the project folder
