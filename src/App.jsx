import { Route, Routes, useParams } from 'react-router-dom';
import Guard from './components/Guard.jsx';
import Layout from './components/Layout.jsx';
import About from './pages/About.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import AgentPanel from './pages/AgentPanel.jsx';
import Agents from './pages/Agents.jsx';
import Auth from './pages/Auth.jsx';
import Blog from './pages/Blog.jsx';
import Contact from './pages/Contact.jsx';
import Detail from './pages/Detail.jsx';
import Home from './pages/Home.jsx';
import Listings from './pages/Listings.jsx';
import NotFound from './pages/NotFound.jsx';
import UserPanel from './pages/UserPanel.jsx';

// Kategori değişince filtre durumu sıfırlansın diye key kullanılır
function ListingsRoute() {
  const { filter } = useParams();
  return <Listings key={filter || 'all'} filter={filter} />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="ilanlar" element={<ListingsRoute />} />
        <Route path="ilanlar/:filter" element={<ListingsRoute />} />
        <Route path="ilan/:id" element={<Detail />} />
        <Route path="danismanlar" element={<Agents />} />
        <Route path="hakkimizda" element={<About />} />
        <Route path="blog" element={<Blog />} />
        <Route path="iletisim" element={<Contact />} />
        <Route path="giris" element={<Auth />} />
        <Route path="kayit" element={<Auth reg />} />
        <Route path="panel" element={<Guard role="user"><UserPanel /></Guard>} />
        <Route path="danisman-paneli" element={<Guard role="agent"><AgentPanel /></Guard>} />
        <Route path="admin-paneli" element={<Guard role="admin"><AdminPanel /></Guard>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
