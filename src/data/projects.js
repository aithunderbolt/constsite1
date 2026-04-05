import commercialTower from "../assets/images/commercial-tower.png";
import luxuryVillas from "../assets/images/luxury-villas.png";
import warehouse from "../assets/images/warehouse.png";

const projects = [
  {
    id: 1,
    title: "Modern Commercial Tower",
    category: "Commercial",
    image: commercialTower,
    description:
      "A 25-floor commercial office tower featuring modern glass façade, smart building systems, and premium office spaces located in the business district.",
  },
  {
    id: 2,
    title: "Luxury Residential Villas",
    category: "Residential",
    image: luxuryVillas,
    description:
      "A gated community of luxury villas designed with contemporary architecture, landscaped gardens, and premium amenities.",
  },
  {
    id: 3,
    title: "Industrial Warehouse Complex",
    category: "Industrial",
    image: warehouse,
    description:
      "A large-scale industrial warehouse with advanced logistics infrastructure and optimized storage design.",
  },
];

export default projects;
