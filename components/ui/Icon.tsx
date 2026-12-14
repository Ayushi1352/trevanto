import type { IconType } from "react-icons";
import {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiCaretDownBold,
  PiCaretRightBold,
  PiCheckBold,
  PiClock,
  PiEnvelopeSimple,
  PiFacebookLogo,
  PiInstagramLogo,
  PiListBold,
  PiMagnifyingGlassBold,
  PiMapPin,
  PiMinusBold,
  PiPhone,
  PiPlusBold,
  PiXBold,
  PiXLogo,
  PiYoutubeLogo,
} from "react-icons/pi";

type Props = {
  name: string;
  className?: string;
};

// Every icon the site can use, by the name templates.json stores. A new icon is added here once.
const icons: Record<string, IconType> = {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiCaretDownBold,
  PiCaretRightBold,
  PiCheckBold,
  PiClock,
  PiEnvelopeSimple,
  PiFacebookLogo,
  PiInstagramLogo,
  PiListBold,
  PiMagnifyingGlassBold,
  PiMapPin,
  PiMinusBold,
  PiPhone,
  PiPlusBold,
  PiXBold,
  PiXLogo,
  PiYoutubeLogo,
};

export const Icon = ({ name, className }: Props) => {
  const Component = icons[name] ?? PiCheckBold;
  return <Component className={className} aria-hidden="true" />;
};
