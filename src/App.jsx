import { Layout } from "./components/Layout";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import ItemListContainer from "./components/ItemList/ItemListContainer";
import Contact from "./components/ContactForm/Contact";
import ProductDetail from "./components/ItemList/ProductDetail";
import CartView from "./components/Cart/CartView";
import Management from "./components/Management/Management";
import LoginContainer from "./components/Login/LoginContainer";
import RegisterContainer from "./components/Register/RegisterContainer";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Profile from "./components/Profile/Profile";
import Favorites from "./components/FavoritesList/FavoritesList";
import { Toaster } from "sonner";
import toastStyles from "./Toast.module.css";
import Reviews from "./components/Reviews/Reviews";
import AboutUs from "./components/AboutUs/AboutUs";

function App() {
  return (
    <>
      <Toaster
        position="bottom-right"
        expand={true}
        duration={2000}
        toastOptions={{
          classNames: {
            toast: toastStyles.toastBase,
            success: toastStyles.toastSuccess,
            error: toastStyles.toastError,
            title: toastStyles.toastTitle,
            icon: toastStyles.toastIcon,
          },
        }}
      />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/productos-dietetica/:id" element={<ProductDetail />} />
          <Route path="/" element={<Home />} />
          <Route path="/offers" element={<ItemListContainer />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart-view" element={<CartView />} />
          <Route path="/login" element={<LoginContainer />} />
          <Route path="/register" element={<RegisterContainer />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/reviews" element={<Reviews />}></Route>
          <Route path="/aboutus" element={<AboutUs />}></Route>
          <Route
            path="/management"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <Management />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
