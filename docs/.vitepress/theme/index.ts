import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import BrandDatabase from './components/BrandDatabase.vue'
import PlanComparator from './components/PlanComparator.vue'
import TrafficCalculator from './components/TrafficCalculator.vue'
import ClientCompatibility from './components/ClientCompatibility.vue'
import NetworkLab from './components/NetworkLab.vue'
import AiStreamingMatrix from './components/AiStreamingMatrix.vue'
import FreeVpnSelector from './components/FreeVpnSelector.vue'
import AffiliateCta from './components/AffiliateCta.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('PagefindSearch', PagefindSearch)
    app.component('BrandDatabase', BrandDatabase)
    app.component('PlanComparator', PlanComparator)
    app.component('TrafficCalculator', TrafficCalculator)
    app.component('ClientCompatibility', ClientCompatibility)
    app.component('NetworkLab', NetworkLab)
    app.component('AiStreamingMatrix', AiStreamingMatrix)
    app.component('FreeVpnSelector', FreeVpnSelector)
    app.component('AffiliateCta', AffiliateCta)
  }
} satisfies Theme
