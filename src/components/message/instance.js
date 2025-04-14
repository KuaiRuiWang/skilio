let instances = []

function getLastTop(id) {
  const index = instances.findIndex((instance) => instance.id === id)
  // const current = instances[index]
  let prev = null
  if (index > 0) {
    prev = instances[index - 1]
  }
  if (!prev) {
    return 0
  }
  return prev.vm.exposed?.getBottom()
}

export { instances, getLastTop }
