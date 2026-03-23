import Evolution from "@/app/ui/detail/Evolution";
import Hero from "@/app/ui/detail/Hero";
import Stats from "@/app/ui/detail/Stats";

export default function Detail() {
  return (

    <main className="max-w-4xl mx-auto px-4 py-8">
      {/*-- Hero Section */}
        <Hero />
      {/* Stats Section */}
        <Stats />
      {/* Evolution & Info Grid */}
        <Evolution />
    </main>
  );
}
