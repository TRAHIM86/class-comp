/*import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainPage } from './views/mainPage';
import { app } from './styles/styles';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navigation } from './components/navigation/navigation';
import { HeroData } from './components/heroData/heroData';
import { ErrorPage404 } from './views/errorPage404';
import { About } from './views/about';
import { ThemeProvider } from './store/ThemeContext';

export const App = () => {
  const queryClient = new QueryClient();

  // меняем на условный путь (для next + GH)
  const basename = process.env.NODE_ENV === 'production' ? '/class-comp' : '';

  return (
    <QueryClientProvider client={queryClient}>
      <div className={app}>
        <ThemeProvider>
          <BrowserRouter basename={basename}>
            <Navigation />

            <Routes>
              <Route
                path="/"
                element={<MainPage data-testid="main-page" />}
              ></Route>

              <Route
                path="/:pageId"
                element={<MainPage data-testid="main-page" />}
              >
                <Route path=":heroId" element={<HeroData />} />
              </Route>

              <Route path="/about" element={<About />} />
              <Route path="/*" element={<ErrorPage404 />} />
            </Routes>
          </BrowserRouter>
        </ThemeProvider>
      </div>
    </QueryClientProvider>
  );
};

export default App;*/
