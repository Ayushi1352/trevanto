import type { TextListData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextColumns } from "@/components/ui/TextColumns";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: TextListData;
  tone?: Tone;
};

/** The habits we avoid, four short texts side by side */
export const Values = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <TextColumns items={data.items} />
      </div>
    </section>
  );
};
