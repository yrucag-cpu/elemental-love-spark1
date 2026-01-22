import { useRef } from 'react';
import CinematicParticles from '@/components/CinematicParticles';
import CinematicHero from '@/components/CinematicHero';
import MemoryCanals from '@/components/MemoryCanals';
import SparkArchive from '@/components/SparkArchive';
import HarmonyGames from '@/components/HarmonyGames';
import BlazesBakery from '@/components/BlazesBakery';
import ElementalGarden from '@/components/ElementalGarden';
import EnhancedLetter from '@/components/EnhancedLetter';
import GrandFinale from '@/components/GrandFinale';

const Index = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-dark-gradient text-foreground overflow-x-hidden">
      <CinematicParticles />
      
      {/* Cinematic Hero with Ember & Wade */}
      <CinematicHero onEnter={handleEnter} />
      
      {/* Main Journey */}
      <div ref={contentRef}>
        {/* Memory Canals - Floating memories */}
        <MemoryCanals />
        
        {/* Spark Archive - Things I love about you */}
        <SparkArchive />
        
        {/* Harmony Games - Interactive fun */}
        <HarmonyGames />
        
        {/* Blaze's Bakery - Cake scenario */}
        <BlazesBakery />
        
        {/* Elemental Garden - Peaceful moment */}
        <ElementalGarden />
        
        {/* Enhanced Love Letter */}
        <EnhancedLetter />
        
        {/* Grand Finale - Birthday Reveal */}
        <GrandFinale />
      </div>
    </div>
  );
};

export default Index;
