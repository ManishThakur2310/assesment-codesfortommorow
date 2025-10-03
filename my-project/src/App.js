import { useEffect, useState } from 'react';
import Context from './ProductContext';
import MainContainer from './components/MainContainer';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function CallApi(url) {
      const api = await fetch(url);
      const response = await api.json();
      setData(response);
    }

    CallApi("https://jsonplaceholder.typicode.com/posts");

    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="App">
      {
        loading ?
          (
            <h2 style={{ textAlign: "center", marginTop: "20px", color: "red" }}>Loading....</h2>
          ) : (
            <Context.Provider value={{ data, setData }}>
              <MainContainer />
            </Context.Provider>
          )}
    </div>
  );
}

export default App;
