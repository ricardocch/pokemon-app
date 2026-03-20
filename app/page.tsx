import Image from "next/image";
import Card from "./components/Card";
import Pagination from "./components/Pagination";

export default function Home() {
  return (

    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/*<!-- Pokémon Grid -->*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
       <Card />
       <Card />
       <Card />
      </div>
      <Pagination />
    </main>
  );
}
