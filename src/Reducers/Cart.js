
 function cartReducer(state, action) {
  switch (action.type) {
    case "addProduct":
      return [...state, action.data]
  }
}
export default cartReducer