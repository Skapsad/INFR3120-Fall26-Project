# CampusQuiet

INFR3120 Fall 2026 - Project Part 2 (Final Release)

GitHub: https://github.com/Skapsad/INFR3120-Fall26-Project

Website: https://campusquiet-part2.onrender.com

## Project Idea

CampusQuiet is a website for students to find a place to study on campus. During busy times like midterms it's hard to find a quiet spot, as the library is usually full, the lounges are loud and a lot of tables don't have power outlets close by. Students end up spending their time going between buildings looking for a place to sit instead of studying.

The website uses information from students who are already at a study spot. A student at a spot can report it with the Report a Study Spot form by entering the location, noise level, crowd level and power outlets. Noise level and crowd level are Low, Medium or High and power outlets are None, Some or Lots. The reports are shown in a table on the home page so other students can check which spots are good to study at before going there. Each report is removed from the table after one hour, meaning the table only shows recent information.

For Part 1 we made the home page, the Report a Study Spot form and the table. For Part 2 the reports and user accounts are saved in MongoDB Atlas, students can register and login, and only logged in users can edit or delete a spot.

## Group Contributions

We worked on our own branch and committed from our Github accounts to the shared project repository.

Iqra Noor - Frontend and deployment. Made the landing page with the site name, the CampusQuiet logo, the navbar and footer, the Report a Study Spot button, the study spot table and the CSS styling. For Part 2 she improved the homepage layout, table responsiveness, navbar, footer and CSS styling. She added Login and Logout navigation based on the user's login status and connected the Edit button to the existing study spot functionality. She also configured MongoDB Atlas for local testing and tested the website's functionality. She also merged the branches, deployed the final website on Render and verified its functionality with MongoDB Atlas.

Abdullah Qaiser - Backend. Set up the Express backend and connected it to the frontend, made the Report a Study Spot page and its routes and the Time Left countdown. For Part 2 he connected the site to MongoDB, made the User and Spot models, the login, register and logout routes with Passport, the edit and delete routes that need a login, and the CSRF token check on forms.

Krutarth Joshi - Account and edit pages and documentation. Made the Login and Register pages (including sending the forms to the backend and showing its error messages) and the Edit Study Spot page with the Delete button, and wrote the README. In Part 1 he wrote the project documentation and deployed the first release.

## Features

- Home page with the site name and our logo (/home)
- Table of all reported study spots, saved in MongoDB Atlas (/home)
- Report a Study Spot form (/spots/add)
- Register page, the account is saved in MongoDB and the password is stored hashed, not as plain text (/users/register)
- Login page (/users/login) and Logout
- Edit Study Spot page with a Delete button, both only work when you are logged in (/spots/id/edit)
- If you go to an edit page when you are not logged in it sends you to the login page
- Reports are removed after one hour, MongoDB deletes them on its own using the expiresAt date
- Time Left column on the table that counts down for each spot
- Forms are checked when they are sent and show an error message if something is wrong
- Every form has a hidden CSRF token so other websites can't send forms to our site

## How to Run

1. Clone the repo and open it in VS Code
2. Run npm install
3. Make a file called .env in the main folder with these two lines:
   - MONGODB_URI= your MongoDB Atlas connection string
   - SESSION_SECRET= any long random text
4. Run npm start
5. Go to http://localhost:3000/home

The .env file is in .gitignore so the database password is not uploaded to GitHub.

## Deployment

- Website and backend: Render web service, deployed from the main branch on GitHub with npm ci as the build command and npm start as the start command.
- Database: MongoDB Atlas (free cluster), the users and spots collections are in the campusquiet database
- MONGODB_URI and SESSION_SECRET are added as environment variables on Render instead of being in the code

## Code Sources

- Professor's INFR3120 CRUD starter code from the lectures
- Bootstrap and Font Awesome (installed with npm)
- Passport and passport-local-mongoose for login and register (npm packages, https://www.passportjs.org)
- Mongoose for MongoDB (npm package, https://mongoosejs.com)
- express-session and dotenv (npm packages)
- The CampusQuiet logo is our own design
