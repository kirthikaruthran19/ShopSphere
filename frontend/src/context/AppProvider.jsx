import { AuthProvider } from "./AuthContext";
import { ProductProvider } from "./ProductContext";

const AppProvider = ({ children }) => {
  return (
    <AuthProvider>
      <ProductProvider>
        {children}
      </ProductProvider>
    </AuthProvider>
  );
};

export default AppProvider;