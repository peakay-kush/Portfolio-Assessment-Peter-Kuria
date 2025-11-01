# My Portfolio Project

This portfolio project showcases my understanding of core front-end web development concepts — HTML, CSS (Grid and Flexbox), Bootstrap, and JavaScript. I built it step by step as part of my web development class, to demonstrate how to structure, style, and add interactivity to a complete responsive website.

## Project Overview

I created a two-page portfolio website that introduces who I am, highlights my projects, and allows visitors to contact me. The project combines layout, design, and JavaScript functionality in a simple, modern design.

The main goal was to apply what I’ve learned about HTML structure, CSS layouts, responsive design, DOM manipulation, and version control with Git and GitHub.

### Project Structure and Pages

My project contains two main HTML pages: the Home page and the About Me page.
I also included separate folders for CSS, JavaScript, and image assets to keep the project well organized.

The Home page (index.html) is the main landing page. It includes my name, a short introduction, a section that highlights my skills and projects, and a contact form. The About page (about.html) focuses more on me as a person — my background, goals, and a smaller version of my profile picture for consistency.

# Planning and Setup

I began by setting up the folder structure — creating css, js, and assets folders to hold all related files. After that, I designed a layout plan on paper: a simple grid with a navbar at the top, main content in the center, and a footer at the bottom.

My goal was to keep the layout clean and responsive, ensuring it would look good on mobile, tablet, and desktop screens.

## HTML Development

I wrote the base structure using HTML elements.
I used Bootstrap’s grid system to simplify responsiveness and included Bootstrap’s navbar component for navigation links. The navigation bar connects the Home and About pages and includes links to my project and contact sections.

In the Home page, I added:

A heading and short introduction

A “Show More” button to display additional content dynamically

A project section with Bootstrap cards for each featured project

A contact form where users can enter their name, email, and message

On the About page, I included:

A smaller version of my profile photo

A short biography

A button to toggle between light and dark mode

### CSS Styling

Next, I worked on the styling.
I created a grid layout in CSS to organize the sections (navbar, main content, footer). Inside the main content, I used Flexbox for alignment.

I then applied Bootstrap’s built-in classes to make spacing and styling easier and cleaner.

I designed the navbar with a dark gradient to make it stand out, and adjusted link spacing and hover effects for visibility.

For my profile image, I kept it smaller and circular, with a border and subtle shadow. I fixed the grain issue that appeared earlier by allowing the browser to render the image naturally instead of forcing it into a fixed size.

I also implemented a dark and light mode system using CSS variables. This involved defining alternate colors for the background, text, and cards when the dark mode class is active. The site transitions smoothly between themes with a soft animation.

#### JavaScript Functionality

I used JavaScript to add interactivity to the portfolio.
Some of the functions I implemented include:

A “Show More” button that dynamically adds an extra paragraph when clicked.

A “More Info” feature under each project, allowing users to expand or hide additional project details.

A “Contact” form that displays a thank-you message once submitted.

A “Dark/Light Mode” toggle that switches the color theme and saves the user’s choice in local storage, so the preference remains when the page reloads.

This part of the project helped me understand the Document Object Model (DOM) and how to listen for events such as clicks and form submissions.

# Tools and Technologies Used

HTML for structure

CSS for styling and layout (Grid and Flexbox)

Bootstrap for responsive design and prebuilt UI components

JavaScript for interactivity and DOM manipulation

Git and GitHub for version control and project submission

# Testing and Adjustments

I tested the project to make sure it looked and worked correctly.
During testing, I made the following improvements:

Adjusted the About Me text in dark mode to improve readability.

Reduced the profile image size for a balanced look.

Ensured the navbar remained clearly visible in both themes.

Smoothed transitions when switching between light and dark mode.

# Deployment Preparation

After testing, I initialized a Git repository, committed all files, and pushed the project to GitHub.
The repository now contains all project files, images, and this README for documentation.