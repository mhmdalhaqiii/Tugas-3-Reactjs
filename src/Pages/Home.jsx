import Hero from "../components/shared/Hero";
import Album from "../components/shared/Album";
import ProductList from "../components/shared/ProductList";

export default function Home({ books }) {
  return (
    <>
      <Hero />
      <section id="book" className="py-5">
        <Album books={books} />
      </section>
    </>
  );
}