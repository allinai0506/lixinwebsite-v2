/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useHashRoute } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { MandatesPage } from './pages/MandatesPage';
import { MembersPage } from './pages/MembersPage';
import { PracticesPage } from './pages/PracticesPage';

export default function App() {
  const route = useHashRoute();

  const renderPage = () => {
    switch (route.page) {
      case 'about':
        return (
          <AboutPage
            initialTab={route.params.get('tab') ?? undefined}
            initialScenario={route.params.get('scenario') ?? undefined}
            initialSpecialty={route.params.get('specialty') ?? undefined}
          />
        );
      case 'practices':
        return <PracticesPage initialId={route.params.get('id') ?? undefined} />;
      case 'mandates':
        return <MandatesPage initialTab={route.params.get('tab') ?? undefined} />;
      case 'members':
        return <MembersPage />;
      case 'insights':
        return (
          <InsightsPage
            initialArticleId={route.params.get('article') ?? undefined}
            initialCategory={route.params.get('category') ?? undefined}
          />
        );
      case 'careers':
        return <CareersPage />;
      case 'contact':
        return (
          <ContactPage
            preselectedTopic={route.params.get('topic') ?? undefined}
            initialSection={route.params.get('section') ?? undefined}
          />
        );
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-neutral-900">
      <Navbar activePage={route.page} />
      <main className="flex-1 flex flex-col">{renderPage()}</main>
      <Footer />
    </div>
  );
}
