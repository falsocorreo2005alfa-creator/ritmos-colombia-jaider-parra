import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import { regions } from './data/regions'
import { SITE } from './data/site'
import { useNavigation } from './hooks/useNavigation'
import HomePage from './pages/HomePage'
import RegionPage from './pages/RegionPage'

/** Raíz de la aplicación: elige la vista según la región abierta. */
export default function App() {
  const { region, goHome, selectRegion, goToGuidesAndVideos } = useNavigation(regions, SITE.title)

  return (
    <div className="app">
      <Header activeView={region ? 'region' : 'home'} onGoHome={goHome} onGoGuidesAndVideos={goToGuidesAndVideos} />
      {region ? (
        // `key` reinicia el estado de la vista (p. ej. el ritmo abierto) al cambiar de región.
        <RegionPage key={region.id} region={region} regions={regions} onSelectRegion={selectRegion} onGoHome={goHome} />
      ) : (
        <HomePage onSelectRegion={selectRegion} />
      )}
      <Footer />
    </div>
  )
}
