/* ---------- shared pieces ---------- */

export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
  siteName: string;
}

export interface SeoData {
  title: string;
  description: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
}

export interface HeadingData {
  title: string;
  titleHighlight: string;
  text?: string;
}

export interface TextItem {
  id: string;
  title: string;
  text: string;
}

export interface OptionItem {
  id: string;
  label: string;
}

export interface FactItem {
  id: string;
  label: string;
  value: string;
}

export interface PhotoItem {
  id: string;
  image: string;
  imageAlt: string;
}

export interface FormField {
  label: string;
  placeholder: string;
  options?: string[];
}

export interface SuccessData {
  title: string;
  message: string;
}

/* ---------- common: header, footer, breadcrumb ---------- */

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  footerLabel?: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  phoneText: string;
  phoneUrl: string;
  buttonText: string;
  buttonUrl: string;
  navLinks: LinkItem[];
}

export interface LinkGroup {
  id: string;
  title: string;
  links: LinkItem[];
}

export interface NewsletterData {
  title: string;
  text: string;
  label: string;
  placeholder: string;
  button: string;
  sendingText: string;
  success: SuccessData;
  closeLabel: string;
}

export interface FooterData {
  description: string;
  newsletter: NewsletterData;
  socialLabel: string;
  socialLinks: SocialLink[];
  linkGroups: LinkGroup[];
  contactTitle: string;
  contactIds: string[];
  bottomLinks: LinkItem[];
  copyrightText: string;
  poweredBy: { text: string; label: string; url: string };
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  seo: SeoData;
  paths: BreadcrumbPath[];
}

export interface GlobalUIData {
  breadcrumbLabel: string;
  breadcrumbSeparatorIcon: string;
}

/* ---------- sections ---------- */

export interface HeroData {
  title: string;
  text: string;
  photos: PhotoItem[];
}

export interface AboutUsData extends HeadingData {
  paragraphs: string[];
  image: string;
  imageAlt: string;
  figures: FactItem[];
  buttonText: string;
  buttonUrl: string;
}

export interface IncludedData extends HeadingData {
  image: string;
  imageAlt: string;
  items: TextItem[];
}

export interface TextListData extends HeadingData {
  items: TextItem[];
}

export interface TimelineData extends HeadingData {
  items: (TextItem & { year: string })[];
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  text: string;
  days: number;
  price: number;
  season: string;
  image: string;
  imageAlt: string;
  /** "best", "good" or "quiet" for each month, January first */
  months: string[];
  url: string;
}

export interface DestinationLabels {
  season: string;
  from: string;
  currency: string;
  days: string;
}

export interface DestinationsData extends HeadingData {
  labels: DestinationLabels;
  buttonText?: string;
  buttonUrl?: string;
  filterLabel?: string;
  allLabel?: string;
  filters?: OptionItem[];
  destinationIds?: string[];
  items?: DestinationItem[];
}

export interface DestinationDetailData extends HeadingData {
  paragraphs: string[];
  image: string;
  imageAlt: string;
}

export interface DestinationHighlightsData extends HeadingData {
  items: (TextItem & { tag: string; image: string; imageAlt: string })[];
}

export interface RegionsData extends HeadingData {
  items: (TextItem & { image: string; imageAlt: string })[];
}

export interface PackageItem {
  id: string;
  title: string;
  country: string;
  region: string;
  days: number;
  group: number;
  price: number;
  image: string;
  imageAlt: string;
  route: string[];
  url?: string;
}

export interface PackageLabels {
  days: string;
  group: string;
  from: string;
  perPerson: string;
  currency: string;
  details?: string;
}

export interface PackagesData extends HeadingData {
  labels: PackageLabels;
  packageIds?: string[];
  buttonText?: string;
  buttonUrl?: string;
  filterLabel?: string;
  allLabel?: string;
  filters?: OptionItem[];
  items?: PackageItem[];
}

export interface TripTypeItem extends TextItem {
  length: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface TripTypesData extends HeadingData {
  buttonText?: string;
  buttonUrl?: string;
  items?: TripTypeItem[];
}

export interface TripTypeDetailData extends HeadingData {
  paragraphs: string[];
  image: string;
  imageAlt: string;
  packTitle: string;
  pack: string[];
}

export interface GradesData extends HeadingData {
  columns: { grade: string; distance: string; climb: string; suits: string };
  items: { id: string; grade: string; distance: string; climb: string; suits: string }[];
}

export interface MonthItem {
  id: string;
  name: string;
  short: string;
}

export interface BestTimeData extends HeadingData {
  buttonText: string;
  buttonUrl: string;
  monthsLabel: string;
  defaultMonth: string;
  months: (MonthItem & {
    title: string;
    places: { destinationId: string; temperature: string; note: string }[];
  })[];
}

export interface SeasonChartData extends HeadingData {
  countryLabel: string;
  legend: OptionItem[];
  months: MonthItem[];
}

export interface JourneyData extends HeadingData {
  image: string;
  imageAlt: string;
  buttonText: string;
  buttonUrl: string;
  stops: (TextItem & { days: string })[];
}

export interface CruiseItem extends TextItem {
  image: string;
  imageAlt: string;
  length: string;
  from: string;
  size: string;
  season: string;
  price: number;
  url: string;
}

export interface CruisesData extends HeadingData {
  labels: {
    length: string;
    from: string;
    size: string;
    season: string;
    price: string;
    currency: string;
    perPerson: string;
    button: string;
  };
  items: CruiseItem[];
}

export interface RailItem extends TextItem {
  image: string;
  imageAlt: string;
  route: string[];
  length: string;
  season: string;
  price: number;
  url: string;
}

export interface RailJourneysData extends HeadingData {
  labels: {
    length: string;
    season: string;
    price: string;
    currency: string;
    perPerson: string;
    button: string;
  };
  items: RailItem[];
}

export interface GroupDeparturesData extends HeadingData {
  columns: { date: string; trip: string; days: string; leader: string; price: string; places: string };
  daysText: string;
  currency: string;
  placesText: string;
  fullText: string;
  buttonText: string;
  waitText: string;
  buttonUrl: string;
  items: { id: string; date: string; packageId: string; leader: string; places: number }[];
}

export interface OffersData extends HeadingData {
  labels: { days: string; save: string; ends: string; currency: string; perPerson: string; button: string };
  items: (TextItem & {
    image: string;
    imageAlt: string;
    days: number;
    was: number;
    now: number;
    ends: string;
    url: string;
  })[];
}

export interface TeamData extends HeadingData {
  buttonText: string;
  buttonUrl: string;
  items: { id: string; name: string; role: string; text: string; image: string; imageAlt: string }[];
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  trip: string;
  text: string;
  image: string;
  imageAlt: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsData extends HeadingData {
  listLabel: string;
  buttonText: string;
  buttonUrl: string;
  items: ReviewItem[];
}

export interface ReviewsData extends HeadingData {
  figures?: { id: string; value: string; label: string }[];
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  date: string;
  readTime: string;
  url: string;
}

export interface BlogsData extends HeadingData {
  buttonText: string;
  buttonUrl: string;
  items?: BlogItem[];
}

export interface BlogDetailData {
  image: string;
  imageAlt: string;
  author: { name: string; role: string; image: string; imageAlt: string };
  date: string;
  readTime: string;
  intro: string;
  sections: TextItem[];
  quote: string;
  contentsTitle: string;
  budgetTitle: string;
  budget: FactItem[];
  budgetNote: string;
  cta: { title: string; text: string; buttonText: string; buttonUrl: string };
}

export interface ServiceItem extends TextItem {
  image: string;
  imageAlt: string;
  url: string;
}

export interface ServicesData extends HeadingData {
  linkText: string;
  buttonText?: string;
  buttonUrl?: string;
  serviceIds?: string[];
  items?: ServiceItem[];
}

export interface ServiceOverviewData extends HeadingData {
  paragraphs: string[];
  image: string;
  imageAlt: string;
  quote: string;
  quoteName: string;
}

export interface ServiceFiguresData extends HeadingData {
  items: (TextItem & { value: string; unit: string })[];
}

export interface ContactRoutesData extends HeadingData {
  items: (TextItem & { reply: string; linkText: string; url: string })[];
}

export interface VisaHelpData extends HeadingData {
  searchLabel: string;
  searchPlaceholder: string;
  emptyText: string;
  columns: { country: string; entry: string; passport: string; apply: string };
  items: { id: string; country: string; entry: string; passport: string; apply: string }[];
  note: string;
}

export interface OpenRolesData extends HeadingData {
  columns: { role: string; team: string; location: string; type: string };
  buttonText: string;
  items: (TextItem & { team: string; location: string; type: string; url: string })[];
}

export interface ProcessData extends HeadingData {
  items: (TextItem & { time: string })[];
}

export interface GalleryItem extends PhotoItem {
  caption: string;
  category: string;
}

export interface GalleryData extends HeadingData {
  buttonText?: string;
  buttonUrl?: string;
  filterLabel?: string;
  allLabel?: string;
  filters?: OptionItem[];
  viewer: {
    label: string;
    openLabel: string;
    closeLabel: string;
    previousLabel: string;
    nextLabel: string;
    countText: string;
  };
  items?: GalleryItem[];
}

export interface FaqGroup extends OptionItem {
  items: { id: string; question: string; answer: string }[];
}

export interface FaqData extends HeadingData {
  filterLabel?: string;
  questionIds?: string[];
  groups?: FaqGroup[];
}

export interface CtaData {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
}

export interface ContactData extends HeadingData {
  contactIds: string[];
  map: { title: string; url: string };
  form: {
    title: string;
    fields: { name: FormField; email: FormField; phone: FormField; topic: FormField; message: FormField };
    buttonText: string;
    sendingText: string;
    closeLabel: string;
    success: SuccessData;
  };
}

export interface BookingData extends HeadingData {
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    trip: FormField;
    date: FormField;
    travellers: FormField;
  };
  /** the last choice in the list of trips, after the packages */
  otherTrip: string;
  buttonText: string;
  sendingText: string;
  closeLabel: string;
  success: SuccessData;
  side: { title: string; items: TextItem[]; helpTitle: string; helpText: string; helpUrl: string };
}

export interface GiftCardsData extends HeadingData {
  amountLabel: string;
  currency: string;
  amounts: number[];
  defaultAmount: number;
  card: { label: string; toLabel: string; fallbackName: string; note: string };
  fields: {
    name: FormField;
    email: FormField;
    recipient: FormField;
    recipientEmail: FormField;
    date: FormField;
    message: FormField;
  };
  buttonText: string;
  sendingText: string;
  closeLabel: string;
  success: SuccessData;
}

export interface LegalContentData {
  updatedText: string;
  contentsTitle: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
}

export interface SitemapData {
  groups: LinkGroup[];
}

export interface NotFoundData extends HeadingData {
  code: string;
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  seo: SeoData;
}

/* ---------- templates.json ---------- */

export interface CommonData {
  theme: ThemeData;
  metadata: SiteMetadataData;
  globalUI: GlobalUIData;
  company: CompanyData;
  aboutBreadcrumb: BreadcrumbData;
  destinationsBreadcrumb: BreadcrumbData;
  destinationDetailBreadcrumb: BreadcrumbData;
  packagesBreadcrumb: BreadcrumbData;
  tripTypesBreadcrumb: BreadcrumbData;
  tripTypeDetailBreadcrumb: BreadcrumbData;
  cruisesBreadcrumb: BreadcrumbData;
  railBreadcrumb: BreadcrumbData;
  departuresBreadcrumb: BreadcrumbData;
  offersBreadcrumb: BreadcrumbData;
  servicesBreadcrumb: BreadcrumbData;
  serviceDetailBreadcrumb: BreadcrumbData;
  visaBreadcrumb: BreadcrumbData;
  careersBreadcrumb: BreadcrumbData;
  whenToGoBreadcrumb: BreadcrumbData;
  howItWorksBreadcrumb: BreadcrumbData;
  galleryBreadcrumb: BreadcrumbData;
  teamBreadcrumb: BreadcrumbData;
  reviewsBreadcrumb: BreadcrumbData;
  blogBreadcrumb: BreadcrumbData;
  blogDetailBreadcrumb: BreadcrumbData;
  faqBreadcrumb: BreadcrumbData;
  contactBreadcrumb: BreadcrumbData;
  bookBreadcrumb: BreadcrumbData;
  giftBreadcrumb: BreadcrumbData;
  privacyBreadcrumb: BreadcrumbData;
  termsBreadcrumb: BreadcrumbData;
  cancellationBreadcrumb: BreadcrumbData;
  sitemapBreadcrumb: BreadcrumbData;
  Footer: FooterData;
}

export interface SectionsData {
  Header?: { variants: { TravelHeader1: HeaderData } };
  Hero?: { variants: { TravelHero1: HeroData } };
  AboutUs?: { variants: { TravelAboutUs1: AboutUsData } };
  Included?: { variants: { TravelIncluded1: IncludedData; TravelIncluded2?: IncludedData } };
  OpenRoles?: { variants: { TravelOpenRoles1: OpenRolesData } };
  Values?: { variants: { TravelValues1: TextListData; TravelValues2?: TextListData } };
  Timeline?: { variants: { TravelTimeline1: TimelineData } };
  Team?: { variants: { TravelTeam1: TeamData } };
  Destinations?: { variants: { TravelDestinations1: DestinationsData; TravelDestinations2: DestinationsData; TravelDestinations3?: DestinationsData } };
  DestinationDetail?: { variants: { TravelDestinationDetail1: DestinationDetailData } };
  DestinationHighlights?: { variants: { TravelDestinationHighlights1: DestinationHighlightsData } };
  DestinationTips?: { variants: { TravelDestinationTips1: TextListData } };
  Regions?: { variants: { TravelRegions1: RegionsData } };
  Packages?: {
    variants: {
      TravelPackages1: PackagesData;
      TravelPackages2: PackagesData;
      TravelPackages4: PackagesData;
      TravelPackages5: PackagesData;
    };
  };
  TripTypes?: { variants: { TravelTripTypes1: TripTypesData; TravelTripTypes2: TripTypesData } };
  TripTypeDetail?: { variants: { TravelTripTypeDetail1: TripTypeDetailData } };
  Grades?: { variants: { TravelGrades1: GradesData } };
  BestTime?: { variants: { TravelBestTime1: BestTimeData } };
  SeasonChart?: { variants: { TravelSeasonChart1: SeasonChartData } };
  Journey?: { variants: { TravelJourney1: JourneyData } };
  Cruises?: { variants: { TravelCruises1: CruisesData } };
  CabinGuide?: { variants: { TravelCabinGuide1: TextListData } };
  RailJourneys?: { variants: { TravelRailJourneys1: RailJourneysData } };
  GroupDepartures?: { variants: { TravelGroupDepartures1: GroupDeparturesData } };
  Offers?: { variants: { TravelOffers1: OffersData } };
  Testimonials?: { variants: { TravelTestimonials1: TestimonialsData } };
  Reviews?: { variants: { TravelReviews1: ReviewsData } };
  Blogs?: { variants: { TravelBlogs1: BlogsData; TravelBlogs2: BlogsData } };
  BlogGrid?: { variants: { TravelBlogGrid1: HeadingData } };
  BlogDetail?: { variants: { TravelBlogDetail1: BlogDetailData } };
  Services?: { variants: { TravelServices1: ServicesData; TravelServices2: ServicesData; TravelServices3?: ServicesData } };
  ServiceOverview?: { variants: { TravelServiceOverview1: ServiceOverviewData } };
  ServiceFigures?: { variants: { TravelServiceFigures1: ServiceFiguresData } };
  VisaHelp?: { variants: { TravelVisaHelp1: VisaHelpData } };
  Process?: { variants: { TravelProcess1: ProcessData; TravelProcess2: ProcessData; TravelProcess3?: ProcessData } };
  Gallery?: { variants: { TravelGallery1: GalleryData; TravelGallery2?: GalleryData } };
  Faq?: { variants: { TravelFaq1: FaqData; TravelFaq2: FaqData } };
  Cta?: { variants: { TravelCta1: CtaData; TravelCta2?: CtaData } };
  Contact?: { variants: { TravelContact1: ContactData } };
  ContactRoutes?: { variants: { TravelContactRoutes1: ContactRoutesData } };
  Booking?: { variants: { TravelBooking1: BookingData } };
  GiftCards?: { variants: { TravelGiftCards1: GiftCardsData } };
  GiftTerms?: { variants: { TravelGiftTerms1: TextListData } };
  LegalContent?: { variants: { TravelLegal1: LegalContentData; TravelLegal2: LegalContentData; TravelLegal3: LegalContentData } };
  Sitemap?: { variants: { TravelSitemap1: SitemapData } };
  NotFound?: { variants: { TravelNotFound1: NotFoundData } };
}

export interface TemplateComponentsData {
  [template: string]: {
    shared: { Header: string; Footer: string };
    pages: Record<string, { components: { key: string; component: string }[] }>;
  };
}

export interface TrevantoTemplateData {
  common: CommonData;
  categories: {
    TravelTourism: {
      sections: SectionsData;
      templateComponents: TemplateComponentsData;
    };
  };
}
