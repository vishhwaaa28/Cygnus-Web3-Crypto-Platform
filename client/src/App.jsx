import { Navbar, Welcome, Footer, Services, Transactions } from "./components";
import "./App.css";

const App = () => {
  return (
    <div className="min-h-screen grid grid-rows-[1fr_auto]">

      <div>
        <div className="gradient-bg-welcome">
          <Navbar />
          <Welcome />
        </div>
        <Services />
        <Transactions />
      </div>

      <Footer />
      
    </div>
  );
};

export default App;