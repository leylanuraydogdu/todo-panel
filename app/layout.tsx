import "./globals.css";
import Navbar from "@/src/components/Navbar";
import { AuthProvider } from "@/src/contexts/AuthContext";
import { TodoProvider } from "@/src/contexts/TodoContext";

export const metadata = {
  title: "Todo Panel",
  description: "Frontend Challenge TODO App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <AuthProvider>
          <TodoProvider>
            <Navbar />
            {children}
          </TodoProvider>
        </AuthProvider>
      </body>
    </html>
  );
}