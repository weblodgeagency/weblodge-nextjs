import GooeyButton from "./GooeyButton";

export default function CtaBand() {
  return (
    <section className="like">
      <div className="container">
        <h2>
          Do you like
          <br />
          what you see?
        </h2>
        <GooeyButton href="/contact/">Let&apos;s work together.</GooeyButton>
      </div>
    </section>
  );
}
