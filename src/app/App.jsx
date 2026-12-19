import { BrowserRouter } from 'react-router-dom';
import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import AppRoutes from './AppRoutes';
import '../components/layout/layout.css';

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <SiteHeader />
      <AppRoutes />
      <SiteFooter />
    </BrowserRouter>
  );
}
