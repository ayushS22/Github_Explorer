const RepoCard = ({ repo }) => { 
  // RepoCard is a functional React component
  // It receives 'repo' as a prop (an object containing repository data)

  return (
    <div className="repo-card">
      {/* Container div with class 'repo-card' for styling */}

      <h3>{repo.name}</h3>
      {/* Display the repository name */}

      <p>{repo.description || "No description"}</p>
      {/* Show repository description */}
      {/* If description is null/empty, show "No description" */}

      <p>⭐ {repo.stargazers_count}</p>
      {/* Display number of stars the repo has */}

      <p>🍴 {repo.forks_count}</p>
      {/* Display number of forks */}

    </div>
  );
};

export default RepoCard; 
// Export component so it can be reused in other files