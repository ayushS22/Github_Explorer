GitHub Explorer

A simple React application that allows users to search GitHub profiles and explore their repositories.

Features

Search GitHub users by username
Display user profile with username and avatar
View repositories of selected user
Sort repositories by stars
Sort repositories by forks
Filter repositories by programming language
Handle loading state
Handle error state
Handle empty state
Optimized search using debounce
Clean and responsive user interface

Tech Stack

React.js using functional components
JavaScript
CSS
GitHub REST API

API Used

Search users
https://api.github.com/search/users?q={query}

Get user repositories
https://api.github.com/users/{username}/repos

Project Structure

src folder contains main source code
components folder contains reusable UI components like SearchBar UserCard RepoCard
hooks folder contains custom hook useDebounce
App.jsx contains main logic
main.jsx is entry point
styles.css contains styling

Installation and Setup

Clone the repository
git clone https://github.com/your-username/github-explorer.git

Go to project folder
cd github-explorer

Install dependencies
npm install

Run the project
npm run dev

How It Works

User enters a search query
Debounce delays the API call to reduce unnecessary requests
GitHub API returns list of users
User clicks on a profile
Repositories of that user are fetched and displayed
User can sort and filter repositories

Learning Outcomes

Learned how to fetch data from API
Learned state management using React hooks
Learned debouncing for performance optimization
Learned handling loading error and empty states
Learned component based architecture

Author

Ayush Sahu
BTech IT Student