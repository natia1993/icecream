import Description from "./description/description";
import Content from "./main/Content";
import Catalog from "./catalog/Catalog";
import Description1 from "./description1/Description1";
import Lastbox from "./lastbox/Lastbox";
// import { useRole } from "./context/RoleContext";

export default function Home() {
  return (
    <>
      <Description />
      <Content />
      <Catalog />
      <Description1 />
      <Lastbox />
    </>
  );
}
