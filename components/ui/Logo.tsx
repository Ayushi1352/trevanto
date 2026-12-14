import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type Props = {
  company: CompanyData;
  className: string;
};

/** The Trevanto logo image (templates.json → company.logo): a burgundy square with a road-shaped T, the name and the line under it */
export const Logo = ({ company, className }: Props) => (
  <Image src={company.logo} alt={company.logoAlt} width={company.logoWidth} height={company.logoHeight} quality={90} priority className={`block w-auto ${className}`} />
);
