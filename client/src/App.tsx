/* FingPay identity-first router: complete public information architecture with product, company, markets, resources, demo, and legal routes. */
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/NotFound';
import { Route, Switch } from 'wouter';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';
import Home from './pages/Home';
import Product from './pages/Product';
import Markets from './pages/Markets';
import Company from './pages/Company';
import Resources from './pages/Resources';
import TransactionDemoPage from './pages/TransactionDemoPage';
import Security from './pages/Security';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/product" component={Product} />
      <Route path="/markets" component={Markets} />
      <Route path="/company" component={Company} />
      <Route path="/resources" component={Resources} />
      <Route path="/transaction-demo" component={TransactionDemoPage} />
      <Route path="/security" component={Security} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
