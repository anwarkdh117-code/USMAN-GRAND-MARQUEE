/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HallsSection } from './components/HallsSection';
import { PackagesSection } from './components/PackagesSection';
import { AiPlannerSection } from './components/AiPlannerSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationSection } from './components/LocationSection';
import { PromptGuideSection } from './components/PromptGuideSection';
import { BookingModal } from './components/BookingModal';
import { AdminDrawer } from './components/AdminDrawer';
import { Footer } from './components/Footer';
import { AiPlanResponse } from './types';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [promptGuideOpen, setPromptGuideOpen] = useState(false);
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);

  // Booking Modal Initial State
  const [bookingPackageName, setBookingPackageName] = useState('Gold Imperial (Rs. 3200/head)');
  const [bookingRatePerHead, setBookingRatePerHead] = useState(3200);
  const [bookingCustomDishes, setBookingCustomDishes] = useState<string[]>([]);

  const handleOpenBooking = (
    pkgName: string = 'Gold Imperial (Rs. 3200/head)',
    ratePerHead: number = 3200,
    dishes: string[] = []
  ) => {
    setBookingPackageName(pkgName);
    setBookingRatePerHead(ratePerHead);
    setBookingCustomDishes(dishes);
    setBookingModalOpen(true);
  };

  const handleApplyAiPlan = (plan: AiPlanResponse) => {
    setBookingPackageName(`${plan.recommendedHall} - Custom AI Plan`);
    setBookingRatePerHead(plan.costPerHeadPkr);
    setBookingCustomDishes(plan.suggestedMenu);
    setBookingModalOpen(true);
  };

  const scrollToAiPlanner = () => {
    const el = document.getElementById('ai-planner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950 overflow-x-hidden">
      
      {/* Frosted Glass Ambient Glowing Mesh Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] rounded-full bg-amber-500/15 blur-[140px]" />
        <div className="absolute top-[25%] -right-[15%] w-[700px] h-[700px] rounded-full bg-purple-600/15 blur-[160px]" />
        <div className="absolute top-[55%] left-[10%] w-[650px] h-[650px] rounded-full bg-emerald-500/12 blur-[150px]" />
        <div className="absolute -bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-amber-600/15 blur-[140px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation Header */}
        <Navbar
          onOpenBooking={() => handleOpenBooking()}
          onOpenPromptGuide={() => setPromptGuideOpen(true)}
          onOpenAdmin={() => setAdminDrawerOpen(true)}
        />

        {/* Main Content Sections */}
        <main>
          <Hero
            onOpenBooking={() => handleOpenBooking()}
            onOpenAiPlanner={scrollToAiPlanner}
          />

          <HallsSection
            onSelectHallBooking={(hallName) => handleOpenBooking(hallName)}
          />

          <PackagesSection
            onSelectPackageBooking={(pkgName, rate, dishes) =>
              handleOpenBooking(pkgName, rate || 3200, dishes || [])
            }
          />

          <AiPlannerSection
            onApplyAiPlan={handleApplyAiPlan}
          />

          <GallerySection />

          <TestimonialsSection />

          <LocationSection />
        </main>

        {/* Footer */}
        <Footer
          onOpenPromptGuide={() => setPromptGuideOpen(true)}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Modals & Overlays */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          initialPackage={bookingPackageName}
          initialRatePerHead={bookingRatePerHead}
          initialDishes={bookingCustomDishes}
        />

        <PromptGuideSection
          isOpen={promptGuideOpen}
          onClose={() => setPromptGuideOpen(false)}
        />

        <AdminDrawer
          isOpen={adminDrawerOpen}
          onClose={() => setAdminDrawerOpen(false)}
        />
      </div>

    </div>
  );
}
