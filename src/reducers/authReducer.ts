export const authInitialState = {
  user: null,
  isAuthenticated: false
};

export const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        user: action.payload,
        isAuthenticated: true
      };

    case "LOGOUT":
      return {
        user: null,
        isAuthenticated: false
      };

    default:
      return state;
  }
};
