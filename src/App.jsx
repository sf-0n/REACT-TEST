import "./App.css";
import Header from "./components/Header";
import Card from "./components/Card";

function App() {

  const produit = {name:"Clavier",price:"20", enStock:true, qteEnStock:"54"};

  const {name,price} = produit;

  console.log(name);
  console.log(price);

  const produits = [
    { id: 0, detail: { name: "Clavier", price: "20", qteEnStock: 54 }},
    { id: 1, detail: { name: "Souris", price: "15", qteEnStock: 30 }},
    { id: 2, detail: { name: "Écran", price: "150", qteEnStock: 12 }},
    { id: 3, detail: { name: "Casque", price: "45", qteEnStock: 0 }},
    { id: 4, detail: { name: "Webcam", price: "60", qteEnStock: 1 }}
  ];

  return (
    <>
      <h1>Hello</h1>
      <Header />
      <div className="myCards">
        {produits.length !== 0 ? produits.map((p) => <Card key={p.id} {...p.detail} />) : "Il n y as aucune projet"}
      </div>
    </>

    // C'est Un Commentaire
  );
}

export default App;
