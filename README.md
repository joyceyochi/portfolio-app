portfolio-app

This is my personal portfolio app built using Vue.js. I made this app to show who I am, both professionally and personally. You can check out my profile, see the projects I have worked on, some I did on my own and some as part of a group, explore my hobbies, and view my resume. I also added a fun little mini app where you can click your current mood.

I designed the whole app to be visually appealing and aesthetic, but at the same time easy to use and interactive. My goal was to create a space where anyone visiting can get a clear idea of who I am, what I like, and the kind of work I have done, all in one place. It is like a little window into both my skills and my personality.
Project Overview

This portfolio web app includes:

Login Page – Simple login with hardcoded username and password.
Username: admin
Password: 1234

Profile Page – Displays personal information and a photo. It also includes links to my Instagram, LinkedIn, and Facebook accounts, as well as my location, email, and phone number. Additionally, it shows my skills and education.

Portfolio Showcase – Shows some of the projects I completed individually and as part of a group. You can hover over the photos to see them larger, and click “View Project” to access the project files on Google Drive.

Contact Page – Visitors can leave a message via a form.

Creative Page – Includes my resume, hobbies, and a mini-app where you can select your current mood. This creative space showcases my personality and interests.

Project Structure

src/views → All page components (Login, Profile, Showcase, Contact, Creative)

src/components → Reusable components (e.g., MiniMoodApp.vue)

src/assets → Images used in the portfolio

src/router → Vue Router setup for page navigation

src/DashboardLayout.vue → Layout wrapper for dashboard pages

src/main.js → Main file to create Vue app and add router



How to Run Locally
1. Clone the repository
git clone https://github.com/joyceyochi/portfolio-app.git

2. Go inside the project folder
cd portfolio-app

3. Install dependencies
npm install

4. Start the development server
npm run dev

Local URL: http://localhost:5173. 


