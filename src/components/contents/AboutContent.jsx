import { Section } from "./Section";

const AboutContent = () => {
  return (
    <Section
      img="/lego.webp"
      alt="lego figure of amir"
      title="amir matianiu"
      subtitle='"learn everything, try everything"'
    >
      <div className="flex flex-col gap-2 max-w-[340px] leading-relaxed">
        <p>my goal in life is to become better than i was yesterday.</p>
      </div>
    </Section>
  );
};

export default AboutContent;
