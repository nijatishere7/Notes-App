import "./App.css";
import { Header } from "./components/Header";
import { Notes } from "./components/Notes";

export const App = () => {
  return (
    <>
      <div className="bg-linear-to-r from-[#232526] to-[#414345] min-h-screen">
        <Header />
        <Notes />
      </div>
    </>
  );
};
