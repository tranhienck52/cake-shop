import React from 'react'
import HeroSection from './HeroSection';
import CategoryList from './CategoryList';
import FeaturedProduct from './FeaturedProducts';
import ShopHighlights from './ShopHighlights';
import AboutSection from './AboutSection';
import ScrollingAnnouncement from './ScrollingAnnouncement';


function Index() {
  return (
    <>
        <HeroSection />
        <ScrollingAnnouncement />
        <ShopHighlights />
        <CategoryList />
        <FeaturedProduct />
        <AboutSection />
    </>
  )
}

export default Index