import { useState, useEffect, useRef } from "react";
// useState is used to store data
// useEffect is used to run code when something changes
// useRef is used to scroll to a specific part of the page

import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import RepoCard from "./components/RepoCard";
import useDebounce from "./hooks/useDebounce";
import "./styles.css";

const App = () => {
  // stores the text entered in search input
  const [query, setQuery] = useState("");

  // stores list of users from API
  const [users, setUsers] = useState([]);

  // stores list of repositories of selected user
  const [repos, setRepos] = useState([]);

  // loading states for users and repositories
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingRepos, setLoadingRepos] = useState(false);

  // stores error message if something goes wrong
  const [error, setError] = useState("");

  // stores selected sorting type
  const [sortType, setSortType] = useState("");

  // stores selected programming language filter
  const [language, setLanguage] = useState("");

  // delays the search input to avoid too many API calls
  const debouncedQuery = useDebounce(query, 400);

  // reference to repository section for scrolling
  const repoRef = useRef(null);

  // runs when debouncedQuery changes
  useEffect(() => {
    // if search input is empty, clear users and repos
    if (!debouncedQuery) {
      setUsers([]);
      setRepos([]);
      return;
    }

    // function to fetch users from GitHub API
    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        setError("");

        // API call to search users
        const res = await fetch(
          `https://api.github.com/search/users?q=${debouncedQuery}`
        );

        const data = await res.json();

        // save users in state
        setUsers(data.items || []);
      } catch (err) {
        setError("Failed to fetch users");
      } finally {
        setLoadingUsers(false);
      }
    };

    // call the function
    fetchUsers();
  }, [debouncedQuery]);

  // function runs when user card is clicked
  const handleUserClick = async (username) => {
    try {
      setLoadingRepos(true);
      setError("");
      setRepos([]);

      // API call to fetch repositories of selected user
      const res = await fetch(
        `https://api.github.com/users/${username}/repos`
      );

      const data = await res.json();

      // save repos in state
      setRepos(data);

      // scroll to repository section automatically
      setTimeout(() => {
        repoRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err) {
      setError("Failed to fetch repos");
    } finally {
      setLoadingRepos(false);
    }
  };

  // create a new list of repos after applying filter and sorting
  const processedRepos = repos
    // filter repos based on selected language
    .filter((repo) => {
      if (!language) return true;
      return repo.language === language;
    })
    // sort repos based on selected option
    .sort((a, b) => {
      if (sortType === "stars") {
        return b.stargazers_count - a.stargazers_count;
      }
      if (sortType === "forks") {
        return b.forks_count - a.forks_count;
      }
      return 0;
    });

  return (
    <div >
      <h1>GitHub Explorer</h1>

      {/* search input component */}
      <SearchBar onSearch={setQuery} />

      {/* show loading messages */}
      {loadingUsers && <p>Loading users...</p>}
      {loadingRepos && <p>Loading repositories...</p>}

      {/* show error message */}
      {error && <p>{error}</p>}

      {/* show message if no users found */}
      {!loadingUsers && users.length === 0 && query && (
        <p>No users found</p>
      )}

      {/* display list of users */}
      <div className="users">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onClick={handleUserClick}
          />
        ))}
      </div>

      {/* sorting and filtering options */}
      {repos.length > 0 && (
        <div >
          <select onChange={(e) => setSortType(e.target.value)}>
            <option value="">Sort By</option>
            <option value="stars">Stars</option>
            <option value="forks">Forks</option>
          </select>

          <select onChange={(e) => setLanguage(e.target.value)}>
            <option value="">All Languages</option>
            <option value="JavaScript">JavaScript</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
            <option value="C++">C++</option>
          </select>
        </div>
      )}

      {/* repository section */}
      <div ref={repoRef}>
        {repos.length > 0 && <h2>Repositories</h2>}

        {/* display filtered and sorted repositories */}
        {processedRepos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
};

export default App;