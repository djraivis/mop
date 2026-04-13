import CategoryCards from "./components/sections/CategoryCards/CategoryCards";
import Main from "./components/sections/Main/Main";

export default function Home() {
  return (
    <Main lockToViewport>
      <CategoryCards />
    </Main>
  );
}
