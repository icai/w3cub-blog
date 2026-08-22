import Layout from './Layout.vue'
import type { Theme } from 'vitepress'
import './styles/main.scss'

import BlogIndex from './components/BlogIndex.vue'
import BlogArchives from './components/BlogArchives.vue'
import BlogCategories from './components/BlogCategories.vue'
import BlogTags from './components/BlogTags.vue'
import TaxonomyPage from './components/TaxonomyPage.vue'
import ToolPage from './components/ToolPage.vue'
import ToolsPage from './components/ToolsPage.vue'
import SlidesPage from './components/SlidesPage.vue'
import SlidesDeck from './components/SlidesDeck.vue'
import RedirectPage from './components/RedirectPage.vue'
import RecentPosts from './components/RecentPosts.vue'
import KeyCodeTool from './components/tools/KeyCodeTool.vue'
import EasingTool from './components/tools/EasingTool.vue'
import PinyinTool from './components/tools/PinyinTool.vue'
import JsPackerTool from './components/tools/JsPackerTool.vue'
import JsonYamlTool from './components/tools/JsonYamlTool.vue'
import JsHtmlTool from './components/tools/JsHtmlTool.vue'
import HtmlCodeTool from './components/tools/HtmlCodeTool.vue'
import HighlightTool from './components/tools/HighlightTool.vue'
import CssPackerTool from './components/tools/CssPackerTool.vue'
import GoogleHostsTool from './components/tools/GoogleHostsTool.vue'
import HtmlPage from './components/tools/HtmlPage.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('BlogIndex', BlogIndex)
    app.component('BlogArchives', BlogArchives)
    app.component('BlogCategories', BlogCategories)
    app.component('BlogTags', BlogTags)
    app.component('TaxonomyPage', TaxonomyPage)
    app.component('ToolPage', ToolPage)
    app.component('ToolsPage', ToolsPage)
    app.component('SlidesPage', SlidesPage)
    app.component('SlidesDeck', SlidesDeck)
    app.component('RedirectPage', RedirectPage)
    app.component('RecentPosts', RecentPosts)
    app.component('KeyCodeTool', KeyCodeTool)
    app.component('EasingTool', EasingTool)
    app.component('PinyinTool', PinyinTool)
    app.component('JsPackerTool', JsPackerTool)
    app.component('JsonYamlTool', JsonYamlTool)
    app.component('JsHtmlTool', JsHtmlTool)
    app.component('HtmlCodeTool', HtmlCodeTool)
    app.component('HighlightTool', HighlightTool)
    app.component('CssPackerTool', CssPackerTool)
    app.component('GoogleHostsTool', GoogleHostsTool)
    app.component('HtmlPage', HtmlPage)
  },
} satisfies Theme
