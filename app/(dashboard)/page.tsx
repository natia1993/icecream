
import Description from "./description/description";
import Content from "./main/Content";
import Catalog from "./catalog/Catalog";
import Description1 from "./description1/Description1";
import Lastbox from "./lastbox/Lastbox";
import Carousel from "./carousel-catalog-responsive/carousel";
import CarouselPopular from "./carousel-catalog-responsive/Carouselpopular";
// import { useRole } from "./context/RoleContext";

export default function Home() {
  return (
    <>
      <Description />
      <Content />
      <section className="catalog-container">
        <Catalog />
      </section>

      <section className="carousel-container">
        <Carousel />
        <CarouselPopular />
      </section>

      <Description1 />
      <Lastbox />
    </>
  );
}
