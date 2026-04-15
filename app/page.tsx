import CategoryCards from "./components/sections/CategoryCards/CategoryCards";
import Main from "./components/sections/Main/Main";
import AboutProject from "./components/sections/AboutProject/AboutProject";
import Footer from "./components/sections/Footer/Footer";

export default function Home() {
  return (
    <>
      <Main topAlign>
        <CategoryCards />
        <AboutProject />
      </Main>
      <Footer />
    </>
  );
}
