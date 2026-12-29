import AboutHero from '@/components/about/AboutHero'
import AboutHighlights from '@/components/about/AboutHighlights'
import BrandPartners from '@/components/about/BrandPartners'
import React from 'react'
import AboutCommitment from './AboutCommitment'
import HowWeWork from '@/components/home/HowWeWork'
import AboutIntro from '@/components/about/AboutIntro'

export default function About() {
    return (
        <>
            <AboutHero />
            <AboutIntro />
            <BrandPartners />
            <AboutHighlights />
            <AboutCommitment />
            <HowWeWork />
        </>
    )
}
