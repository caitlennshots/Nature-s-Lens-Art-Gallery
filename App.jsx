import NavigationBar from "./components/NavigationBar.jsx";
import Motto from "./components/Motto.jsx";
import AppRoute from "./routes/AppRoute.jsx";
import Loading from "./components/Loading.jsx";
import { useContext } from "react";
import { LoadingContext } from "./context/LoadingContext.jsx";
import styles from "./App.module.css";

export default function App() {
  const { isLoading } = useContext(LoadingContext);

  return (
    <div className={styles.app}>
      <header>
        <NavigationBar />
      </header>

      <main>
        <AppRoute />
      </main>

      <footer>
        <Motto />
      </footer>

      {isLoading && <Loading />}
    </div>
  );
}
