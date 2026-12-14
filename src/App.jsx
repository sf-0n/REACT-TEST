import "./App.css";
import Header from "./components/Header";
import Card from "./components/Card";

function App() {

  const produit = {name:"Clavier",price:"20", enStock:true, qteEnStock:"54"};

  const {name,price} = produit;

  console.log(name);
  console.log(price);

  const produits = [
    { name: "Clavier", price: "20", enStock: true, qteEnStock: "54" },
    { name: "Souris", price: "15", enStock: true, qteEnStock: "30" },
    { name: "Écran", price: "150", enStock: true, qteEnStock: "12" },
    { name: "Casque", price: "45", enStock: false, qteEnStock: "0" },
    { name: "Webcam", price: "60", enStock: true, qteEnStock: "8" },
  ];

  return (
    <>
      <h1>Hello</h1>
      <Header />
      <div className="myCards">
        {produits.length !== 0 ? produits.map((p) => <Card {...p} />) : "Il n y as aucune projet"}
      </div>
    </>

    // C'est Un Commentaire
  );
}

export default App;
