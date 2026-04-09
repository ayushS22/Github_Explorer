// This is a functional component
// It receives props: user (data) and onClick (function)

const UserCard = ({ user, onClick }) => {
  return (
    // Main container for each user
    // onClick event triggers when user clicks the card
    <div
      className="user-card"
      onClick={() => onClick(user.login)} 
      // When clicked, we send username (user.login) to parent
    >
      
      {/*  Display user's profile image */}
      <img
        src={user.avatar_url}   // image URL from API
        alt={user.login}        // alt text for accessibility
      />

      {/* Display username */}
      <p>{user.login}</p>
    </div>
  );
};

// Export component so it can be used in App.jsx
export default UserCard;