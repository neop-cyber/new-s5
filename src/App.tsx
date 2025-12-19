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
                {/* Add new page routes here:
                <Route path="/blog" element={<Blog />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/projects" element={<Projects />} />
                */}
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
