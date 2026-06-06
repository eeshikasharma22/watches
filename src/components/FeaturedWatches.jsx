function FeaturedWatches() {
  const watches = [
    {
      name: "Royal Gold",
      price: "₹24,999",
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600",
    },
    {
      name: "Silver Prestige",
      price: "₹19,999",
      image:
        "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600",
    },
    {
      name: "Midnight Black",
      price: "₹29,999",
      image:
        "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600",
    },
  ];

  return (
    <section id="collection" className="featured">
      <h2>Featured Collection</h2>

      <div className="watch-grid">
        {watches.map((watch) => (
          <div className="watch-card" key={watch.name}>
            <img src={watch.image} alt={watch.name} />

            <h3>{watch.name}</h3>

            <p>{watch.price}</p>

            <button>View Details</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedWatches;