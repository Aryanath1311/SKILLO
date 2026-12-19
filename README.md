# SKILLO
Academia-Industry Collaboration Portal for Skill Mapping, Internships & Placements (CH-06).

**DEMO MODE:** all students, companies and internships are fictional sample data, not verified opportunities.

## Run
Open `index.html` in a browser. No build step, server or API keys needed.

## Portals
Student, Recruiter, Faculty, Institutional Admin.

## Files
- `index.html` - page shell
- `style.css` - theme and responsive layout
- `app.js` - data, logic, charts and portals (localStorage persistence)

## Deploy
GitHub repo -> Settings -> Pages -> Deploy from a branch -> main.

## Login (demo)
Every portal requires sign-in. Demo password for all sample accounts: `Demo@123`.
- Student: aarav@demo-college.edu (other students: firstname@demo-college.edu)
- Recruiter: recruiter@novatech.demo
- Faculty: faculty@demo-college.edu
- Admin: admin@demo-college.edu
Students, recruiters and faculty can also sign up. Auth is client-side only (demo); production needs a backend.
