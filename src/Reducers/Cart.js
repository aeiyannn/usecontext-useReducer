
function cartReducer(state, action) {
  switch (action.type) {
    case "addProduct":
      return [...state, action.data]
    case "deleteProduct":
      const id = action.data.id
      const updateData = state.filter((v) => {
        return v.id != id
      })
      return updateData
      case "deleteAllProduct":
      return []
  }
}
export default cartReducer