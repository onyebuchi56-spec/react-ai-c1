import Announcement from "./components/Announcement";
import Counter from "./components/Counter";
import InputName from "./components/InputName";
import Intro from "./components/Intro";
import LikeButton from "./components/LikeButton";
import ProductItem from "./components/ProductItem";
import SayName from "./components/SayName";
import WorkerList from "./components/WorkerList";

function App() {

  return (
    <>
      <Intro />
      <SayName />
      <LikeButton />
      <Counter />
      <Announcement />
      <InputName />
      <div className="grid grid-cols-3 gap-8">
        <ProductItem productName="Laptop" price="$1500" />
        <ProductItem productName="Hand Bag" price="$200" />
        <ProductItem productName="Studio Box" price="$100" />
      </div>

      <div className="flex flex-col gap-4">
        <h2>All Workers</h2>
        <WorkerList />
      </div>
    </>
  )
}

export default App;
