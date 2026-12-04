import Profile from "./Profile";

function Navbar({ username }) {
  return (
    <nav>
      <Profile username={username} />
    </nav>
  );
}

export default Navbar;