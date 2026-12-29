export const github = 'https://github.com/jaxellis';

interface Project {
  title: string;
  repo: string;
  description: string;
}

interface FeaturedProject extends Project {
  image: string;
  tech: string[];
  demo?: string;
}

export const projects: FeaturedProject[] = [
  {
    title: 'Steamy Cyanide',
    repo: 'Steamy-Cyanide',
    image: 'steam',
    description:
      'A customizable black theme for Steam with cyan accents across the Library, Store, and Friends & Chat.',
    tech: ['CSS', 'JavaScript', 'Steam'],
  },
  {
    title: 'Dune: Awakening Checklist',
    repo: 'Dune-Awakening-Unique-Checklist',
    image: 'dune',
    description:
      'Track collected schematics, find missing items, and plan your next trip across Arrakis.',
    tech: ['JavaScript', 'Node.js', 'esbuild'],
    demo: 'https://jaxellis.github.io/Dune-Awakening-Unique-Checklist/',
  },
  {
    title: 'Video Compressor',
    repo: 'Video-Compressor',
    image: 'video',
    description:
      'A command-line tool that calculates the video bitrate needed to fit a file size limit.',
    tech: ['Go', 'FFmpeg', 'CLI'],
  },
];

export const otherProjects: Project[] = [
  {
    title: 'Steamy Injector',
    repo: 'Steamy-Injector',
    description:
      'Apply CSS and JavaScript skins to Steam from the Windows system tray.',
  },
  {
    title: 'Trio Device Control',
    repo: 'Trio-Device-Control',
    description:
      'Manage cooling, lighting, and headset settings for select Corsair devices.',
  },
  {
    title: 'Steam Link App Opener',
    repo: 'Steam-Link-App-Opener',
    description:
      'Open Steam store and community links directly in the desktop app.',
  },
  {
    title: 'IMDb Template Generator',
    repo: 'Imdb_Template_Generator',
    description:
      'Turn movie information from the OMDb API into formatted BBCode for forums.',
  },
  {
    title: 'Replugged NSFW Badge',
    repo: 'replugged-nsfw-badge',
    description:
      'Add a visible warning badge to age-restricted Discord channels.',
  },
];
