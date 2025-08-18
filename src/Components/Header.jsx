import globe_png from "../assets/globe.png";

export default function Header() {
  return (
    <header>
        <img src={globe_png} alt="globe-icon" />
        <h1>my travel journal</h1>
    </header>
  );
}
