import React from "react";

function CalculerAge(annee) {
    return 2026 - annee
}

function Header() {
  const name = "LoKi";
  const annee = 2004;

  return (
    <div>
      <h2>Je m'appelle {name.toUpperCase()}</h2>
      <p>J'ai {CalculerAge(annee)} ans</p>
    </div>
  );
}

export default Header;
