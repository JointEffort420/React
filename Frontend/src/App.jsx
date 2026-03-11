import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/home';
import Agenda from './pages/agenda';
import NotFound from './pages/404';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />

          {/*ALL THE OTHER PATHS OF THE SITE HERE*/}
          <Route path="/agenda" element={<Agenda />} />


          {/*NONE OF THESE PATHS FOUND
            GO TO 404
          */}
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;