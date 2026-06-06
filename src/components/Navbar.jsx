function Navbar() {
  return (
    <nav className="navbar">
      <h2>⌚ WatchHub</h2>

      <ul>
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#collection">Collections</a>
        </li>

        <li>
          <a href="#luxury">Luxury</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <button>Explore</button>
    </nav>
  );
}

export default Navbar;