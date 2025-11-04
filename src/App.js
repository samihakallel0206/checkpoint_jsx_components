import { Button, Card } from "react-bootstrap";
import "./App.css";
import Description from "./components/Description";
import Name from "./components/Name";
import Image from "./components/Image";
import Price from "./components/Price";
import BarreNav from "./components/BarreNav";
import Footer from "./components/Footer";
import parfum from "./images/lot-parfums.webp";

function App() {
  const firstName = "Talel"; //falsy: null, "", false, 0, undefind , NaN
  return (
    <div className="App">
      <BarreNav />
      <Card style={{ width: "18rem", margin: "10% auto " }}>
        <Image />
        <Card.Body>
          <Name />
          <Description />
          <Price />
          <Button variant="secondary">Ajouter au panier</Button>
        </Card.Body>
      </Card>
      {/* condition */}
      {/* {firstName ? <h1>Bonjour {firstName}</h1> : <h2>Hello there!!!</h2>}
      {firstName && <img src={parfum} alt="parfums" />} */}
      {firstName ? (
        <div>
          <h1>Bonjour {firstName}</h1>
          <img src={parfum} alt="parfums" />
        </div>
      ) : (
        <h2>Hello there!!!</h2>
      )}
      <Footer />
    </div>
  );
}

export default App;
