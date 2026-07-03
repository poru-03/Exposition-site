import React, { useState } from "react";
import Timeline from "./components/Timeline";
import KeynoteSpeakers from "./components/KeynoteSpeakers";
import InterviewHighlights from "./components/InterviewHighlights";
import WantToBeFeaturied from "./components/WantToBeFeaturied";
import CommunityVoices from "./components/CommunityVoices";
import Partners from "./components/Partners";
import OCTeamStack from "./components/OCTeamStack";
import MarketingHero from "./components/MarketingHero";
import DeckGallery from "./components/DeckGallery";
import ContactModal from "./components/ContactModal";
import Footer from "./components/Footer";
import ExpositionHero from "./components/ExpositionHero";
import ExpositionNav from "./components/ExpositionNav";
import { BackgroundPaths } from "./components/ui/background-paths";

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const openModal = () => setIsContactModalOpen(true);
  const closeModal = () => setIsContactModalOpen(false);

  return (
    <>
      {/* Background layer stays completely fixed behind the UI flow */}
      <BackgroundPaths />

      <ExpositionNav />
      <ExpositionHero />

      <section className="homePage expo-secondary-hero" id="home">
        <MarketingHero />
      </section>

      {/* Main Feature Sections Grid Flow */}
      <Timeline />

      <KeynoteSpeakers />

      <InterviewHighlights />

      <WantToBeFeaturied type="featured" onOpenModal={openModal} />

      <CommunityVoices />

      <Partners />

      <OCTeamStack />

      <WantToBeFeaturied type="partner" onOpenModal={openModal} />

      <DeckGallery />

      <Footer />

      {/* Overlays / Portals */}
      <ContactModal isOpen={isContactModalOpen} onClose={closeModal} />
    </>
  );
}
