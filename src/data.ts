// Nav type
export type navLinkType = {
  label: string;
  url: string;
};

// Nav
const navLinks = [
  {
    label: 'Services',
    url: '#services',
  },
  {
    label: 'Projects',
    url: '#works',
  },
  {
    label: 'About',
    url: '#about-me-section',
  },
 
  {
    label: 'Contact',
    url: '#contact-section',
  },
];
const navbarLinks = [
  {
    label: 'Home',
    url: '#app',
  },
  ...navLinks,
];

const socialLinks = [
  {
    label: 'X',
    url: 'https://x.com/aayushmaaaaaaaa',
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/__aayushma___/',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/aayushma8',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aayushma-bhusal-4870aa265/',
  },
];

const resourceLinks = [
  {
    label: 'Case Studies',
    url: 'https://aayushma8.notion.site/Hi-I-m-Aayushma-3b4ef8dac68f80db9ec2eeced7d41935',
  },
  {
    label: 'My CV',
    url: 'https://drive.google.com/file/d/1MBUl8g1WmKlN3_O-1BYnym4_A2qoKS28/view?usp=sharing',
  },
];

const heroText =
  'Freelance frontend developer and UI/UX enthusiast creating thoughtful digital experiences';

const locationPlace = `27°42'02.0"N 85°19'26.0"E`;
const locationCountry = 'Nepal, Kathmandu';
// cal.com
const dataCalNamespace = '30min';
const dataCalLink = 'brhoom/30min';
const dataCalConfig =
  '{"layout":"month_view", "theme": "dark", "brand": "#8C8C73"}';

export {
  dataCalConfig,
  dataCalLink,
  dataCalNamespace,
  heroText,
  locationCountry,
  locationPlace,
  navbarLinks,
  navLinks,
  resourceLinks,
  socialLinks,
};
