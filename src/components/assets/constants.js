import theAdventureCover from './img/theAdventureCover.png';
import theAdventureHero from './img/theAdventureHero.png';
import theAdventurePanelTop from './img/theAdventurePanelTop.png';
import theAdventurePanelBottom from './img/theAdventurePanelBottom.png';

import tetrisCover from './img/tetrisCover.png';
import tetrisHero from './img/tetrisHero.png';
import tetrisPanelTop from './img/tetrisPanelTop.png';
import tetrisPanelBottom from './img/tetrisPanelBottom.png';

import thryvCover from './img/thryvCover.png';
import thryvHero from './img/thryvHero.png';
import thryvAlt1 from './img/thryvAlt1.png';
import thryvAlt2 from './img/thryvAlt2.png';

// import vacationImg from './img/vacation.png';
// import geoDashImg from './img/geoDash.png';

import theNodeForgeCover from './img/theNodeForgeCover.png';
import theNodeForgeHero from './img/theNodeForgeHero.png';
import theNodeForgePanelTop from './img/theNodeForgePanelTop.png';
import theNodeForgePanelBottom from './img/theNodeForgePanelBottom.png';

import crappyBirdCover from './img/crappyBirdCover.png';
import crappyBirdHero from './img/crappyBirdHero.png';
import crappyBirdPanelTop from './img/crappyBirdPanelTop.png';
import crappyBirdPanelBottom from './img/crappyBirdPanelBottom.png';

import nightmareCover from './img/nightmareCover.png';
import nightmareHero from './img/nightmareHero.png';
import nightmarePanelTop from './img/nightmarePanelTop.png';
import nightmarePanelBottom from './img/nightmarePanelBottom.png';

import quickstopCover from './img/quickstopCover.png';
import quickstopHero from './img/quickstopHero.png';
import quickstopPanelTop from './img/quickstopPanelTop.png';
import quickstopPanelBottom from './img/quickstopPanelBottom.png';

import sseCover from './img/sseCover.png';
import sseHero from './img/sseHero.png';
import sseTop from './img/sseTop.png';
import sseBottom from './img/sseBottom.png';
import nextHolidayImg from './img/nextHoliday.png';
import nextHolidayHero from './img/nextHolidayHero.png';
import nextHolidayGameplay from './img/nextHolidayGameplay.png';
import nextHolidayGameplayAlt from './img/nextHolidayGameplayAlt.png';
import macsClassicArcadeCover from './img/macsClassicArcadeCover.png';
import macsClassicArcadeHero from './img/macsClassicArcadeHero.png';
import arcadeScatterTop from './img/arcadeScatterTop.png';
import arcadeScatterBottom from './img/arcadeScatterBottom.png';
import terminalQuestCover from './img/terminalQuestCover.png';
import terminalQuestHero from './img/terminalQuestHero.png';
import terminalQuestPanelTop from './img/terminalQuestPanelTop.png';
import terminalQuestPanelBottom from './img/terminalQuestPanelBottom.png';

import aiToolboxCover from './img/aiToolboxCover.png';
import aiToolboxHero from './img/aiToolboxHero.png';
import aiToolboxPanelTop from './img/aiToolboxPanelTop.png';
import aiToolboxPanelBottom from './img/aiToolboxPanelBottom.png';

import glitchkinsCover from './img/glitchkinsCover.png';
import glitchkinsHero from './img/glitchkinsHero.png';
import glitchkinsPanelTop from './img/glitchkinsPanelTop.png';
import glitchkinsPanelBottom from './img/glitchkinsPanelBottom.png';

import agentIslandCover from './img/agentIslandCover.png';
import agentIslandHero from './img/agentIslandHero.png';
import agentIslandPanelTop from './img/agentIslandPanelTop.png';
import agentIslandPanelBottom from './img/agentIslandPanelBottom.png';

import chartMyDataCover from './img/chartMyDataCover.png';
import chartMyDataHero from './img/chartMyDataHero.png';
import chartMyDataPanelTop from './img/chartMyDataPanelTop.png';
import chartMyDataPanelBottom from './img/chartMyDataPanelBottom.png';

import {
  UnityIcon,
  CSharpIcon,
  ReactIconColor,
  TypescriptIcon,
  JavascriptIcon,
  StorybookIcon,
  ExpressIcon,
  // PostregSQLIcon,
  NodeJSIcon,
  PythonIcon,
  // DjangoIcon,
  NextJSIcon,
} from './icons';

export const softwareDev = 'red';

export const frontendDev = 'purple';

export const gameDev = '#0703d0';

export const mobileDev = '#00DDFF';

export const integrationsDev = '#ff9500';

export const dataDev = '#34c759';

export const verdigras = '#3CBBB1';

export const silver = '#C4CBCA';

export const night = '#0A0F0D';

export const russionViolet = '#2A1E5C';

export const crayolaRed = '#EE4266';

export const brightPurple = '#7510f7';

export const teal = '#5be9b9';

export const darkPurple = '#141c3a';

export const theAdventure = {
  nameText: 'The Adventure',
  nameTextExpanded: 'Unite with the Magi. Save Discordia.',
  colorSplash: gameDev,
  image: theAdventureCover,
  heroImage: theAdventureHero,
  imagePosition: 'center 10%',
  gameplayImage: theAdventurePanelTop,
  gameplayImageTwo: theAdventurePanelBottom,
  description:
    'A 2D action platformer RPG. Two dudes in way over their heads have to find out what is destroying Discordia, unite the Magi and stop it.',
  mobileDescription:
    'A 2D action platformer RPG built in Unity and C# by Two Dudes Games.',

  fullDescription:
    'A 2D action platformer RPG by Two Dudes Games, built in Unity 6 and C# with the URP 2D renderer and a pixel perfect camera. Something unseen for thousands of years is waking up, and the land of Discordia is going grey. Two dudes who are in way over their heads have to find out what is destroying it, unite the scattered Magi and stop it. It pairs tight, precise platforming and a connected world of zones that open up as you gain new abilities with an RPG layer of weapons, gear, levels and a talent tree',
  link: null, // private repo
  liveLink: null,
  devTypeOneofTwo: 'Game',
  devTypeTwoofTwo: 'Development',
  status: 'In_Development',
  icons: [
    <UnityIcon
      width={30}
      height={30}
      logoFill={'#FFFFFF'}
      backgroundFill={'#262626'}
    />,
    <CSharpIcon width={30} height={30} logoFill={'#FFFFFF'} />,
  ],
  iconsLarge: [
    <UnityIcon
      width={40}
      height={40}
      logoFill={'#FFFFFF'}
      backgroundFill={'#262626'}
    />,
    <CSharpIcon width={40} height={40} logoFill={'#FFFFFF'} />,
  ],
};

export const tetris = {
  nameText: 'Tetris React',
  nameTextExpanded: 'Stack the blocks. Clear the lines.',
  colorSplash: frontendDev,
  image: tetrisCover,
  heroImage: tetrisHero,
  imagePosition: 'center 10%',
  gameplayImage: tetrisPanelTop,
  gameplayImageTwo: tetrisPanelBottom,
  description: 'A clone of the original Tetris, done with React.',
  mobileDescription:
    'This is a React created Tetris game, just like the original on Nintendo.',

  fullDescription:
    'This was created using React, with no state management like redux or backend. The player input is handled by an autofocused input field thats been removed from view. Creating the tetronimoes by class and shape then handling the board using CssGrid, React hooks and timed intervals to control the location, rotation, and drop rate while playing',
  link: 'https://github.com/Lanny-MacMillan/tetrisClone',
  liveLink: 'https://main.d3oia37e3kivkm.amplifyapp.com/',
  devTypeOneofTwo: 'Web',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [<ReactIconColor width={30} height={30} />],
  iconsLarge: [<ReactIconColor width={40} height={40} />],
};

export const theQuickStop = {
  nameText: 'The Quickstop Library',
  nameTextExpanded: 'Download. Import. Build.',
  colorSplash: softwareDev,
  image: quickstopCover,
  heroImage: quickstopHero,
  imagePosition: 'center 10%',
  gameplayImage: quickstopPanelTop,
  gameplayImageTwo: quickstopPanelBottom,
  description:
    'A personal component library for all my building needs. Brings speed and ease with reusable components.',
  mobileDescription: 'A personal component library with reusable components',

  fullDescription:
    'A Typescript Library of pre-made, tested and documented UI components that can be easily reused across the user interface of a product. Components include elements like buttons, forms, cards, tooltips, modals and more. The Quickstop library uses Tailwind, a utility-first css framework that uses classes for styling, and can take additional classes to override or add custom styling to components',
  link: null, // private repo
  liveLink: null,
  devTypeOneofTwo: 'Web',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <ReactIconColor width={30} height={30} />,
    <TypescriptIcon width={30} height={30} />,
    <JavascriptIcon width={30} height={30} />,
    <StorybookIcon width={25} height={25} />,
  ],
  iconsLarge: [
    <ReactIconColor width={40} height={40} />,
    <TypescriptIcon width={40} height={40} />,
    <JavascriptIcon width={40} height={40} />,
    <StorybookIcon width={35} height={35} />,
  ],
};

export const thryvInc = {
  nameText: 'Thryv',
  nameTextExpanded: 'Do-it-all small business software.',
  colorSplash: softwareDev,
  image: thryvCover,
  heroImage: thryvHero,
  imagePosition: 'center 10%',
  gameplayImage: thryvAlt1,
  gameplayImageTwo: thryvAlt2,
  description:
    'A comprehensive platform for customer relationship management, marketing automation, and business management solutions.',
  mobileDescription: 'A comprehensive all-in-one business management platform.',

  fullDescription:
    'Thryv Inc. is a software company that provides businesses with customer relationship management (CRM) tools, marketing automation, and business management solutions. Thryvs platform is designed to help businesses streamline their operations, improve customer engagement, and grow their business. With a range of services including online presence management, customer communication tools, appointment scheduling, payment processing, and more.',
  link: null,
  liveLink: 'https://www.thryv.com/',
  devTypeOneofTwo: 'Software',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <ReactIconColor width={30} height={30} />,
    <JavascriptIcon width={30} height={30} />,
    <ExpressIcon width={30} height={30} />,
    <NodeJSIcon width={30} height={30} />,
  ],
  iconsLarge: [
    <ReactIconColor width={40} height={40} />,
    <JavascriptIcon width={40} height={40} />,
    <ExpressIcon width={40} height={40} />,
    <NodeJSIcon width={40} height={40} />,
  ],
};

// export const vacationApp = {
//   nameText: 'Vacation App',
//   colorSplash: frontendDev,
//   image: vacationImg,
//   gameplayImage: vacationImg,
//   gameplayImageTwo: vacationImg,
//   description: 'Full stack application that helps users while vacationing. ',
//   mobileDescription: 'Mobie info goes here.',
//
//   fullDescription:
//     'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
//   link: 'https://github.com/Lanny-MacMillan/capstone_frontend',
//   liveLink: null,
//   devTypeOneofTwo: 'Web',
//   devTypeTwoofTwo: 'Development',
//   status: 'Live',
//   icons: [
//     <ReactIconColor width={30} height={30} />,
//     <JavascriptIcon width={30} height={30} />,
//     <PostregSQLIcon width={28} height={28} />,
//     <PythonIcon width={30} height={30} />,
//     <DjangoIcon width={30} height={30} />,
//   ],
//   iconsLarge: [
//     <ReactIconColor width={40} height={40} />,
//     <JavascriptIcon width={40} height={40} />,
//     <PostregSQLIcon width={38} height={38} />,
//     <PythonIcon width={40} height={40} />,
//     <DjangoIcon width={40} height={40} />,
//   ],
// };

export const crappyBird = {
  nameText: 'Crappy Bird',
  nameTextExpanded: 'Flap through the pipes. Beat your high score.',
  colorSplash: gameDev,
  image: crappyBirdCover,
  heroImage: crappyBirdHero,
  imagePosition: 'center 10%',
  gameplayImage: crappyBirdPanelTop,
  gameplayImageTwo: crappyBirdPanelBottom,
  description: 'A clone of the popular flappy bird',
  mobileDescription:
    'This game was created using the unity Engine and C#. A remake of the original Flappy Bird game.',

  fullDescription:
    'This game was created using the unity Engine and C#. This was my first game created in Unity. The clouds and pipes are instantiated randomly within rulesets, just outside of the camera to allow a more random level expirience with each play. I would still like to add wings to the bird and some hazards to the level as you progress',
  link: 'https://github.com/Lanny-MacMillan/flappyBirdClone',
  liveLink: 'https://lannymacmillan.itch.io/crappy-bird',
  devTypeOneofTwo: 'Game',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <UnityIcon
      width={30}
      height={30}
      logoFill={'#FFFFFF'}
      backgroundFill={'#262626'}
    />,
    <CSharpIcon width={30} height={30} logoFill={'#FFFFFF'} />,
  ],
  iconsLarge: [
    <UnityIcon
      width={40}
      height={40}
      logoFill={'#FFFFFF'}
      backgroundFill={'#262626'}
    />,
    <CSharpIcon width={40} height={40} logoFill={'#FFFFFF'} />,
  ],
};

// export const geoDash = {
//   nameText: 'Geometry Dash',
//   nameTextExpanded: 'A learning project.',
//   colorSplash: gameDev,
//   image: geoDashImg,
//   gameplayImage: geoDashImg,
//   gameplayImageTwo: geoDashImg,
//   description: 'Geo Dash with some twists',
//   mobileDescription: 'This game was created using the unity Engine and C#.',
//
//   fullDescription:
//     'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
//   link: 'https://github.com/Lanny-MacMillan/GeometryDash',
//   liveLink: null,
//   devTypeOneofTwo: 'Game',
//   devTypeTwoofTwo: 'Development',
//   status: 'In_Development',
//   icons: [
//     <UnityIcon
//       width={30}
//       height={30}
//       logoFill={'#FFFFFF'}
//       backgroundFill={'#262626'}
//     />,
//     <CSharpIcon width={30} height={30} logoFill={'#FFFFFF'} />,
//   ],
//
//   iconsLarge: [
//     <UnityIcon
//       width={40}
//       height={40}
//       logoFill={'#FFFFFF'}
//       backgroundFill={'#262626'}
//     />,
//     <CSharpIcon width={40} height={40} logoFill={'#FFFFFF'} />,
//   ],
// };

export const franksRevenge = {
  nameText: 'Franks Revenge',
  nameTextExpanded: 'They should have stayed in the car.',
  colorSplash: gameDev,
  image: nightmareCover,
  heroImage: nightmareHero,
  imagePosition: 'center 10%',
  gameplayImage: nightmarePanelTop,
  gameplayImageTwo: nightmarePanelBottom,
  description:
    'A short retro horror platformer. Two dudes stranded at a haunted property, armed with nothing but salt.',
  mobileDescription:
    'A short retro horror platformer built in Unity and C# by Two Dudes Games.',

  fullDescription:
    'A short retro horror platformer by Two Dudes Games, built in Unity 6 and C# for Windows and macOS. Two dudes on a road trip find the bridge out of town gone at midnight, leaving them stranded at an old house with a cross on the roof and a treehouse leaking green smoke. Pick your dude and work through the haunted property one locked door at a time: a house, a woodshed, dead woods and the treehouse. Salt is your only weapon against ghosts, bats and worse, with riddles and puzzles in every room, platforming up through the trees, more than one ending and no save points, so you beat it in one run',
  link: 'https://github.com/Lanny-MacMillan/Franks-Revenge',
  liveLink: null,
  devTypeOneofTwo: 'Game',
  devTypeTwoofTwo: 'Development',
  status: 'In_Development',
  icons: [
    <UnityIcon
      width={30}
      height={30}
      logoFill={'#FFFFFF'}
      backgroundFill={'#262626'}
    />,
    <CSharpIcon width={30} height={30} logoFill={'#FFFFFF'} />,
  ],
  iconsLarge: [
    <UnityIcon
      width={40}
      height={40}
      logoFill={'#FFFFFF'}
      backgroundFill={'#262626'}
    />,
    <CSharpIcon width={40} height={40} logoFill={'#FFFFFF'} />,
  ],
};

export const aiToolbox = {
  nameText: 'Ai Toolbox',
  nameTextExpanded: 'Ai Powered Solutions. In one place',
  colorSplash: frontendDev,
  image: aiToolboxCover,
  heroImage: aiToolboxHero,
  imagePosition: 'center 10%',
  gameplayImage: aiToolboxPanelTop,
  gameplayImageTwo: aiToolboxPanelBottom,
  description: 'Ai powered solutions to transform your approach',
  mobileDescription:
    'This was created using NextJS and Typescript, my first step into Server-Side-Rendering.',
  fullDescription:
    'This was created using NextJS and Typescript, and is my first step into Server-Side-Rendering with NextJS. This app takes 4 of the OpenAi models: GPT-4 (chat), Dalle-3 (image generator), Vision (image analysis), and TTS-1 (text-to-speech) and allows the user to transform the way they approach everyday tasks',
  link: 'https://github.com/Lanny-MacMillan/AI_Chatbot',
  liveLink: 'https://main.dcsm9y97xh6b6.amplifyapp.com/',
  devTypeOneofTwo: 'Web',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <NextJSIcon width={30} height={30} />,
    <TypescriptIcon width={30} height={30} />,
  ],
  iconsLarge: [
    <NextJSIcon width={40} height={40} />,
    <TypescriptIcon width={40} height={40} />,
  ],
};
export const theNodeForge = {
  nameText: 'The Node Forge',
  nameTextExpanded: 'Small npm packages. Built to be reused.',
  colorSplash: softwareDev,
  image: theNodeForgeCover,
  heroImage: theNodeForgeHero,
  // a banner for the full-width card; narrow screens keep the title on the left
  imagePosition: 'left center',
  gameplayImage: theNodeForgePanelTop,
  gameplayImageTwo: theNodeForgePanelBottom,
  description:
    'Twelve open-source npm packages published under The Node Forge, from rate limiting, JWTs and webhook verification to health checks, graceful shutdown, retries and log redaction.',
  mobileDescription:
    'Twelve open-source TypeScript npm packages for everyday Node.js work.',
  fullDescription:
    'I founded The Node Forge, a GitHub organization where a small group of developers builds lightweight, open-source npm packages in TypeScript. I own the org and publish and maintain twelve of its packages, each with its own documentation site and CI',
  link: 'https://github.com/The-Node-Forge',
  liveLink: 'https://www.npmjs.com/search?q=%40the-node-forge',
  // Listed on the project page, each with a link to its repo
  packages: [
    {
      name: 'api-rate-limit',
      url: 'https://github.com/The-Node-Forge/api-rate-limit',
      info: 'In-memory API rate limiter with Express support.',
    },
    {
      name: 'jwt-utils',
      url: 'https://github.com/The-Node-Forge/jwt-utils',
      info: 'JWT generation and verification, with middleware for Express, Fastify, Koa, Hapi, NestJS and Next.js.',
    },
    {
      name: 'image-resizer-cli',
      url: 'https://github.com/The-Node-Forge/image-resizer-cli',
      info: 'Command-line tool for batch image resizing, conversion and compression.',
    },
    {
      name: 'simple-web-scraper',
      url: 'https://github.com/The-Node-Forge/simple-web-scraper',
      info: 'Puppeteer and Cheerio scraper with JSON and CSV export.',
    },
    {
      name: 'url-validator',
      url: 'https://github.com/The-Node-Forge/url-validator',
      info: 'Checks URL structure, and optionally whether a URL is live.',
    },
    {
      name: 'env-guard',
      url: 'https://github.com/The-Node-Forge/env-guard',
      info: 'Validates environment variables against a typed schema at startup and reports every problem at once.',
    },
    {
      name: 'health-check',
      url: 'https://github.com/The-Node-Forge/health-check',
      info: 'Health, liveness and readiness endpoints with timeouts and caching.',
    },
    {
      name: 'graceful-shutdown',
      url: 'https://github.com/The-Node-Forge/graceful-shutdown',
      info: 'Drains in-flight requests and runs ordered cleanup hooks before a server exits.',
    },
    {
      name: 'resilient-fetch',
      url: 'https://github.com/The-Node-Forge/resilient-fetch',
      info: 'Drop-in fetch with retries, backoff, timeouts and a per-host circuit breaker.',
    },
    {
      name: 'webhook-verify',
      url: 'https://github.com/The-Node-Forge/webhook-verify',
      info: 'Verifies webhook signatures from Stripe, GitHub, Slack, Shopify, Twilio, Discord and more.',
    },
    {
      name: 'redact',
      url: 'https://github.com/The-Node-Forge/redact',
      info: 'Deep-redacts secrets and personal data before they reach your logs.',
    },
    {
      name: 'chat',
      url: 'https://github.com/The-Node-Forge/chat',
      info: 'WebSocket chat server, headless client and a restyleable web component.',
    },
  ],
  devTypeOneofTwo: 'Software',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <NodeJSIcon width={30} height={30} />,
    <TypescriptIcon width={30} height={30} />,
  ],
  iconsLarge: [
    <NodeJSIcon width={40} height={40} />,
    <TypescriptIcon width={40} height={40} />,
  ],
};

export const nextHoliday = {
  nameText: 'Next Holiday',
  nameTextExpanded: 'Plan every holiday. Together.',
  colorSplash: frontendDev,
  image: nextHolidayImg,
  heroImage: nextHolidayHero,
  // keeps the title in view when the card crops this image
  imagePosition: 'center 10%',
  gameplayImage: nextHolidayGameplay,
  gameplayImageTwo: nextHolidayGameplayAlt,
  description:
    'Full-stack holiday planning for families: shared households, 15+ holiday types, gifts, budgets and tasks. It has light and dark modes, professional and gamified themes, and Free and Plus plans. Built with Next.js, TypeScript, MySQL and Prisma, with real-time SSE notifications from a standalone microservice',
  mobileDescription:
    'Plan holidays together with shared accounts, task tracking, and real-time notifications.',
  fullDescription:
    'Next Holiday is a production-ready, full-stack holiday planning platform built with Next.js, TypeScript, MySQL and Prisma. A multi-tenant architecture lets families and households share accounts, invite members and plan more than 15 holiday types together, from gifts and budgets to tasks and cards. Real-time notifications are delivered by a separate Server-Sent Events microservice running on its own EC2 instance, so a notification failure never affects the core app. The app is deployed on AWS Amplify',
  link: 'https://github.com/Lanny-MacMillan/next-holiday',
  liveLink: 'https://www.next-holiday.com/',
  devTypeOneofTwo: 'Web',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <NextJSIcon width={30} height={30} />,
    <TypescriptIcon width={30} height={30} />,
  ],
  iconsLarge: [
    <NextJSIcon width={40} height={40} />,
    <TypescriptIcon width={40} height={40} />,
  ],
};

export const sseNotifications = {
  nameText: 'SSE Notifications',
  nameTextExpanded: 'Real-time notifications. As a microservice.',
  colorSplash: softwareDev,
  image: sseCover,
  heroImage: sseHero,
  imagePosition: 'center 10%',
  gameplayImage: sseTop,
  gameplayImageTwo: sseBottom,
  description:
    'A Server-Sent Events microservice on AWS EC2 that powers real-time notifications for Next Holiday.',
  mobileDescription:
    'A Server-Sent Events microservice that powers real-time notifications.',
  fullDescription:
    'A production-ready Server-Sent Events (SSE) microservice that powers real-time notifications for Next Holiday. AWS Amplify’s serverless environment cannot hold persistent connections, so this service runs independently on AWS EC2 under PM2 process management. Built with Node.js, TypeScript, Express and Prisma, it keeps persistent SSE connections open to every connected client and stores notification history in the database',
  link: 'https://github.com/Lanny-MacMillan/sse-notifications',
  // the service is down for now; restore the status page link when it is back:
  // 'https://stats.uptimerobot.com/0oI7RkPCwj/804370224'
  liveLink: null,
  devTypeOneofTwo: 'Software',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <NodeJSIcon width={30} height={30} />,
    <ExpressIcon width={30} height={30} />,
    <TypescriptIcon width={30} height={30} />,
  ],
  iconsLarge: [
    <NodeJSIcon width={40} height={40} />,
    <ExpressIcon width={40} height={40} />,
    <TypescriptIcon width={40} height={40} />,
  ],
};

export const macsArcade = {
  nameText: 'Macs Classic Arcade',
  nameTextExpanded: 'Classic games. Zero clutter.',
  colorSplash: gameDev,
  image: macsClassicArcadeCover,
  heroImage: macsClassicArcadeHero,
  gameplayImage: arcadeScatterTop,
  gameplayImageTwo: arcadeScatterBottom,
  description:
    'A retro-inspired browser arcade with 40+ classic games, from Snake and Pong to Chess and Minesweeper, built in vanilla JavaScript.',
  mobileDescription:
    'A retro browser arcade with 40+ classic games built in vanilla JavaScript.',
  fullDescription:
    'A growing collection of 40+ browser-based classics, from Snake, Asteroids and Frogger to 2048, Sudoku, Chess and Connect Four. Built with vanilla ES6 JavaScript and pure CSS with no frameworks, each game runs in its own iframe so games stay completely isolated and new ones can be added without touching existing code. Hosted on AWS Amplify',
  link: 'https://github.com/Lanny-MacMillan/Macs-Classic-Arcade',
  liveLink: 'https://main.dc22m4dsemgj1.amplifyapp.com/',
  devTypeOneofTwo: 'Game',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [<JavascriptIcon width={30} height={30} />],
  iconsLarge: [<JavascriptIcon width={40} height={40} />],
};

export const terminalQuest = {
  nameText: 'Terminal Quest',
  nameTextExpanded: 'Learn the command line. One quest at a time.',
  colorSplash: gameDev,
  image: terminalQuestCover,
  heroImage: terminalQuestHero,
  gameplayImage: terminalQuestPanelTop,
  gameplayImageTwo: terminalQuestPanelBottom,
  description:
    'A browser-based adventure that teaches real terminal commands through story-driven levels and a simulated file system.',
  mobileDescription:
    'Learn real terminal commands by playing through a story-driven adventure.',
  fullDescription:
    'An interactive browser-based adventure that teaches shell commands through storytelling. Powered by xterm.js, it runs a fully simulated virtual file system in the browser, so there is nothing to install and nothing at risk. Choose a macOS/Linux or Windows environment and work through three levels, Forest, Cabin and Tower, solving puzzles with real commands like ls, cd, cat and mv',
  link: 'https://github.com/Lanny-MacMillan/Terminal-Quest',
  liveLink: 'https://main.d3nweulr2i0197.amplifyapp.com/',
  devTypeOneofTwo: 'Game',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [<JavascriptIcon width={30} height={30} />],
  iconsLarge: [<JavascriptIcon width={40} height={40} />],
};

export const glitchkins = {
  nameText: 'Glitchkins',
  nameTextExpanded: 'Scan any barcode. Catch the monster inside.',
  colorSplash: gameDev,
  image: glitchkinsCover,
  // keeps the title in view when the wide card crops this image
  imagePosition: 'center top',
  heroImage: glitchkinsHero,
  gameplayImage: glitchkinsPanelTop,
  gameplayImageTwo: glitchkinsPanelBottom,
  description:
    'A collectible monster game: point your phone at any barcode and a creature glitches out of the bars. 240 monsters, accounts, cloud sync and ranked play.',
  mobileDescription:
    'Scan any barcode and a monster glitches out of it. 240 monsters to collect.',
  fullDescription:
    'A collectible monster game inspired by the barcode-scanning toys of the 2000s. Point your phone at any barcode and a creature glitches out of the bars. The scan never looks the product up: the digits are only a number, and a fixed function turns it into a monster or into nothing, so the same code always gives the same creature with no network. There are 240 scannable monsters in 33 series plus 3 forged mythics, with three factions, levels, items, training and a ranked ladder with seasons, along with daily challenges, raids and wars. Built with React, TypeScript and Vite, with Supabase for accounts, cloud sync and server-checked finds, and hosted on Cloudflare. The game is live and playable, but it is still in active development, so features and the Glitchkins themselves may change as it evolves',
  link: null, // private repo
  liveLink: 'https://glitchkins.lannymacmillan.workers.dev',
  devTypeOneofTwo: 'Game',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <ReactIconColor width={30} height={30} />,
    <TypescriptIcon width={30} height={30} />,
  ],
  iconsLarge: [
    <ReactIconColor width={40} height={40} />,
    <TypescriptIcon width={40} height={40} />,
  ],
};

export const agentIsland = {
  nameText: 'Agent Island',
  nameTextExpanded: 'A pixel worker for every AI agent you run.',
  colorSplash: softwareDev,
  image: agentIslandCover,
  heroImage: agentIslandHero,
  gameplayImage: agentIslandPanelTop,
  gameplayImageTwo: agentIslandPanelBottom,
  description:
    'A tiny pixel office docked to the bottom of your screen, with one worker for every AI coding agent you have running.',
  mobileDescription:
    'A pixel office on your desktop with one worker for every AI agent you run.',
  fullDescription:
    'A desktop app built with Electron and Node.js that puts a tiny pixel office along the bottom of your screen with one worker for every AI coding agent you have running. Agents report what they are doing through Claude Code hooks: one that is thinking sits at a desk, one writing files walks to the copier, one reading goes to the library, one running commands stands at the server rack and one searching the web goes to the whiteboard. A finished agent relaxes on the couch, and one that needs you turns to face you with a ! and sends a notification. Connecting adds six hooks to the Claude Code settings after backing them up, and disconnecting removes exactly what it added. The island is click-through, comes with more than a dozen scenes, and has experimental support for Codex and Gemini CLI. It runs on macOS and Windows; the Windows build is newer and still experimental, and a Linux build is in testing',
  link: 'https://github.com/Lanny-MacMillan/agent-island',
  liveLink: null, // add the itch.io page once it is published
  devTypeOneofTwo: 'Software',
  devTypeTwoofTwo: 'Development',
  status: 'Live',
  icons: [
    <JavascriptIcon width={30} height={30} />,
    <NodeJSIcon width={30} height={30} />,
  ],
  iconsLarge: [
    <JavascriptIcon width={40} height={40} />,
    <NodeJSIcon width={40} height={40} />,
  ],
};

export const chartMyData = {
  nameText: 'Chart My Data',
  nameTextExpanded: 'Drop in a table. Get the right charts.',
  colorSplash: dataDev,
  image: chartMyDataCover,
  // keeps the title in view when the wide card crops this image
  imagePosition: 'center top',
  heroImage: chartMyDataHero,
  gameplayImage: chartMyDataPanelTop,
  gameplayImageTwo: chartMyDataPanelBottom,
  description:
    'A Python web app that reads a messy spreadsheet, works out what each column is and suggests the right charts, with the code behind every one.',
  mobileDescription:
    'Drop in a messy table and get suggested charts, with the Python code for each.',
  fullDescription:
    'A Python web app built with pandas, Plotly and Streamlit that turns a messy file into the right charts. It reads CSV, TSV, Excel, Parquet or JSON, works out the delimiter and encoding, turns text like $1,234.50, 12% and 1.2k into numbers, parses dates and fixes blank or duplicate headers, then lists every fix it made. It profiles each column as a date, number, category, country, coordinate, ID or free text, and about a dozen hand-written, tested rules turn that profile into ranked chart suggestions, each with a one-line reason. Every chart has a Code button with the pandas and Plotly that drew it, recorded as the app prepared the data, and a test runs that code for every suggestion to check it draws exactly the same data. Its NYC taxi sample comes from my pipeline-dashboard project, a set of daily Python pipelines that clean and check 93 million raw trips in DuckDB. No backend, no database and no AI service',
  link: 'https://github.com/Lanny-MacMillan/data-visualizer',
  liveLink: 'https://chart-my-data.streamlit.app',
  devTypeOneofTwo: 'Data',
  devTypeTwoofTwo: 'Engineering',
  status: 'Live',
  icons: [<PythonIcon width={30} height={30} />],
  iconsLarge: [<PythonIcon width={40} height={40} />],
};

// Launched projects that no longer get a card on the main page; they are
// listed on the Other Projects page instead
export const otherProjects = [aiToolbox, tetris, franksRevenge, crappyBird];
