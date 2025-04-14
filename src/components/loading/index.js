import Loading from "./Loading.vue"
import { createVNode, render } from "vue"

let instance = null
const loading = {
  show(message = "加载中") {
    if (instance) {
      return
    }
    const container = document.createElement("div")
    const vnode = createVNode(Loading, {
      message,
      onDestroy() {
        render(null, container)
      },
    })
    render(vnode, container)
    document.body.append(container.firstChild)
    instance = vnode.component
  },
  close() {
    setTimeout(() => {
      instance?.exposed?.close()
      instance = null
    }, 300)
  },

  install(app) {
    app.config.globalProperties.$loading = loading
    if (window) {
      window.$loading = loading
    }
  },
}

export default loading
