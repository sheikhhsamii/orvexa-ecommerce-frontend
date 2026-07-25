import {
  ContactArea,
  ContactFaqs,
  ContactHero,
  ContactTrustAndApp,
  SupportTopics,
} from "@/src/components/contact/components/ContactPageSections";

export default function Contact() {
  return (
    <>
      <ContactHero />
      <SupportTopics />
      <ContactArea />
      <ContactFaqs />
      <ContactTrustAndApp />
    </>
  );
}
