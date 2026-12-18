# FlowBoard — RapTech Task 06 Capstone

A responsive task-management web application built with HTML, CSS and vanilla JavaScript.

## Features
- Demo login and registration-style entry screen
- Create, read, update and delete tasks (CRUD)
- Task status, priority and due-date fields
- Search, priority filtering and sorting
- Dashboard statistics and completion percentage
- Light/dark theme
- Persistent task, user-demo and theme state using browser `localStorage`
- Responsive layout for mobile, tablet and desktop

## Project structure
```text
rabtech-task-06-capstone/
├── index.html       # App layout, login screen, dashboard and task dialog
├── style.css        # Design tokens, responsive layout and themes
├── script.js        # Authentication simulation, CRUD, filters and storage
├── README.md        # Setup, architecture, test plan and deployment notes
├── ARCHITECTURE.md  # Application architecture diagram
└── vercel.json      # Static-site deployment configuration
```

## Run locally
No build tools or dependencies are required.
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Enter a demo name, email and a non-real demo password (minimum 4 characters).
4. Create tasks and test edit, delete, status, search and filters.

Optional: run a local static server from this folder:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Important security note
This capstone uses **simulated authentication** and browser `localStorage` so it can be demonstrated as a static website. It is not production-grade account security: it does not verify passwords, hash credentials, use a server, or synchronize data across devices. Do not enter a real password or sensitive information. A real production service would require a trusted backend, secure authentication provider, database, authorization checks and server-side validation.

## Manual test plan
| Test | Steps | Expected result |
|---|---|---|
| Demo sign-in | Enter name, email and demo password | Dashboard opens and greets the user |
| Create | Select New task, enter title and save | New task appears and total count increases |
| Read | Reload the page | Saved tasks remain in this browser |
| Update | Select Edit, change title/status and save | Updated details appear |
| Delete | Select Delete and confirm | Task disappears and counts update |
| Complete | Tick a task checkbox | Task becomes Completed |
| Search | Search for a word in title/description | Only matching tasks remain |
| Filter | Select a priority or sidebar status | Matching tasks remain |
| Sort | Select due date or oldest/newest | Task order changes |
| Theme | Toggle the sun/moon button and reload | Theme choice persists |
| Responsive | Test widths 320, 768, 1024 and 1440 px | Layout adapts without page-level horizontal scrolling |

## Deploy to Vercel
1. Create a **public** GitHub repository, for example `rabtech-task-06-capstone`.
2. Upload the contents of this folder to the repository root.
3. In Vercel, choose **Add New → Project** and import the GitHub repository.
4. Choose **Other** as the framework preset. This is a static HTML/CSS/JS project; no build command is required and the output directory is `.`.
5. Deploy and open the generated `.vercel.app` URL.
6. Test the deployed URL using the manual test plan above.
7. Submit both the GitHub repository URL and the live Vercel URL in the internship portal.

Vercel documentation: https://vercel.com/docs/deployments and https://vercel.com/docs/git

## Deliverables
- GitHub repository URL: add your own after publishing.
- Live deployment URL: add your own after deploying.
- This ZIP is the source-code folder; it is not itself a public GitHub repository or a live deployment.
