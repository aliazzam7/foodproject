// import React, { useState, useEffect } from 'react';
// import Carousel from '../../components/Carousel';
// import RestaurantCard from '../../components/RestaurantCard';

// const HomePage = () => {
//   const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
//   const [newRestaurants, setNewRestaurants] = useState([]);
//   const [carouselSlides, setCarouselSlides] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchRestaurants = async () => {
//       try {
//         const response = await fetch('http://127.0.0.1:8000/api/restaurants');
//         const data = await response.json();

//         setFeaturedRestaurants(data.all);
//         setNewRestaurants(data.new);
//       } catch (error) {
//         console.error("Error fetching restaurants:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     const fetchCarouselSlides = async () => {
//       try {
//         const response = await fetch('http://127.0.0.1:8000/api/home');
//         const data = await response.json();

//         const slides = data.data.map(item => ({
//           image: item.image,
//           title: item.name,
//           description: item.description
//         }));

//         setCarouselSlides(slides);
//       } catch (error) {
//         console.error('Error fetching carousel data:', error);
//       }
//     };

//     fetchRestaurants();
//     fetchCarouselSlides();
//   }, []);

//   return (
//     <div className="home-page">
//       <Carousel slides={carouselSlides} />

//       <section className="featured-restaurants">
//         <h2 className="section-title">Restaurants</h2>
//         {loading ? (
//           <div className="loading-spinner">Loading...</div>
//         ) : (
//           <div className="restaurant-grid">
//             {featuredRestaurants.map(restaurant => (
//               <RestaurantCard key={restaurant.id} restaurant={restaurant} />
//             ))}
//           </div>
//         )}
//       </section>

//       <section className="new-restaurants">
//         <h2 className="section-title">New on Food Delivery</h2>
//         {loading ? (
//           <div className="loading-spinner">Loading...</div>
//         ) : (
//           <div className="restaurant-grid">
//             {newRestaurants.map(restaurant => (
//               <RestaurantCard key={restaurant.id} restaurant={restaurant} />
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };


// export default HomePage;


import React, { useState, useEffect } from 'react';
import Carousel from '../../components/Carousel';
import RestaurantCard from '../../components/RestaurantCard';

const HomePage = ({ searchTerm }) => {
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [newRestaurants, setNewRestaurants] = useState([]);
  const [carouselSlides, setCarouselSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/restaurants');
        const data = await response.json();
        setFeaturedRestaurants(data.all);
        setNewRestaurants(data.new);
      } catch (error) {
        console.error("Error fetching restaurants:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchCarouselSlides = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/home');
        const data = await response.json();
        const slides = data.data.map(item => ({
          image: item.image,
          title: item.name,
          description: item.description
        }));
        setCarouselSlides(slides);
      } catch (error) {
        console.error('Error fetching carousel data:', error);
      }
    };

    fetchRestaurants();
    fetchCarouselSlides();
  }, []);

  const filteredFeatured = featuredRestaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm)
  );

  const filteredNew = newRestaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="home-page">
      <Carousel slides={carouselSlides} />

      <section className="featured-restaurants">
        <h2 className="section-title">Restaurants</h2>
        {loading ? (
          <div className="loading-spinner">Loading...</div>
        ) : (
          <div className="restaurant-grid">
            {filteredFeatured.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>

      <section className="new-restaurants">
        <h2 className="section-title">New on Food Delivery</h2>
        {loading ? (
          <div className="loading-spinner">Loading...</div>
        ) : (
          <div className="restaurant-grid">
            {filteredNew.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
