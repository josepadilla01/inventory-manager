import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./components/home/HomePage";
import ProductsPage from "./components/product/ProductsPage";
import PlaceholderPage from "./components/common/PlaceholderPage";
import { navigationOptions } from "./components/sidebar/Sidebar";

function App() {
  return (
    <Routes>
      {/* HomePage provides the shared layout for each route. */}
      <Route element={<HomePage />}>
        <Route index element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductsPage />} />
        {/* Unimplemented navigation destinations share a placeholder. */}
        {navigationOptions
          .filter(({ path }) => path !== "/products")
          .map(({ label, path }) => (
            <Route
              key={path}
              path={path}
              element={<PlaceholderPage title={label} />}
            />
          ))}
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Route>
    </Routes>
  )
}

export default App
