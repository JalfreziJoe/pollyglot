import heroImg from "@/assets/hero.jpg";

const Header = () => {
  return (
    <header>
      <img src={heroImg} className="base" width="390" height="213" />
    </header>
  );
};

export default Header;
