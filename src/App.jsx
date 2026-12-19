import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Home from './Home';

export default function App() {
  return <>
    <SiteHeader><span aria-current="page">Home</span><span>Catalog</span></SiteHeader>
    <Home />
    <SiteFooter />
  </>;
}
