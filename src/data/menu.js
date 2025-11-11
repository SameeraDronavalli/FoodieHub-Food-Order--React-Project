
import margherita from "../assets/margarita.jpg";
import burger from "../assets/veggieburger.jpg";
import pasta from "../assets/pasta.jpg";
import fries from "../assets/frenchfries.jpg";
import biryani from "../assets/biryani.jpg";
import sandwich from "../assets/sandwich.jpg";
import dosa from "../assets/dosa.jpg";
import salad from "../assets/salad.jpg"

const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: 249,
    image: margherita,
    category: "Pizza",
    description: "Classic cheese and tomato pizza with fresh basil."
  },
  {
    id: 2,
    name: "Veggie Burger",
    price: 199,
    image: burger,
    category: "Burger",
    description: "Grilled veggie patty with lettuce, tomato, and cheese."
  },
  {
    id: 3,
    name: "Pasta Alfredo",
    price: 299,
    image: pasta,
    category: "Pasta",
    description: "Creamy Alfredo sauce with garlic and parmesan."
  },
  {
    id: 4,
    name: "French Fries",
    price: 99,
    image: fries,
    category: "Snacks",
    description: "Crispy golden fries with spicy mayo dip."
  },
  {
    id: 5,
    name: "Hyderabadi Biryani",
    price: 349,
    image: biryani,
    category: "Main Course",
    description: "Spicy aromatic rice with tender marinated chicken."
  },
  {
    id: 6,
    name: "Grilled Sandwich",
    price: 149,
    image: sandwich,
    category: "Snacks",
    description: "Cheesy grilled sandwich with veggies and sauce."
  },
  {
    id: 7,
    name: "Masala Dosa",
    price: 179,
    image: dosa,
    category: "South Indian",
    description: "Crispy dosa filled with spicy mashed potatoes."
  },
  {
    id: 8,
    name: "Green Salad",
    price: 129,
    image: salad,
    category: "Healthy",
    description: "Fresh veggies with olive oil and lemon dressing."
  }
];

export default menu;
