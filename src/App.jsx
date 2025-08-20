// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useLocation,
//   Navigate,
// } from "react-router-dom";
// import { Home, Auth, Orders, Tables, Menu, Dashboard } from "./pages";
// import Header from "./components/shared/Header";
// import { useSelector } from "react-redux";
// import useLoadData from "./hooks/useLoadData";
// import FullScreenLoader from "./components/shared/FullScreenLoader"

// function Layout() {
//   const isLoading = useLoadData();
//   const location = useLocation();
//   const hideHeaderRoutes = ["/auth"];
//   const { isAuth } = useSelector(state => state.user);

//   if(isLoading) return <FullScreenLoader />

//   return (
//     <>
//       {!hideHeaderRoutes.includes(location.pathname) && <Header />}
//       <Routes>
//         <Route path="/payment-return" element={<PaymentReturn/>} />
//         <Route
//           path="/"
//           element={
//             <ProtectedRoutes>
//               <Home />
//             </ProtectedRoutes>
//           }
//         />
//         <Route path="/auth" element={isAuth ? <Navigate to="/" /> : <Auth />} />
//         <Route
//           path="/orders"
//           element={
//             <ProtectedRoutes>
//               <Orders />
//             </ProtectedRoutes>
//           }
//         />
//         <Route
//           path="/tables"
//           element={
//             <ProtectedRoutes>
//               <Tables />
//             </ProtectedRoutes>
//           }
//         />
//         <Route
//           path="/menu"
//           element={
//             <ProtectedRoutes>
//               <Menu />
//             </ProtectedRoutes>
//           }
//         />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoutes>
//               <Dashboard />
//             </ProtectedRoutes>
//           }
//         />
//         <Route path="*" element={<div>Not Found</div>} />
//       </Routes>
//     </>
//   );
// }

// function ProtectedRoutes({ children }) {
//   const { isAuth } = useSelector((state) => state.user);
//   if (!isAuth) {
//     return <Navigate to="/auth" />;
//   }

//   return children;
// }

// function App() {
//   installEsewaShim();
//   return (
//     <Router>
//       <Layout />
//     </Router>
//   );
// }
// function App() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <div className="p-6 bg-white rounded-xl shadow-md text-center">
//         <h1 className="text-3xl font-bold text-green-600 mb-4">
//           Restaurant POS 🍴
//         </h1>
//         <p className="text-gray-700">
//           Frontend is working! Now we can build the dashboard, tables, orders, and
//           eSewa integration here.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default App;


import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { Home, Auth, Orders, Tables, Menu, Dashboard } from "./pages";
import Header from "./components/shared/Header";
import { useSelector } from "react-redux";
import useLoadData from "./hooks/useLoadData";
import FullScreenLoader from "./components/shared/FullScreenLoader";
import PaymentReturn from "./pages/PaymentReturn";
// import installEsewaShim from "./utils/esewaShim";

function Layout() {
  const isLoading = useLoadData();
  const location = useLocation();
  const hideHeaderRoutes = ["/auth"];
  const { isAuth } = useSelector((state) => state.user || {}); // ✅ prevent crash if user undefined

  if (isLoading) return <FullScreenLoader />;

  return (
    <>
      {!hideHeaderRoutes.includes(location.pathname) && <Header />}
      <Routes>
        <Route path="/payment-return" element={<PaymentReturn />} />
        <Route
          path="/"
          element={
            <ProtectedRoutes>
              <Home />
            </ProtectedRoutes>
          }
        />
        <Route path="/auth" element={isAuth ? <Navigate to="/" /> : <Auth />} />
        <Route
          path="/orders"
          element={
            <ProtectedRoutes>
              <Orders />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/tables"
          element={
            <ProtectedRoutes>
              <Tables />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/menu"
          element={
            <ProtectedRoutes>
              <Menu />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes>
              <Dashboard />
            </ProtectedRoutes>
          }
        />
        <Route path="*" element={<div>Not Found</div>} />
      </Routes>
    </>
  );
}

function ProtectedRoutes({ children }) {
  const { isAuth } = useSelector((state) => state.user || {}); // ✅ safe access
  if (!isAuth) {
    return <Navigate to="/auth" />;
  }
  return children;
}

function App() {
  // installEsewaShim();
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
