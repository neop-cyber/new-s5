import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { NuqsAdapter } from 'nuqs/adapters/react-router'
import { Toaster } from 'sonner'
import { ThemeProvider } from './contexts/ThemeContext'
import { store } from './store'
import { Layout } from './components'
import { Home, Achievements } from './pages'

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <NuqsAdapter>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/achievements" element={<Achievements />} />
              </Routes>
            </Layout>
            <Toaster position="top-right" richColors />
          </NuqsAdapter>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  )
}

export default App
