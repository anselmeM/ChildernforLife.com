import React from 'react';
import cleanWater from '../../assets/clean_water.jpg';
import PageSEO from '../../components/PageSEO';
import VolunteerApplyForm from '../../components/VolunteerApplyForm';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';

export default function Volunteer() {
  return (
    <div>
      <PageSEO title="Become a Volunteer" description="Join a global network of skills-sharing and action. Volunteer with Children for Life." path="/volunteer" />

      <PageHero
        image={cleanWater}
        eyebrow="Take Action"
        title="Become A Volunteer"
        lede="Join a global network of skills-sharing and action"
        back={{ to: '/', label: 'Back to Home' }}
      />

      <Section width="narrow">
        <p className="mb-10 text-center text-lg font-medium leading-relaxed text-stone-600">
          Ready to make a difference? Fill out the inquiry form below, and our recruitment team will get in touch with you about matching placements.
        </p>
        <VolunteerApplyForm />
      </Section>
    </div>
  );
}
