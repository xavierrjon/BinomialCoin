import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ROUTES } from '@/constants/routes';

import Home from '@/pages/Home';
import Simulator from '@/pages/Simulator';
import Learn from '@/pages/Learn';
import Calculator from '@/pages/Calculator';
import Comparison from '@/pages/Comparison';
import Quiz from '@/pages/Quiz';
import About from '@/pages/About';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.simulator} element={<Simulator />} />
            <Route path={ROUTES.learn} element={<Learn />} />
            <Route path={ROUTES.calculator} element={<Calculator />} />
            <Route path={ROUTES.comparison} element={<Comparison />} />
            <Route path={ROUTES.quiz} element={<Quiz />} />
            <Route path={ROUTES.about} element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
