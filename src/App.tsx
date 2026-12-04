/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BackToTop } from '@/src/components/BackToTop';
import { Footer } from '@/src/components/Footer';
import { MobileBottomBar } from '@/src/components/MobileBottomBar';
import { Navbar } from '@/src/components/Navbar';
import { WhatsAppButton } from '@/src/components/WhatsAppButton';
import { RouterProvider, useRouter } from '@/src/context/RouterContext';
import { AboutPage } from '@/src/pages/AboutPage';
import { BitumenSupplyPage } from '@/src/pages/BitumenSupplyPage';
import { ConstructionPage } from '@/src/pages/ConstructionPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { GalleryPage } from '@/src/pages/GalleryPage';
import { GeneralSuppliesPage } from '@/src/pages/GeneralSuppliesPage';
import { HomePage } from '@/src/pages/HomePage';
import { IndustriesPage } from '@/src/pages/IndustriesPage';
import { OilSupplyPage } from '@/src/pages/OilSupplyPage';
import { PrivacyPolicyPage } from '@/src/pages/PrivacyPolicyPage';
import { QuotationPage } from '@/src/pages/QuotationPage';
import { ResourcesPage } from '@/src/pages/ResourcesPage';
import { ServicesPage } from '@/src/pages/ServicesPage';

function PageView() {
  const { pathname } = useRouter();

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/services':
      return <ServicesPage />;
    case '/bitumen-supply':
      return <BitumenSupplyPage />;
    case '/oil-supply-and-haulage':
      return <OilSupplyPage />;
    case '/construction':
      return <ConstructionPage />;
    case '/general-supplies':
      return <GeneralSuppliesPage />;
    case '/projects-and-gallery':
      return <GalleryPage />;
    case '/industries-served':
      return <IndustriesPage />;
    case '/quotation':
      return <QuotationPage />;
    case '/resources':
      return <ResourcesPage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy-policy':
      return <PrivacyPolicyPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-[#F4F5F7] text-[#1F2937]">
        <Navbar />
        <main className="flex-1">
          <PageView />
        </main>
        <Footer />
        <MobileBottomBar />
        <WhatsAppButton />
        <BackToTop />
      </div>
    </RouterProvider>
  );
}
