import { Route, Routes } from 'react-router-dom';
import MainLayout from './layout/main-layout';
import Home from './pages/home';
import About from './pages/about';
import Shop from './pages/shop';
import Projects from './pages/projects';
import News from './pages/news';
import NotFound from './pages/not-found';
import ShopSingle from './pages/shop-single';
function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="shop" element={<Shop />} />
        <Route path="projects" element={<Projects />} />
        <Route path="news" element={<News />} />
        <Route path="shop-single/:id" element={<ShopSingle />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
