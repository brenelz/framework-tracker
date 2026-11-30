import { pageRoutes } from 'virtual:file-routes'
import { createRouter, intentPreload } from '@solidjs/router'
import { fileRoutes } from '@solidjs/router/fs'
import { Loading } from 'solid-js'

const Router = createRouter({
  routes: fileRoutes(pageRoutes),
  preloadLinks: intentPreload(),
})

export default function App() {
  return <Router>{(props) => <Loading>{props.children}</Loading>}</Router>
}
