import { WishlistProvider } from "./context/WishlistContext";
import Orders from "./pages/Orders";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";
import HelpCenter from "./components/HelpCenter";
import AdminMessages from "./pages/AdminMessages";
import UserInbox from "./components/UserInbox";
import Membership from "./pages/Membership";
import FeedbackPage from "./pages/FeedbackPage";
import { FeedbackProvider } from "./context/FeedbackContext";
import PaymentSimulation from "./pages/PaymentSimulation";
import EbookReader from "./pages/EbookReader";
import EbookLibrary from "./pages/EbookLibrary";
import Services from "./pages/Services";
import Categories from "./pages/Categories";
import Wishlist from "./pages/Wishlist";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OrderTracking from "./pages/OrderTracking";
import { CartProvider } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import AddBook from "./pages/AddBook";
// ✅ IMPORT FIXED: Added missing import statement for AdminReviews component page
import AdminReviews from "./pages/AdminReviews"; 

function App() {
  return (
    <FeedbackProvider>
      <WishlistProvider>
        <CartProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/books" element={<Books />} />
                <Route path="/book/:id" element={<BookDetails />} />

                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <Cart />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  }
                />

                <Route path="/success" element={<OrderSuccess />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/feedback" element={<FeedbackPage />} />
                <Route path="/feedback/:id" element={<FeedbackPage />} />
                <Route path="/payment" element={<PaymentSimulation />} />
                <Route path="/order-tracking/:id" element={<OrderTracking />} />
                <Route path="/login" element={<Login />} />
                <Route path="/membership" element={<Membership />} />
                <Route path="/ebook/:id" element={<EbookReader />} />
                <Route path="/ebooks" element={<EbookLibrary />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/admin-reviews" element={<AdminReviews />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/track" element={<OrderTracking />} />
                <Route path="/about" element={<About />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/help" element={<HelpCenter />} />
                <Route path="/services" element={<Services />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/inbox" element={<UserInbox />} />
                <Route path="/admin/messages" element={<AdminMessages />} />

                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <Admin />
                    </ProtectedRoute>
                  }
                />

                <Route path="/add-book" element={<AddBook />} />
              </Routes>
            </Layout>
          </Router>
        </CartProvider>
      </WishlistProvider>
    </FeedbackProvider>
  );
}

export default App;