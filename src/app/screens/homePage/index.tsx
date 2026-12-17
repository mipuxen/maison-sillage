import Statistics from "./Statistics";
import PopularSneakers from "./PopularSneakers";
import NewArrivals from "./NewArrivals";
import Advertisement from "./Advertisement";
import TopCollectors from "./TopCollectors";
import Drops from "./Drops";
import "../../../css/home.css";

// Burak: Statistics, PopularDishes, NewDishes, Advertisement, ActiveUsers, Events
export default function HomePage() {
  return (
    <div className="homepage">
      <Statistics />
      <PopularSneakers />
      <NewArrivals />
      <Advertisement />
      <TopCollectors />
      <Drops />
    </div>
  );
}
