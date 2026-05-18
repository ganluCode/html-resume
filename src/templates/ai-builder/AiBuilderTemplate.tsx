import { Document } from '@react-pdf/renderer';
import { PageOne } from './PageOne';
import { PageTwo } from './PageTwo';
import resumeData from '../../../resume/ai-builder.json';

export default function AiBuilderTemplate() {
  const { profile, capabilities, featuredProject, experiments, philosophy } = resumeData;
  const { careerEvolution, strengths, systemImpact, methodology, education } = resumeData;

  const emailContact = profile.contacts.find((c) => c.type === 'email');
  const footerText = `${profile.nameEn} · ${profile.title} · ${emailContact?.value ?? ''}`;

  return (
    <Document>
      <PageOne
        profile={profile}
        capabilities={capabilities}
        featuredProject={featuredProject}
        experiments={experiments}
        philosophy={philosophy}
      />
      <PageTwo
        careerEvolution={careerEvolution}
        strengths={strengths}
        systemImpact={systemImpact}
        methodology={methodology}
        education={education}
        footerText={footerText}
      />
    </Document>
  );
}
