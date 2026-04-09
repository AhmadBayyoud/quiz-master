import "./App.css";
import AppHeader from "./components/AppHeader";
import MainPage from "./pages/MainPage";
import PageContextProvider from "./context/PageContextProvider";

function App() {
  return (
    <>
      <AppHeader />
      <PageContextProvider>
        <MainPage />
      </PageContextProvider>
    </>
  );
}

export default App;
