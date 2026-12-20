/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { isEnglishChrome } from './lib/complianceLinks';
import { useHashRoute } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { CompliancePage } from './pages/CompliancePage';
import { ContactPage } from './pages/ContactPage';
import { EnglishPage } from './pages/EnglishPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { MandatesPage } from './pages/MandatesPage';
import { MembersPage } from './pages/MembersPage';
import { PracticesPage } from './pages/PracticesPage';
import { PrivacyPage } from './pages/PrivacyPage';

export default function App() {
  const route = useHashRoute();
  const langParam = route.params.get('lang');
  const isEnglish = isEnglishChrome(route.page, langParam);

  useEffect(() => {
    document.documentElement.lang = isEnglish ? 'en' : 'zh-CN';
  }, [isEnglish]);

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
        return (
          <PracticesPage
            initialId={route.params.get('id') ?? undefined}
            initialSection={route.params.get('section') ?? undefined}
          />
        );
      case 'mandates':
        return <MandatesPage initialTab={route.params.get('tab') ?? undefined} />;
      case 'members':
        return (
          <MembersPage
            initialGroup={route.params.get('group') ?? undefined}
            initialMemberId={route.params.get('member') ?? undefined}
          />
        );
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
      case 'en':
        return <EnglishPage />;
      case 'privacy':
        return <PrivacyPage lang={langParam === 'en' ? 'en' : 'zh'} />;
      case 'compliance':
        return <CompliancePage lang={langParam === 'en' ? 'en' : 'zh'} />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-neutral-900">
      <Navbar activePage={route.page} isEnglish={isEnglish} />
      <main className="flex-1 flex flex-col">{renderPage()}</main>
      <Footer activePage={route.page} isEnglish={isEnglish} />
    </div>
  );
}
