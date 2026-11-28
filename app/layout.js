
import "./globals.css";
import PortfolioLayout from "./components/PortfolioLayout";

export const metadata = {
  title: "MyPortfolio",
  description: "John Clark Jaque - Personal Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <PortfolioLayout>
          {children}
        </PortfolioLayout>
      </body>
    </html>
  );
}
