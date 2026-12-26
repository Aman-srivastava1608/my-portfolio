import PremiumPortfolio from "./components/premium-portfolio";
import PortfolioSchema from "./components/portfolio-schema";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <><PortfolioSchema /><PremiumPortfolio /></>;
}
