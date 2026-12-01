import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import '@/assets/styles/App.css'
import '@/assets/styles/ui/index.css'
import App from './App.tsx'
import Home from './pages/Home.tsx'
import Counter from './pages/Counter.tsx'
import Editor from './pages/Editor.tsx'

// MediaPipe 体积不小，按需加载，别拖累其它页面的首屏
const Gesture = lazy(() => import('./pages/Gesture.tsx'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* hash 路由：静态托管没有前端路由回退，刷新/直接分享子页面才不 404 */}
    <HashRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path="counter" element={<Counter />} />
          <Route path="editor" element={<Editor />} />
          <Route
            path="gesture"
            element={
              <Suspense fallback={null}>
                <Gesture />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
)
