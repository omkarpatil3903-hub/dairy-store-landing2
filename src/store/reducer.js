import { actionType } from "./actions";

export const initialState = {
  isLoading: false,
  error: null,
  heroData: {},
  aboutData: {},
  products: [],
  testimonials: {},
  contactData: {},
  faq: {},
};

export const reducer = (state, action) => {
  switch (action.type) {
    case actionType.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case actionType.SET_ERROR:
      return { ...state, error: action.payload };
    case actionType.SET_INITIAL_DATA:
      return {
        ...state,
        heroData: action.payload.hero || {},
        aboutData: action.payload.about || {},
        products: action.payload.products || [],
        testimonials: action.payload.testimonials || { items: [] },
        contactData: action.payload.contact || {},
        faq: action.payload.faq || { items: [] },
      };
    case actionType.ADD_TESTIMONIALS:
      return {
        ...state, // Keep the old state
        testimonials: {
          ...state.testimonials, // Keep other testimonial data
          items: [...state.testimonials.items, action.payload], // Add the new item
        },
      };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
};
