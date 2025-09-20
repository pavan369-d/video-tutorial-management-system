import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { VideoTutorialIndex } from './pages/video-tutorial-index.jsx'

import {Provider} from "react-redux"
import store from './store/store.jsx'
import {CookiesProvider} from "react-cookie"
createRoot(document.getElementById('root')).render(
  <CookiesProvider>
    <Provider store={store}>

    <VideoTutorialIndex />
    </Provider>
  </CookiesProvider>
 
)
