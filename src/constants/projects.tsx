import tililaPreview from "../assets/images/projects/tilila/tilila1.jpg";
import tilila2 from "../assets/images/projects/tilila/tilila2.jpg";
import tilila3 from "../assets/images/projects/tilila/tilila3.jpg";
import tilila4 from "../assets/images/projects/tilila/tilila4.png";

import mylionsgeekPreview from "../assets/images/projects/mylionsgeek/mylionsgeek1.png";
import mylionsgeek2 from "../assets/images/projects/mylionsgeek/mylionsgeek2.jpg";
import mylionsgeek3 from "../assets/images/projects/mylionsgeek/mylionsgeek3.webp";
import mylionsgeek4 from "../assets/images/projects/mylionsgeek/mylionsgeek4.jpg";
import mylionsgeek5 from "../assets/images/projects/mylionsgeek/mylionsgeek5.png";
import mylionsgeek6 from "../assets/images/projects/mylionsgeek/mylionsgeek6.webp";

import lionsgeekPreview from "../assets/images/projects/lionsgeek/lionsgeek1.webp";
import lionsgeek2 from "../assets/images/projects/lionsgeek/lionsgeek2.webp";
import lionsgeek3 from "../assets/images/projects/lionsgeek/lionsgeek3.webp";
import lionsgeek4 from "../assets/images/projects/lionsgeek/lionsgeek4.webp";
import lionsgeek5 from "../assets/images/projects/lionsgeek/lionsgeek5.webp";
import lionsgeek6 from "../assets/images/projects/lionsgeek/lionsgeek6.jpg";

import lgmobilePreview from "../assets/images/projects/lionsgeek-mobile/lgmobile1.webp";
import lgmobile2 from "../assets/images/projects/lionsgeek-mobile/lgmobile2.webp";
import lgmobile3 from "../assets/images/projects/lionsgeek-mobile/lgmobile3.webp";
import lgmobile4 from "../assets/images/projects/lionsgeek-mobile/lgmobile4.webp";
import lgmobile5 from "../assets/images/projects/lionsgeek-mobile/lgmobile5.webp";

import israrPreview from "../assets/images/projects/israr/israr1.webp";
import israr2 from "../assets/images/projects/israr/israr2.webp";
import israr3 from "../assets/images/projects/israr/israr3.jpg";

import lionsPreview from "../assets/images/projects/a1atelier/atelier2.jpg";
import lions1 from "../assets/images/projects/a1atelier/atelier2.jpg";
import lions2 from "../assets/images/projects/a1atelier/atelier3.jpg";
import lions3 from "../assets/images/projects/a1atelier/atelier4.jpg";

import casaPreview from "../assets/images/projects/casatourat/casa1.webp"
import casa2 from "../assets/images/projects/casatourat/casa2.png";
import casa3 from "../assets/images/projects/casatourat/casa3.webp";
import casa4 from "../assets/images/projects/casatourat/casa4.jpg";
import casa5 from "../assets/images/projects/casatourat/casa5.webp";

import africaPreview from "../assets/images/projects/yesafrica/africa1.webp"
import africa2 from "../assets/images/projects/yesafrica/africa2.jpg";
import africa3 from "../assets/images/projects/yesafrica/africa3.png";
import africa4 from "../assets/images/projects/yesafrica/africa4.webp";

import herPreview from "../assets/images/projects/herday/her1.jpg";
import her2 from "../assets/images/projects/herday/her2.webp";
import her3 from "../assets/images/projects/herday/her3.png";

import moocPreview from "../assets/images/projects/mooc/mooc1.jpg";
import mooc2 from "../assets/images/projects/mooc/mooc2.webp";
import mooc3 from "../assets/images/projects/mooc/mooc3.png";
import mooc4 from "../assets/images/projects/mooc/mooc4.jpg";
import mooc5 from "../assets/images/projects/mooc/mooc5.png";

import yesmobilePreview from "../assets/images/projects/yesmobile/yesmobile1.webp";
import yesmobile2 from "../assets/images/projects/yesmobile/yesmobile2.webp";
import yesmobile3 from "../assets/images/projects/yesmobile/yesmobile3.webp";
import yesmobile4 from "../assets/images/projects/yesmobile/yesmobile4.webp";
import yesmobile5 from "../assets/images/projects/yesmobile/yesmobile5.webp";


import sonoticPreview from "../assets/images/projects/sonotic/sonotic1.jpg";
import sonotic1 from "../assets/images/projects/sonotic/sonotic1.jpg";
import sonotic2 from "../assets/images/projects/sonotic/sonotic4.jpg";
import sonotic3 from "../assets/images/projects/sonotic/sonotic3.webp";

import adaPreview from "../assets/images/projects/ada-lovelace/ada1.jpg";
import ada2 from "../assets/images/projects/ada-lovelace/ada2.jpg";

/** Festival award — kept separate from the regular project archive */
export const awardProject: Project = {
    id: 14,
    name: 'Ada Lovelace',
    role: {
        en: "Team Member — 3D avatar & Moroccan Darija integration",
        fr: "Membre de l’équipe — avatar 3D & intégration darija marocaine"
    },
    authorship: "contributor",
    teamContext: {
        en: "Team project with LionsGeek: Mehdi Forkani, Fatima Zahra Chourfi, Ayman Boujjar, and Yahya Moussair. Teammates built other parts of the system; Ayman focused on the 3D avatar and Darija integration.",
        fr: "Projet d’équipe LionsGeek : Mehdi Forkani, Fatima Zahra Chourfi, Ayman Boujjar et Yahya Moussair. Les coéquipiers ont construit d’autres parties du système ; Ayman s’est concentré sur l’avatar 3D et l’intégration de la darija."
    },
    contributions: [
        {
            en: "Created the conversational 3D Ada Lovelace avatar (Three.js) for the festival experience.",
            fr: "Créé l’avatar conversationnel 3D d’Ada Lovelace (Three.js) pour l’expérience festival."
        },
        {
            en: "Integrated Moroccan Darija into existing team-built parts of the conversational experience.",
            fr: "Intégré la darija marocaine aux parties déjà construites par l’équipe pour l’expérience conversationnelle."
        },
        {
            en: "Shared the Prix Coup de Cœur Jury award with the LionsGeek team (Concours AVATARS — Héroïnes de la Science).",
            fr: "Partagé avec l’équipe LionsGeek le Prix Coup de Cœur Jury (Concours AVATARS — Héroïnes de la Science)."
        }
    ],
    website: '',
    desc: {
        en: "Built to compete at the [IN]VISIBLE Festival 2026 in Brussels (XR4Heritage) — our LionsGeek team won the Jury’s Coup de Cœur for a conversational 3D AI avatar of Ada Lovelace (Concours AVATARS — Héroïnes de la Science).",
        fr: "Conçu pour concourir au festival [IN]VISIBLE 2026 à Bruxelles (XR4Heritage) — notre équipe LionsGeek a remporté le Prix Coup de Cœur du Jury avec un avatar IA conversationnel 3D d’Ada Lovelace (Concours AVATARS — Héroïnes de la Science)."
    },
    detailedDesc: {
        en: "This project was made to compete in the Concours AVATARS — Héroïnes de la Science at the [IN]VISIBLE Festival 2026 in Brussels (by XR4Heritage). With the LionsGeek team (Mehdi Forkani, Fatima Zahra Chourfi, Ayman Boujjar, Yahya Moussair), we shipped an interactive conversational 3D avatar of Ada Lovelace — Next.js + Three.js front end with a LiveKit real-time voice agent (speech-to-text, LLM replies, text-to-speech) and lip-sync. Ayman’s contribution focused on creating the 3D avatar and integrating Moroccan Darija into parts built by teammates. We won the Prix Coup de Cœur Jury. The gallery shows the team on stage holding the award certificate.",
        fr: "Ce projet a été conçu pour concourir au Concours AVATARS — Héroïnes de la Science du festival [IN]VISIBLE 2026 à Bruxelles (par XR4Heritage). Avec l’équipe LionsGeek (Mehdi Forkani, Fatima Zahra Chourfi, Ayman Boujjar, Yahya Moussair), nous avons livré un avatar conversationnel 3D interactif d’Ada Lovelace — front Next.js + Three.js et agent vocal temps réel LiveKit (reconnaissance vocale, réponses LLM, synthèse vocale) avec lip-sync. La contribution d’Ayman s’est concentrée sur la création de l’avatar 3D et l’intégration de la darija marocaine aux parties construites par ses coéquipiers. Nous avons remporté le Prix Coup de Cœur Jury. La galerie montre l’équipe sur scène avec le diplôme."
    },
    techs: [
        { name: 'Next.js', color: 'bg-white text-black' },
        { name: 'React', color: 'bg-[#00d8ff]' },
        { name: 'Three.js', color: 'bg-[#049ef4]' },
        { name: 'LiveKit', color: 'bg-[#1a1a1a] text-white' },
        { name: 'Python', color: 'bg-[#3776ab] text-white' },
        { name: 'AI', color: 'bg-alpha text-white' },
    ],
    client: 'LionsGeek Association',
    clientWebsite: 'https://lionsgeek.ma/',
    preview: adaPreview,
    timeline: {
        en: "2026 — Built for [IN]VISIBLE Festival competition (Casablanca → Brussels)",
        fr: "2026 — Conçu pour le concours du festival [IN]VISIBLE (Casablanca → Bruxelles)"
    },
    challenges: [
        { en: "Shipping a competition-ready AI avatar for an international festival jury", fr: "Livrer un avatar IA prêt pour un jury de festival international" },
        { en: "Building a real-time conversational loop between voice, LLM, and a 3D avatar", fr: "Construire une boucle conversationnelle temps réel entre voix, LLM et avatar 3D" },
        { en: "Synchronizing lip-sync and presence with remote agent audio", fr: "Synchroniser lip-sync et présence avec l’audio distant de l’agent" }
    ],
    solutions: [
        { en: "Next.js + Three.js front end with LiveKit for low-latency voice rooms", fr: "Front Next.js + Three.js avec LiveKit pour des salles vocales à faible latence" },
        { en: "Python LiveKit voice agent with STT, switchable LLM, and TTS", fr: "Agent vocal Python LiveKit avec STT, LLM interchangeable et TTS" },
        { en: "Lip-sync driven by remote audio level / visemes for natural avatar speech", fr: "Lip-sync piloté par le niveau audio distant / visemes pour une parole d’avatar naturelle" }
    ],
    keyFeatures: [
        { en: "Made to compete — Concours AVATARS, [IN]VISIBLE Festival 2026", fr: "Conçu pour concourir — Concours AVATARS, festival [IN]VISIBLE 2026" },
        { en: "Prix Coup de Cœur Jury — winning team, Ada Lovelace", fr: "Prix Coup de Cœur Jury — équipe gagnante, Ada Lovelace" },
        { en: "Interactive 3D Ada Lovelace avatar with lip-sync", fr: "Avatar 3D interactif d’Ada Lovelace avec lip-sync" },
        { en: "Real-time voice conversation via LiveKit agent", fr: "Conversation vocale temps réel via agent LiveKit" },
        { en: "AI-powered replies grounded in Ada Lovelace’s historical figure", fr: "Réponses IA ancrées dans la figure historique d’Ada Lovelace" }
    ],
    lessonsLearned: [
        { en: "Building under festival competition constraints as a full-stack team", fr: "Construire sous contraintes de concours de festival en équipe full-stack" },
        { en: "Shipping a multi-stack AI experience (web 3D + realtime voice agent) as a team", fr: "Livrer une expérience IA multi-stack (web 3D + agent vocal temps réel) en équipe" },
        { en: "Representing Moroccan youth tech talent on an international XR/AI stage", fr: "Représenter les talents tech de la jeunesse marocaine sur une scène XR/IA internationale" }
    ],
    futureImprovements: [
        { en: "Richer knowledge grounding and multilingual conversation modes", fr: "Ancrage de connaissances plus riche et modes de conversation multilingues" },
        { en: "Public demo deployment for wider access beyond the festival", fr: "Déploiement d’une démo publique pour un accès plus large hors festival" }
    ],
    additionalImages: [ada2]
};

export const proProjects: Project[] = [
    {
        id: 9,
        name: 'Tilila',
        role: {
            en: "Full-Stack Contributor — LionsGeek team",
            fr: "Contributeur Full-Stack — équipe LionsGeek"
        },
        authorship: "contributor",
        teamContext: {
            en: "Team project with LionsGeek for CPD — Comité Parité et Diversité 2M. Not a sole-author platform.",
            fr: "Projet d’équipe avec LionsGeek pour le CPD — Comité Parité et Diversité 2M. Pas une plateforme en solo."
        },
        contributions: [
            {
                en: "Contributed to the Laravel + React / Inertia Tilila platform (tilila.org) for equity, diversity, and inclusion in media.",
                fr: "Contribué à la plateforme Tilila Laravel + React / Inertia (tilila.org) pour l’équité, la diversité et l’inclusion dans les médias."
            },
            {
                en: "Worked on program experiences for Tilila Awards, Tililab mentoring, and the Expertes directory with search and filters.",
                fr: "Travaillé sur les parcours Tilila Awards, Tililab et l’annuaire Expertes avec recherche et filtres."
            },
            {
                en: "Worked on registration, candidacy, and multilingual institutional content flows.",
                fr: "Travaillé sur les flux d’inscription, de candidature et de contenu institutionnel multilingue."
            }
        ],
        website: 'https://tilila.org/',
        desc: {
            en: "A multi-program platform built with the LionsGeek team for equity, diversity, and inclusion in media. Tilila brings together Tilila Awards, Tililab, and an expert directory — connecting campaigns, emerging storytellers, and women experts across Morocco, Africa, and the diaspora.",
            fr: "Une plateforme multi-programmes développée avec l’équipe LionsGeek pour l’équité, la diversité et l’inclusion dans les médias. Tilila réunit Tilila Awards, Tililab et un annuaire d’expertes — connectant campagnes, talents du storytelling et expertes au Maroc, en Afrique et dans la diaspora."
        },
        detailedDesc: {
            en: "Tilila is a comprehensive web platform supporting media representation initiatives. It includes Tilila Awards for recognizing campaigns that evolve representations, Tililab for mentoring tomorrow’s storytelling talents, and a searchable Expertes directory for journalists and collaborators. Built with Laravel, Inertia, and React for a seamless, multilingual experience.",
            fr: "Tilila est une plateforme web complète au service des initiatives de représentation dans les médias. Elle comprend Tilila Awards pour récompenser les campagnes qui font évoluer les représentations, Tililab pour accompagner les talents du storytelling de demain, et un annuaire Expertes consultable pour les journalistes et collaborateurs. Développée avec Laravel, Inertia et React pour une expérience fluide et multilingue."
        },
        techs: [
            { name: 'Laravel', color: 'bg-[#ff2d20]' },
            { name: 'Inertia', color: 'bg-[#3b4654]' },
            { name: 'React', color: 'bg-[#00d8ff]' },
            { name: 'TypeScript', color: 'bg-[#3178c6] text-white' },
            { name: 'Tailwind', color: 'bg-[#38bdf8]' },
        ],
        client: 'Tilila / 2M',
        clientWebsite: 'https://tilila.org/',
        preview: tililaPreview,
        timeline: {
            en: "2025 - 2026 (Team project with LionsGeek)",
            fr: "2025 - 2026 (Projet d’équipe avec LionsGeek)"
        },
        challenges: [
            { en: "Unifying Awards, Tililab, and Expertes into one coherent platform", fr: "Unifier Awards, Tililab et Expertes dans une plateforme cohérente" },
            { en: "Building searchable expert directories with multi-criteria filters", fr: "Construire des annuaires d’expertes recherchables avec filtres multi-critères" },
            { en: "Supporting bilingual content and distinct program workflows", fr: "Gérer le contenu bilingue et des flux métier distincts par programme" }
        ],
        solutions: [
            { en: "Modular Laravel + Inertia architecture with shared UI components", fr: "Architecture Laravel + Inertia modulaire avec composants UI partagés" },
            { en: "Filterable Expertes directory by region, country, city, and languages", fr: "Annuaire Expertes filtrable par région, pays, ville et langues" },
            { en: "Dedicated program pages with registration and application flows", fr: "Pages dédiées par programme avec flux d’inscription et de candidature" }
        ],
        keyFeatures: [
            { en: "Tilila Awards registration and program presentation", fr: "Inscription et présentation du programme Tilila Awards" },
            { en: "Tililab candidacy and talent mentoring flows", fr: "Candidatures Tililab et parcours d’accompagnement des talents" },
            { en: "Expertes directory with search and advanced filters", fr: "Annuaire Expertes avec recherche et filtres avancés" },
            { en: "Journalist and expert access pathways", fr: "Parcours d’accès journaliste et experte" },
            { en: "Multilingual French / English interface", fr: "Interface multilingue français / anglais" }
        ],
        lessonsLearned: [
            { en: "Designing multi-program platforms with clear user journeys", fr: "Concevoir des plateformes multi-programmes avec des parcours utilisateurs clairs" },
            { en: "Collaborating in a team on a production Laravel + React stack", fr: "Collaborer en équipe sur une stack Laravel + React en production" },
            { en: "Building accessible directories for media professionals", fr: "Construire des annuaires accessibles pour les professionnels des médias" }
        ],
        futureImprovements: [
            { en: "Expanded analytics for Awards and Tililab impact", fr: "Analyses élargies de l’impact Awards et Tililab" },
            { en: "Richer expert profiles and collaboration tools", fr: "Profils d’expertes enrichis et outils de collaboration" }
        ],
        additionalImages: [tilila2, tilila3, tilila4]
    },
    {
        id: 10,
        name: 'MyLionsGeek',
        role: {
            en: "Full-Stack Developer — LionsGeek team",
            fr: "Développeur Full-Stack — équipe LionsGeek"
        },
        authorship: "contributor",
        teamContext: {
            en: "Ongoing internal platform at LionsGeek Association. Built and upgraded with the LionsGeek team — not sole authorship.",
            fr: "Plateforme interne en cours chez LionsGeek Association. Construite et fait évoluer avec l’équipe LionsGeek — pas en solo."
        },
        contributions: [
            {
                en: "Built and upgraded MyLionsGeek with Laravel, Inertia, React, and TypeScript for students, coaches, and staff.",
                fr: "Construit et fait évoluer MyLionsGeek avec Laravel, Inertia, React et TypeScript pour étudiants, coachs et staff."
            },
            {
                en: "Worked on studio/cowork reservation flows (Spaces booking UI, calendars, availability).",
                fr: "Travaillé sur les réservations studios/cowork (UI Spaces, calendriers, disponibilités)."
            },
            {
                en: "Worked on social feed, jobs, messaging, leaderboards, and member profiles.",
                fr: "Travaillé sur le fil social, les jobs, la messagerie, le classement et les profils membres."
            },
            {
                en: "Worked on the admin dashboard for members, computers, equipment, and reservations with role-based access.",
                fr: "Travaillé sur le dashboard admin (membres, ordinateurs, équipements, réservations) avec accès basé sur les rôles."
            }
        ],
        website: 'https://mylionsgeek.ma/',
        desc: {
            en: "The internal community and operations platform for LionsGeek. MyLionsGeek combines a social feed, jobs, leaderboards, messaging, and studio/cowork reservations — plus an admin dashboard to manage members, equipment, and bookings.",
            fr: "La plateforme interne de communauté et d’opérations de LionsGeek. MyLionsGeek réunit un fil d’actualité, des offres d’emploi, un classement, la messagerie et les réservations de studios/cowork — ainsi qu’un tableau de bord admin pour gérer membres, équipements et réservations."
        },
        detailedDesc: {
            en: "MyLionsGeek is a full-stack hub for LionsGeek students and staff. Members interact through posts, profiles, and real-time messaging; book studios and cowork spaces; track engagement via leaderboards; and browse jobs. Admins get a 360° overview of users, reservations, computers, and equipment. Built with Laravel, Inertia, and React.",
            fr: "MyLionsGeek est un hub fullstack pour les étudiants et le staff LionsGeek. Les membres interagissent via posts, profils et messagerie ; réservent studios et espaces cowork ; suivent l’engagement via le classement ; et consultent les offres. Les admins disposent d’une vue 360° sur utilisateurs, réservations, ordinateurs et équipements. Développé avec Laravel, Inertia et React."
        },
        techs: [
            { name: 'Laravel', color: 'bg-[#ff2d20]' },
            { name: 'Inertia', color: 'bg-[#3b4654]' },
            { name: 'React', color: 'bg-[#00d8ff]' },
            { name: 'TypeScript', color: 'bg-[#3178c6] text-white' },
            { name: 'Tailwind', color: 'bg-[#38bdf8]' },
        ],
        client: 'LionsGeek Association',
        clientWebsite: 'https://lionsgeek.ma/',
        preview: mylionsgeekPreview,
        timeline: {
            en: "2024 - Present (Ongoing at LionsGeek)",
            fr: "2024 - Présent (En cours chez LionsGeek)"
        },
        challenges: [
            { en: "Unifying social, booking, and admin workflows in one platform", fr: "Unifier réseaux sociaux, réservations et admin dans une seule plateforme" },
            { en: "Real-time-feel messaging and community engagement features", fr: "Messagerie et fonctionnalités d’engagement communautaire fluides" },
            { en: "Managing studios, cowork tables, and equipment availability", fr: "Gérer la disponibilité des studios, tables cowork et équipements" }
        ],
        solutions: [
            { en: "Modular Laravel + Inertia architecture with role-based access", fr: "Architecture Laravel + Inertia modulaire avec accès basé sur les rôles" },
            { en: "Spaces booking UI with studios/cowork filters and calendars", fr: "UI de réservation Spaces avec filtres studios/cowork et calendriers" },
            { en: "Admin dashboard with live stats for users, gear, and reservations", fr: "Dashboard admin avec stats en direct sur utilisateurs, matériel et réservations" }
        ],
        keyFeatures: [
            { en: "Social feed with posts, likes (Geeked), comments, and reposts", fr: "Fil social avec posts, likes (Geeked), commentaires et reposts" },
            { en: "Spaces & reservations for studios and cowork tables", fr: "Spaces & réservations pour studios et tables cowork" },
            { en: "Leaderboard and member engagement tracking", fr: "Classement et suivi de l’engagement des membres" },
            { en: "Direct messaging between members", fr: "Messagerie directe entre membres" },
            { en: "Admin 360° overview of members, computers, and equipment", fr: "Vue admin 360° sur membres, ordinateurs et équipements" },
            { en: "Jobs board and member profiles", fr: "Espace Jobs et profils membres" }
        ],
        lessonsLearned: [
            { en: "Building internal tools that serve both community and operations", fr: "Construire des outils internes pour la communauté et les opérations" },
            { en: "Role-based UX for students vs administrators", fr: "UX basée sur les rôles étudiants vs administrateurs" },
            { en: "Scaling a reservation system alongside social features", fr: "Faire évoluer un système de réservation avec des fonctionnalités sociales" }
        ],
        futureImprovements: [
            { en: "Deeper mobile parity with the LionsGeek app", fr: "Meilleure parité mobile avec l’app LionsGeek" },
            { en: "Smarter equipment analytics and booking insights", fr: "Analyses équipements et insights de réservation plus poussés" }
        ],
        additionalImages: [mylionsgeek2, mylionsgeek3, mylionsgeek4, mylionsgeek5, mylionsgeek6]
    },
    {
        id: 11,
        name: 'LionsGeek',
        role: {
            en: "Full-Stack Developer — LionsGeek team",
            fr: "Développeur Full-Stack — équipe LionsGeek"
        },
        authorship: "contributor",
        teamContext: {
            en: "Public association website delivered with LionsGeek (Laravel, Inertia, React). Ongoing production site.",
            fr: "Site public de l’association livré avec LionsGeek (Laravel, Inertia, React). Site en production continue."
        },
        contributions: [
            {
                en: "Delivered the public LionsGeek.ma site with Laravel, Inertia, React, and Tailwind.",
                fr: "Livré le site public LionsGeek.ma avec Laravel, Inertia, React et Tailwind."
            },
            {
                en: "Worked on public pages for training programs, events & hackathon registration, coworking, and LionsGeek Pro services.",
                fr: "Travaillé sur les pages publiques formations, événements & inscriptions hackathons, coworking et services LionsGeek Pro."
            },
            {
                en: "Worked on multilingual content support (EN / FR / AR) and dark / light mode.",
                fr: "Travaillé sur le support multilingue (EN / FR / AR) et les modes sombre / clair."
            }
        ],
        website: 'https://lionsgeek.ma/',
        desc: {
            en: "The public website for LionsGeek, a non-profit empowering young Moroccans with free digital skills. It presents training programs, events & hackathons, coworking, and LionsGeek Pro services — with multilingual support and dark mode.",
            fr: "Le site public de LionsGeek, une association qui forme gratuitement les jeunes Marocains aux compétences numériques. Il présente les formations, événements & hackathons, le coworking et les services LionsGeek Pro — avec support multilingue et mode sombre."
        },
        detailedDesc: {
            en: "LionsGeek.ma is the association’s main digital gateway: storytelling about the mission, 6-month Full Stack and Digital Content Creator programs, upcoming events and hackathon registration, coworking info, and Pro services (web development, audiovisual production, and more). Built with Laravel, Inertia, and React for a polished bilingual experience.",
            fr: "LionsGeek.ma est la vitrine digitale de l’association : présentation de la mission, programmes Full Stack et Digital Content Creator de 6 mois, événements et inscriptions aux hackathons, coworking, et services Pro (développement web, production audiovisuelle, etc.). Développé avec Laravel, Inertia et React pour une expérience bilingue soignée."
        },
        techs: [
            { name: 'Laravel', color: 'bg-[#ff2d20]' },
            { name: 'Inertia', color: 'bg-[#3b4654]' },
            { name: 'React', color: 'bg-[#00d8ff]' },
            { name: 'Tailwind', color: 'bg-[#38bdf8]' },
        ],
        client: 'LionsGeek Association',
        clientWebsite: 'https://lionsgeek.ma/',
        preview: lionsgeekPreview,
        timeline: {
            en: "2024 - Present (Ongoing at LionsGeek)",
            fr: "2024 - Présent (En cours chez LionsGeek)"
        },
        challenges: [
            { en: "Presenting programs, events, and Pro services in one clear journey", fr: "Présenter formations, événements et services Pro dans un parcours clair" },
            { en: "Multilingual content (EN / FR / AR) with consistent branding", fr: "Contenu multilingue (EN / FR / AR) avec une identité visuelle cohérente" },
            { en: "Event and hackathon registration flows with real availability", fr: "Flux d’inscription événements/hackathons avec disponibilités réelles" }
        ],
        solutions: [
            { en: "Sectioned marketing site with dedicated Training, Events, and Pro pages", fr: "Site marketing structuré avec pages Training, Events et Pro dédiées" },
            { en: "Shared TransText / i18n patterns across pages", fr: "Patterns TransText / i18n partagés sur les pages" },
            { en: "Event cards with filters, spots left, and registration CTAs", fr: "Cartes d’événements avec filtres, places restantes et CTA d’inscription" }
        ],
        keyFeatures: [
            { en: "Hero landing with pillars: Training, Co-working, Events", fr: "Landing hero avec piliers : Training, Co-working, Events" },
            { en: "6-month Full Stack & Digital Content Creator programs", fr: "Programmes Full Stack & Digital Content Creator de 6 mois" },
            { en: "Events & hackathons listing with registration", fr: "Liste événements & hackathons avec inscription" },
            { en: "LionsGeek Pro services showcase", fr: "Vitrine des services LionsGeek Pro" },
            { en: "Dark / light mode and language switcher", fr: "Mode sombre / clair et sélecteur de langue" }
        ],
        lessonsLearned: [
            { en: "Designing an association brand site that converts visitors into applicants", fr: "Concevoir un site d’association qui convertit les visiteurs en candidats" },
            { en: "Balancing storytelling with operational registration flows", fr: "Équilibrer storytelling et flux d’inscription opérationnels" },
            { en: "Maintaining yellow/black brand identity across light and dark themes", fr: "Maintenir l’identité jaune/noir en thèmes clair et sombre" }
        ],
        futureImprovements: [
            { en: "Richer alumni / success-story storytelling", fr: "Storytelling alumni / success stories enrichi" },
            { en: "Tighter sync with MyLionsGeek for applicant pipelines", fr: "Sync plus étroite avec MyLionsGeek pour les pipelines candidats" }
        ],
        additionalImages: [lionsgeek2, lionsgeek3, lionsgeek4, lionsgeek5, lionsgeek6]
    },
    {
        id: 12,
        name: 'LionsGeek Mobile',
        role: {
            en: "Mobile Developer — LionsGeek team",
            fr: "Développeur Mobile — équipe LionsGeek"
        },
        authorship: "contributor",
        teamContext: {
            en: "Team project with LionsGeek. Production app on the App Store and Google Play — not a sole-author app.",
            fr: "Projet d’équipe avec LionsGeek. Application en production sur l’App Store et Google Play — pas une app en solo."
        },
        contributions: [
            {
                en: "Built and upgraded LionsGeek Mobile (React Native / Expo / TypeScript) used by students, coaches, and staff.",
                fr: "Construit et fait évoluer LionsGeek Mobile (React Native / Expo / TypeScript) utilisée par étudiants, coachs et staff."
            },
            {
                en: "Worked on community feed (Stories, posts), messaging with calls support, and member profiles.",
                fr: "Travaillé sur le fil communautaire (Stories, posts), la messagerie avec appels, et les profils membres."
            },
            {
                en: "Worked on studio/cowork reservation calendars and event / info-session flows with QR participant check-in for staff.",
                fr: "Travaillé sur les calendriers de réservation studios/cowork et les flux événements / infosessions avec check-in QR pour le staff."
            },
            {
                en: "Shipped a production Expo app to both the App Store and Google Play with the LionsGeek team.",
                fr: "Publié une app Expo en production sur l’App Store et Google Play avec l’équipe LionsGeek."
            }
        ],
        website: '',
        appStore: 'https://apps.apple.com/us/app/lionsgeek/id6759228520',
        playStore: 'https://play.google.com/store/apps/details?id=com.lionsgeek_pro.lionsgeek',
        desc: {
            en: "The official LionsGeek companion app for iOS and Android — social feed, messaging, studio/cowork reservations, events with QR check-in, and member profiles. Built with React Native and Expo so the community stays connected on the go.",
            fr: "L’application officielle LionsGeek pour iOS et Android — fil d’actualité, messagerie, réservations studios/cowork, événements avec check-in QR, et profils membres. Développée avec React Native et Expo pour garder la communauté connectée en mobilité."
        },
        detailedDesc: {
            en: "LionsGeek Mobile brings the full community platform to phones: Stories and posts, real-time chat and calls, calendar booking for studios and cowork spaces, events & info sessions with staff QR scanning, and profiles with gamification. Available on the App Store and Google Play.",
            fr: "LionsGeek Mobile porte toute la plateforme communauté sur mobile : Stories et posts, chat et appels en temps réel, réservation calendrier des studios et espaces cowork, événements & infosessions avec scan QR pour le staff, et profils avec gamification. Disponible sur l’App Store et Google Play."
        },
        techs: [
            { name: 'React Native', color: 'bg-[#00d8ff]' },
            { name: 'Expo', color: 'bg-white text-black' },
            { name: 'NativeWind', color: 'bg-[#38bdf8]' },
            { name: 'TypeScript', color: 'bg-[#3178c6] text-white' },
        ],
        client: 'LionsGeek Association',
        clientWebsite: 'https://lionsgeek.ma/',
        preview: lgmobilePreview,
        timeline: {
            en: "2025 - Present (Team project with LionsGeek)",
            fr: "2025 - Présent (Projet d’équipe avec LionsGeek)"
        },
        challenges: [
            { en: "Parity with the web platform across social, booking, and events", fr: "Parité avec le web pour le social, les réservations et les événements" },
            { en: "Cross-platform booking UX with calendars and time-slot dragging", fr: "UX de réservation multiplateforme avec calendriers et créneaux glissables" },
            { en: "Staff tools for QR check-in and event participant management", fr: "Outils staff pour check-in QR et gestion des participants aux événements" }
        ],
        solutions: [
            { en: "Expo + React Native shared codebase for iOS and Android", fr: "Codebase partagée Expo + React Native pour iOS et Android" },
            { en: "Native calendars and interactive schedule booking flows", fr: "Calendriers natifs et flux de réservation interactifs" },
            { en: "Camera-based QR scanning with role-aware staff features", fr: "Scan QR via caméra avec fonctionnalités staff selon les rôles" }
        ],
        keyFeatures: [
            { en: "Community feed with Stories, posts, and engagements", fr: "Fil communautaire avec Stories, posts et interactions" },
            { en: "Messaging with calls support", fr: "Messagerie avec support d’appels" },
            { en: "Studio & cowork reservations with availability calendar", fr: "Réservations studios & cowork avec calendrier de disponibilités" },
            { en: "Events & info sessions with QR participant check-in", fr: "Événements & infosessions avec check-in QR des participants" },
            { en: "Profiles, settings, and Coding Mode dark theme", fr: "Profils, paramètres et mode Coding (thème sombre)" }
        ],
        lessonsLearned: [
            { en: "Shipping a production Expo app to both App Store and Play Store", fr: "Publier une app Expo en production sur App Store et Play Store" },
            { en: "Designing mobile-first booking and social UX", fr: "Concevoir une UX mobile-first pour réservations et social" },
            { en: "Role-based features for students, coaches, and staff", fr: "Fonctionnalités basées sur les rôles étudiants, coachs et staff" }
        ],
        futureImprovements: [
            { en: "Deeper offline support for reservations and feed", fr: "Support hors ligne plus poussé pour réservations et fil" },
            { en: "Richer push notification preferences", fr: "Préférences de notifications push plus riches" }
        ],
        additionalImages: [lgmobile2, lgmobile3, lgmobile4, lgmobile5]
    },
    {
        id: 13,
        name: 'ISRAR',
        role: {
            en: "Full-Stack Contributor",
            fr: "Contributeur Full-Stack"
        },
        authorship: "contributor",
        teamContext: {
            en: "Client platform for Coalition ISRAR (Laravel, Inertia, React). Individual module ownership is not fully specified in the portfolio — contribution described conservatively.",
            fr: "Plateforme client pour la Coalition ISRAR (Laravel, Inertia, React). La propriété individuelle des modules n’est pas entièrement précisée — contribution décrite de façon conservative."
        },
        contributions: [
            {
                en: "Contributed to Coalition ISRAR’s 2025 digital platform using Laravel, Inertia, and React.",
                fr: "Contribué à la plateforme numérique 2025 de la Coalition ISRAR avec Laravel, Inertia et React."
            },
            {
                en: "Worked on public institutional pages covering programs, publications, petitions, blog, and help-seeking pathways (French / Arabic).",
                fr: "Travaillé sur les pages institutionnelles publiques : programmes, publications, pétitions, blog et parcours d’aide (français / arabe)."
            }
        ],
        website: 'https://israr.ma/',
        desc: {
            en: "Digital platform for Coalition ISRAR — a national network of 19 associations across 8 Moroccan regions fighting gender-based violence. Listening, support, advocacy, programs, and legal-aid pathways in French and Arabic.",
            fr: "Plateforme numérique de la Coalition ISRAR — un réseau national de 19 associations dans 8 régions du Maroc contre les violences fondées sur le genre. Écoute, accompagnement, plaidoyer, programmes et aide juridique en français et en arabe."
        },
        detailedDesc: {
            en: "Built with Laravel, Inertia, and React for Coalition ISRAR’s 2025 digital platform: public storytelling, program impact by region, publications, petitions, blog, and a clear “Je cherche de l’aide” help journey for women seeking support.",
            fr: "Développée avec Laravel, Inertia et React pour la plateforme numérique 2025 de la Coalition ISRAR : storytelling public, impact des programmes par région, publications, pétitions, blog, et un parcours clair « Je cherche de l’aide » pour les femmes en quête de soutien."
        },
        techs: [
            { name: 'Laravel', color: 'bg-[#ff2d20]' },
            { name: 'Inertia', color: 'bg-[#3b4654]' },
            { name: 'React', color: 'bg-[#00d8ff]' },
            { name: 'Tailwind', color: 'bg-[#38bdf8]' },
        ],
        client: 'Coalition ISRAR',
        clientWebsite: 'https://israr.ma/',
        preview: israrPreview,
        timeline: {
            en: "2025 (Digital platform launch)",
            fr: "2025 (Lancement de la plateforme numérique)"
        },
        challenges: [
            { en: "Serving survivors and associations with sensitive help-seeking flows", fr: "Servir les survivantes et associations avec des parcours d’aide sensibles" },
            { en: "Showcasing programs and regional impact for a 19-association network", fr: "Présenter programmes et impact régional pour un réseau de 19 associations" },
            { en: "Bilingual French / Arabic institutional content", fr: "Contenu institutionnel bilingue français / arabe" }
        ],
        solutions: [
            { en: "Clear public IA with Accueil, Programmes, Aide juridique, and help CTA", fr: "IA publique claire avec Accueil, Programmes, Aide juridique et CTA d’aide" },
            { en: "Program cards with status filters and regional impact storytelling", fr: "Cartes programmes avec filtres de statut et storytelling d’impact régional" },
            { en: "Laravel + Inertia + React stack for maintainable bilingual pages", fr: "Stack Laravel + Inertia + React pour des pages bilingues maintenables" }
        ],
        keyFeatures: [
            { en: "Coalition presentation and timeline (SaMMa, digital platform)", fr: "Présentation de la coalition et parcours (SaMMa, plateforme numérique)" },
            { en: "Programs directory with ongoing / closed filters", fr: "Annuaire des programmes avec filtres en cours / clôturés" },
            { en: "Help-seeking CTA and legal-aid pathways", fr: "CTA « Je cherche de l’aide » et parcours d’aide juridique" },
            { en: "Publications, blog, and petitions sections", fr: "Sections publications, blog et pétitions" },
            { en: "French / Arabic language support", fr: "Support français / arabe" }
        ],
        lessonsLearned: [
            { en: "Designing civic platforms around safety and trust", fr: "Concevoir des plateformes civiques autour de la sécurité et de la confiance" },
            { en: "Balancing advocacy storytelling with operational program data", fr: "Équilibrer storytelling de plaidoyer et données opérationnelles des programmes" },
            { en: "Building for multi-association networks at national scale", fr: "Construire pour des réseaux multi-associations à l’échelle nationale" }
        ],
        futureImprovements: [
            { en: "Richer member-association dashboards", fr: "Tableaux de bord associations membres plus riches" },
            { en: "Deeper impact analytics by region and program", fr: "Analyses d’impact plus poussées par région et programme" }
        ],
        additionalImages: [israr2, israr3]
    },
    {
        id: 1,
        name: 'A1 Atelier',
        role: {
            en: "Full-Stack Contributor",
            fr: "Contributeur Full-Stack"
        },
        authorship: "contributor",
        teamContext: {
            en: "Collaborative delivery for Atelier A1. Live site: ateliera1.com.",
            fr: "Livraison collaborative pour Atelier A1. Site live : ateliera1.com."
        },
        contributions: [
            {
                en: "Contributed to a Laravel + Inertia + Tailwind platform for A1 Atelier project management, client meetings, and resource scheduling.",
                fr: "Contribué à une plateforme Laravel + Inertia + Tailwind pour la gestion de projets, rendez-vous clients et planification des ressources d’A1 Atelier."
            },
            {
                en: "Worked on centralized scheduling (including FullCalendar integration) and an SPA-like client dashboard via Inertia.",
                fr: "Travaillé sur la planification centralisée (dont intégration FullCalendar) et un tableau de bord client de type SPA via Inertia."
            }
        ],
        website: 'https://ateliera1.com/',
        desc: {
            en: "We collaborated with A1 Atelier, an architecture company, to build a modern platform that streamlines project management, client meetings, and resource scheduling. Leveraging Laravel, Inertia, and Tailwind, we created a system that improves both internal workflows and client communication.",
            fr: "Nous avons collaboré avec A1 Atelier, une entreprise d’architecture, pour développer une plateforme moderne qui rationalise la gestion de projets, les réunions clients et la planification des ressources. En tirant parti de Laravel, Inertia et Tailwind, nous avons conçu un système qui améliore à la fois les flux de travail internes et la communication avec les clients."
        },
        detailedDesc: {
            en: "A robust project management solution tailored for A1 Atelier’s architectural workflows. The system simplifies scheduling, centralizes project timelines, and provides tools for client collaboration, all while offering a clean and intuitive user interface. Live at ateliera1.com.",
            fr: "Une solution de gestion de projet robuste adaptée aux flux de travail architecturaux de A1 Atelier. Le système simplifie la planification, centralise les échéances des projets et fournit des outils de collaboration avec les clients, tout en offrant une interface claire. En ligne sur ateliera1.com."
        },
        techs: [
            { name: 'Laravel', color: 'bg-[#ff2d20]' },
            { name: 'Inertia', color: 'bg-[#3b4654]' },
            { name: 'Tailwind', color: 'bg-[#38bdf8]' },
        ],
        client: 'A1 Atelier',
        clientWebsite: 'https://ateliera1.com/',
        preview: lionsPreview,
        timeline: {
            en: "4 months (January 2024 - April 2024)",
            fr: "4 mois (Janvier 2024 - Avril 2024)"
        },
        challenges: [
            { en: "Coordinating multiple architectural projects with shared resources", fr: "Coordination de plusieurs projets architecturaux avec des ressources partagées" },
            { en: "Managing client meeting schedules alongside project deadlines", fr: "Gestion des rendez-vous clients en parallèle des échéances des projets" },
            { en: "Ensuring secure access for different user roles (architects, clients, contractors)", fr: "Assurer un accès sécurisé pour différents rôles utilisateurs (architectes, clients, entrepreneurs)" }
        ],
        solutions: [
            { en: "Implemented centralized scheduling with Laravel & FullCalendar integration", fr: "Mise en place d’une planification centralisée avec intégration Laravel & FullCalendar" },
            { en: "Used Inertia to provide a seamless SPA-like client dashboard", fr: "Utilisation d’Inertia pour offrir un tableau de bord fluide de type SPA" },
            { en: "Designed responsive UI with Tailwind for architects and clients", fr: "Conception d’une interface utilisateur réactive avec Tailwind pour les architectes et les clients" }
        ],
        keyFeatures: [
            { en: "Project timeline and milestone tracking", fr: "Suivi des échéances et jalons de projets" },
            { en: "Resource and equipment scheduling", fr: "Planification des ressources et équipements" },
            { en: "Client meeting coordination", fr: "Coordination des rendez-vous clients" },
            { en: "Automated progress reports", fr: "Rapports d’avancement automatisés" },
            { en: "Analytics for project performance", fr: "Analyses des performances des projets" }
        ],
        lessonsLearned: [
            { en: "Best practices for integrating Inertia with Laravel", fr: "Meilleures pratiques pour intégrer Inertia avec Laravel" },
            { en: "Scalable architectural project scheduling", fr: "Planification évolutive des projets architecturaux" },
            { en: "UI/UX design tailored for professional firms", fr: "Conception UI/UX adaptée aux entreprises professionnelles" }
        ],
        futureImprovements: [
            { en: "3D model integration for project previews", fr: "Intégration de modèles 3D pour les aperçus de projets" },
            { en: "Mobile app for on-site project updates", fr: "Application mobile pour les mises à jour de projet sur site" },
            { en: "Enhanced client collaboration tools", fr: "Outils de collaboration client améliorés" }
        ],
        additionalImages: [lions1, lions2, lions3]
    },

    {
        id: 2,
        name: 'Casatourat',
        role: {
            en: "Mobile App Developer — with LionsGeek / Casa Mémoire",
            fr: "Développeur d’applications mobiles — avec LionsGeek / Casa Mémoire"
        },
        authorship: "contributor",
        teamContext: {
            en: "Helped ship with LionsGeek for Casa Mémoire — team delivery, not sole authorship.",
            fr: "Contribué à la livraison avec LionsGeek pour Casa Mémoire — livraison en équipe, pas en solo."
        },
        contributions: [
            {
                en: "Helped ship Casatourat — a React Native / Expo heritage guide for exploring Casablanca’s buildings and history.",
                fr: "Contribué à Casatourat — un guide patrimoine React Native / Expo pour découvrir l’histoire des bâtiments de Casablanca."
            },
            {
                en: "Integrated GPS-based location services for interactive tours.",
                fr: "Intégré des services de géolocalisation GPS pour des visites interactives."
            },
            {
                en: "Delivered a cross-platform iOS and Android client backed by a Laravel API with LionsGeek.",
                fr: "Livré un client iOS et Android multiplateforme branché sur une API Laravel avec LionsGeek."
            }
        ],
        website: 'http://casatourat.ma/',
        desc: {
            en: "A mobile application built with React Native and Expo for the Casa Mémoire association to showcase Casablanca’s history — shipped with LionsGeek as a cross-platform iOS/Android client backed by a Laravel API.",
            fr: "Une application mobile React Native et Expo pour l’association Casa Mémoire mettant en valeur l’histoire de Casablanca — livrée avec LionsGeek en client iOS/Android multiplateforme branché sur une API Laravel."
        },
        detailedDesc: {
            en: "An immersive mobile experience that brings Casablanca's rich history to life through interactive tours, historical content, and location-based features. Built for Casa Mémoire association to promote cultural heritage.",
            fr: "Une expérience mobile immersive qui donne vie à la riche histoire de Casablanca à travers des visites interactives, du contenu historique et des fonctionnalités basées sur la géolocalisation. Développée pour l’association Casa Mémoire afin de promouvoir le patrimoine culturel."
        },
        techs: [
            { name: 'React Native', color: 'bg-[#00d8ff]' },
            { name: 'Expo', color: 'bg-white' },
            { name: 'Laravel', color: 'bg-[#ff2d20] text-white' },
        ],
        client: 'Casamemoire',
        clientWebsite: 'https://casamemoire.org',
        preview: casaPreview,
        timeline: {
            en: "6 months (June 2024 - December 2024)",
            fr: "6 mois (Juin 2024 - December 2024)"
        },
        challenges: [
            { en: "Cross-platform mobile development", fr: "Développement mobile multiplateforme" },
            { en: "GPS integration and location services", fr: "Intégration GPS et services de localisation" },
            { en: "Guest content accessibility", fr: "Accessibilité du contenu aux visiteurs" }
        ],
        solutions: [
            { en: "Used Expo for streamlined development workflow", fr: "Utilisation d’Expo pour un flux de développement simplifié" },
            { en: "Implemented layout and routes for users and guests", fr: "Implémentation de la navigation et des interfaces pour utilisateurs et visiteurs" },
            { en: "Created responsive design for various screen sizes", fr: "Conception d’un design réactif adapté à différentes tailles d’écran" }
        ],
        keyFeatures: [
            { en: "Interactive historical tours", fr: "Visites historiques interactives" },
            { en: "GPS-based location services", fr: "Services de localisation basés sur le GPS" },
            { en: "Multilingual support", fr: "Support multilingue" },
            { en: "Rich media content display", fr: "Affichage de contenu multimédia riche" },
            { en: "Push notifications", fr: "Notifications push" }
        ],
        lessonsLearned: [
            { en: "Mobile-first development principles", fr: "Principes de développement mobile-first" },
            { en: "Platform-specific UI/UX considerations", fr: "Considérations UI/UX spécifiques à chaque plateforme" },
            { en: "Performance optimization for mobile devices", fr: "Optimisation des performances pour les appareils mobiles" }
        ],
        futureImprovements: [
            { en: "Social sharing capabilities", fr: "Fonctionnalités de partage sur les réseaux sociaux" },
            { en: "User-generated content features", fr: "Fonctionnalités de contenu généré par les utilisateurs" }
        ],
        additionalImages: [casa2, casa3, casa4, casa5]
    },

    {
        id: 3,
        name: 'YES Africa',
        role: {
            en: "Web Developer — contributor (Jadara Foundation)",
            fr: "Développeur Web — contributeur (Fondation Jadara)"
        },
        authorship: "contributor",
        teamContext: {
            en: "Contributor work on the YES Africa / Jadara summit web platform — not described as sole authorship.",
            fr: "Travail de contributeur sur la plateforme web YES Africa / Jadara — non décrit comme auteur unique."
        },
        contributions: [
            {
                en: "Contributed to the YES Africa web platform — multilingual summit site, NGO registration, interactive map, and event operations.",
                fr: "Contribué à la plateforme web YES Africa — site summit multilingue, inscription ONG, carte interactive et opérations événementielles."
            },
            {
                en: "Worked with a React + Tailwind + Laravel stack for NGO directory, programs, and multi-language support.",
                fr: "Travaillé avec une stack React + Tailwind + Laravel pour l’annuaire ONG, les programmes et le support multilingue."
            }
        ],
        website: 'https://youthempowermentsummit.africa/',
        desc: {
            en: "YES Africa summit web platform for Fondation Jadara — connecting NGOs and supporting NEET youth across African countries with multilingual summit operations.",
            fr: "Plateforme web du summit YES Africa pour la Fondation Jadara — connecter les ONG et soutenir les jeunes NEET à travers l’Afrique avec des opérations summit multilingues."
        },
        detailedDesc: {
            en: "A platform connecting NGOs across Africa to support NEET (Not in Education, Employment, or Training) youth. Per experience records: multilingual summit site, NGO registration, interactive map, and event operations. Facilitates collaboration, resource sharing, and program coordination across multiple countries.",
            fr: "Une plateforme connectant les ONG à travers l’Afrique pour soutenir les jeunes NEET. Selon l’expérience : site summit multilingue, inscription ONG, carte interactive et opérations événementielles. Facilite la collaboration, le partage de ressources et la coordination des programmes."
        },
        techs: [
            { name: 'ReactJS', color: 'bg-[#00d8ff]' },
            { name: 'Tailwind', color: 'bg-[#30b8c7]' },
            { name: 'Laravel', color: 'bg-[#ff2d20] text-white' },
        ],
        client: 'Jadara Foundation',
        clientWebsite: 'https://jadara.ngo/',
        preview: africaPreview,
        timeline: {
            en: "2 months (January 2025 - February 2025)",
            fr: "2 mois (Janvier 2025 - Février 2025)",
        },
        challenges: [
            { en: "Multi-language support for an Africa-wide summit audience", fr: "Support multilingue pour un public de summit à l’échelle africaine" },
            { en: "NGO registration and event-operations flows on one platform", fr: "Flux d’inscription ONG et d’opérations événementielles sur une seule plateforme" },
            { en: "Presenting programs and NGO directory clearly for many organizations", fr: "Présenter clairement programmes et annuaire ONG pour de nombreuses organisations" }
        ],
        solutions: [
            { en: "Implemented multilingual UI patterns for summit content", fr: "Mise en place de patterns UI multilingues pour le contenu du summit" },
            { en: "Structured NGO directory, registration, and program presentation", fr: "Structuration de l’annuaire ONG, des inscriptions et de la présentation des programmes" },
            { en: "Used React + Laravel architecture for maintainable summit pages", fr: "Architecture React + Laravel pour des pages summit maintenables" }
        ],
        keyFeatures: [
            { en: "Multilingual summit website", fr: "Site summit multilingue" },
            { en: "NGO registration and directory", fr: "Inscription et annuaire des ONG" },
            { en: "Interactive map", fr: "Carte interactive" },
            { en: "Program and event operations content", fr: "Contenu programmes et opérations événementielles" }
        ],
        lessonsLearned: [
            { en: "International web development considerations", fr: "Considérations pour le développement web international" },
            { en: "Complex data visualization techniques", fr: "Techniques de visualisation de données complexes" },
            { en: "Collaborative platform architecture", fr: "Architecture de plateforme collaborative" }
        ],
        futureImprovements: [
            { en: "Mobile application development", fr: "Développement d’une application mobile" },
            { en: "Advanced analytics dashboard", fr: "Tableau de bord d’analytique avancé" }
        ],
        additionalImages: [africa2, africa3, africa4]
    },
    {
        id: 4,
        name: 'Her Day For Her',
        role: {
            en: "Web Contributor — YES Africa / Jadara ecosystem",
            fr: "Contributeur Web — écosystème YES Africa / Jadara"
        },
        authorship: "contributor",
        teamContext: {
            en: "Contributed within the YES Africa / Jadara ecosystem (per experience). Detailed per-module ownership is limited in the repository.",
            fr: "Contribué au sein de l’écosystème YES Africa / Jadara (selon l’expérience). La propriété détaillée par module est limitée dans le dépôt."
        },
        contributions: [
            {
                en: "Contributed to the Her Day For Her initiative website within the YES Africa ecosystem.",
                fr: "Contribué au site de l’initiative Her Day For Her au sein de l’écosystème YES Africa."
            },
            {
                en: "Worked with Inertia and Tailwind on a short delivery window (about 2 weeks).",
                fr: "Travaillé avec Inertia et Tailwind sur une fenêtre de livraison courte (environ 2 semaines)."
            }
        ],
        website: '', // herdayforher.ma: certificate expired in April 2026
        desc: {
            en: "Website for Her Day For Her — a leadership initiative by the Fondation Marocaine de l’Étudiant (FME) empowering young Moroccan women scholars through mentorship, soft skills training, and career guidance.",
            fr: "Site pour Her Day For Her — une initiative de leadership de la Fondation Marocaine de l’Étudiant (FME) pour autonomiser les jeunes étudiantes marocaines via mentorat, soft skills et orientation professionnelle."
        },
        detailedDesc: {
            en: "A leadership development program by the Fondation Marocaine de l’Étudiant (FME) for young Moroccan women — especially scholarship recipients — with MasterClasses, mentorship, and outreach events. This portfolio case documents the web presence delivered in the YES Africa / Jadara ecosystem; deeper feature-level contribution details need confirmation.",
            fr: "Un programme de leadership de la Fondation Marocaine de l’Étudiant (FME) pour les jeunes femmes marocaines — notamment boursières — avec MasterClasses, mentorat et événements. Ce cas documente la présence web livrée dans l’écosystème YES Africa / Jadara ; le détail des contributions par fonctionnalité nécessite confirmation."
        },
        techs: [
            { name: 'Inertia', color: 'bg-[#00d8ff]' },
            { name: 'Tailwind', color: 'bg-[#30b8c7]' },
        ],
        client: 'Jadara Foundation',
        clientWebsite: 'https://jadara.ngo/',
        preview: herPreview,
        timeline: {
            en: "2 weeks (August 2025)",
            fr: "2 semaines (Août 2025)"
        },
        challenges: [
            { en: "Presenting a leadership initiative clearly for Moroccan women scholars", fr: "Présenter clairement une initiative de leadership pour les étudiantes marocaines" },
            { en: "Shipping a polished institutional site in a short timeline", fr: "Livrer un site institutionnel soigné dans un délai court" },
            { en: "Aligning content around mentorship, MasterClasses, and career guidance", fr: "Aligner le contenu autour du mentorat, des MasterClasses et de l’orientation" }
        ],
        solutions: [
            { en: "Used Inertia + Tailwind for a fast, maintainable front-end delivery", fr: "Utilisation d’Inertia + Tailwind pour une livraison front rapide et maintenable" },
            { en: "Focused pages on program storytelling and participation pathways", fr: "Pages centrées sur le storytelling du programme et les parcours de participation" },
            { en: "Kept scope tight to match a two-week delivery window", fr: "Périmètre serré pour tenir une fenêtre de deux semaines" }
        ],
        keyFeatures: [
            { en: "Program presentation for Her Day For Her / FME", fr: "Présentation du programme Her Day For Her / FME" },
            { en: "Mentorship and MasterClass-oriented content", fr: "Contenu orienté mentorat et MasterClasses" },
            { en: "Institutional web presence for women scholars", fr: "Présence web institutionnelle pour les étudiantes" }
        ],
        lessonsLearned: [
            { en: "Shipping institutional campaign sites under short deadlines", fr: "Livrer des sites de campagne institutionnels sous délais courts" },
            { en: "Keeping contribution claims limited to verified scope", fr: "Limiter les claims de contribution au périmètre vérifié" }
        ],
        futureImprovements: [
            { en: "Richer application / registration flows if the program expands", fr: "Flux de candidature / inscription plus riches si le programme s’étend" },
            { en: "Deeper documentation of individual contribution areas", fr: "Documentation plus précise des zones de contribution individuelles" }
        ],
        additionalImages: [her2, her3]
    },

    {
        id: 5,
        name: 'MOOC Platform',
        role: {
            en: "Full-Stack Developer — YES Africa / Jadara (YES Learning)",
            fr: "Développeur Full-Stack — YES Africa / Jadara (YES Learning)"
        },
        authorship: "contributor",
        teamContext: {
            en: "YES Learning / MOOC work under the YES Africa / Jadara Foundation ecosystem — not a personal side project.",
            fr: "Travail YES Learning / MOOC dans l’écosystème YES Africa / Fondation Jadara — pas un projet personnel."
        },
        contributions: [
            {
                en: "Developed a Laravel + Vue.js + MySQL MOOC-style learning platform with course management and student enrollment for the YES / Jadara learning track.",
                fr: "Développé une plateforme d’apprentissage type MOOC Laravel + Vue.js + MySQL avec gestion des cours et inscription des étudiants pour le parcours YES / Jadara."
            },
            {
                en: "Implemented progress tracking, quizzes/assessments, and role-based access for students, instructors, and admins.",
                fr: "Mis en place le suivi des progrès, quiz/évaluations et accès basé sur les rôles pour étudiants, enseignants et admins."
            }
        ],
        website: '',
        desc: {
            en: "YES Learning / MOOC platform in the YES Africa / Jadara ecosystem — course management, student enrollment, progress tracking, and interactive learning modules.",
            fr: "Plateforme YES Learning / MOOC dans l’écosystème YES Africa / Jadara — gestion des cours, inscription des étudiants, suivi des progrès et modules d’apprentissage interactifs."
        },
        detailedDesc: {
            en: "An educational platform for online courses with multiple learning formats, assessment tools, and analytics for instructors and students. Built with Laravel, Vue.js, MySQL, and Tailwind as part of YES Learning under Jadara / YES Africa.",
            fr: "Une plateforme éducative pour cours en ligne avec plusieurs formats d’apprentissage, outils d’évaluation et analyses pour enseignants et étudiants. Développée avec Laravel, Vue.js, MySQL et Tailwind dans le cadre de YES Learning sous Jadara / YES Africa."
        },
        techs: [
            { name: 'Laravel', color: 'bg-[#ff2d20] text-white' },
            { name: 'Vue.js', color: 'bg-[#4FC08D] text-white' },
            { name: 'MySQL', color: 'bg-[#4479A1] text-white' },
            { name: 'Tailwind', color: 'bg-[#30b8c7]' },
        ],
        client: 'Jadara Foundation',
        clientWebsite: 'https://jadara.ngo/',
        preview: moocPreview,
        timeline: {
            en: "3 months (2025 — YES Learning / Jadara)",
            fr: "3 mois (2025 — YES Learning / Jadara)"
        },
        challenges: [
            { en: "Scalable video streaming and content delivery", fr: "Diffusion vidéo évolutive et livraison de contenu" },
            { en: "Complex user role management (students, instructors, admins)", fr: "Gestion complexe des rôles utilisateurs (étudiants, enseignants, administrateurs)" },
            { en: "Real-time progress tracking and analytics", fr: "Suivi des progrès et analyses en temps réel" }
        ],
        solutions: [
            { en: "Implemented efficient video streaming with adaptive quality", fr: "Implémentation d’un streaming vidéo efficace avec qualité adaptative" },
            { en: "Built comprehensive role-based access control system", fr: "Création d’un système complet de gestion des accès basé sur les rôles" },
            { en: "Created detailed analytics dashboard with real-time updates", fr: "Création d’un tableau de bord analytique avec mises à jour en temps réel" }
        ],
        keyFeatures: [
            { en: "Course creation and management tools", fr: "Outils de création et de gestion de cours" },
            { en: "Video streaming and content delivery", fr: "Streaming vidéo et diffusion de contenu" },
            { en: "Student progress tracking", fr: "Suivi des progrès des étudiants" },
            { en: "Interactive quizzes and assessments", fr: "Quiz interactifs et évaluations" },
            { en: "Discussion forums and community features", fr: "Forums de discussion et fonctionnalités communautaires" },
            { en: "Certificate generation system", fr: "Système de génération de certificats" }
        ],
        lessonsLearned: [
            { en: "Large-scale application architecture", fr: "Architecture d’application à grande échelle" },
            { en: "Video streaming optimization", fr: "Optimisation du streaming vidéo" },
            { en: "Educational technology best practices", fr: "Bonnes pratiques en technologie éducative" }
        ],
        futureImprovements: [
            { en: "Mobile application development", fr: "Développement d’une application mobile" },
            { en: "AI-powered personalized learning paths", fr: "Parcours d’apprentissage personnalisés basés sur l’IA" },
            { en: "Advanced analytics and reporting", fr: "Analyses et rapports avancés" }
        ],
        additionalImages: [mooc2, mooc3, mooc4, mooc5]
    },
    {
        id: 6,
        name: 'YES Mobile App',
        role: {
            en: "Mobile Developer — Jadara / YES Africa companion app",
            fr: "Développeur Mobile — app compagnon Jadara / YES Africa"
        },
        authorship: "contributor",
        teamContext: {
            en: "About experience records this as YES Mobile for Jadara Foundation participants during the summit. The previous “Personal project” timeline label was incorrect relative to that evidence.",
            fr: "L’expérience About enregistre YES Mobile pour les participants Jadara pendant le summit. L’ancien libellé « Projet personnel » était incorrect par rapport à cette preuve."
        },
        contributions: [
            {
                en: "Built YES Mobile, the React Native / Expo companion app (Firebase, Redux) used by participants during the YES Africa summit.",
                fr: "Développé YES Mobile, l’app compagnon React Native / Expo (Firebase, Redux) utilisée par les participants pendant le summit YES Africa."
            },
            {
                en: "Worked on mobile access to NGO resources, program information, offline content access, and push notifications.",
                fr: "Travaillé sur l’accès mobile aux ressources ONG, infos programmes, contenu hors ligne et notifications push."
            }
        ],
        website: 'https://youthempowermentsummit.africa/',
        desc: {
            en: "Mobile companion app for the YES Africa platform — React Native / Expo access to NGO resources, program information, and community features for summit participants.",
            fr: "Application mobile compagnon de la plateforme YES Africa — accès React Native / Expo aux ressources ONG, infos programmes et fonctionnalités communautaires pour les participants du summit."
        },
        detailedDesc: {
            en: "A mobile application that brings the YES Africa platform to smartphones for participants. Features offline capabilities, push notifications, and location-based services. Stack: React Native, Expo, Firebase, Redux. Delivered in the Jadara Foundation / YES Africa context.",
            fr: "Une application mobile qui porte YES Africa sur smartphone pour les participants. Fonctionnalités hors ligne, notifications push et services basés sur la localisation. Stack : React Native, Expo, Firebase, Redux. Livrée dans le contexte Fondation Jadara / YES Africa."
        },
        techs: [
            { name: 'React Native', color: 'bg-[#00d8ff]' },
            { name: 'Expo', color: 'bg-white text-black' },
            { name: 'Firebase', color: "bg-alpha text-white" },
            { name: 'Redux', color: 'bg-[#764ABC] text-white' },
        ],
        client: 'Jadara Foundation',
        clientWebsite: 'https://jadara.ngo/',
        preview: yesmobilePreview,
        timeline: {
            en: "3 months (2025 — Jadara / YES Africa companion app)",
            fr: "3 mois (2025 — app compagnon Jadara / YES Africa)"
        },
        challenges: [
            { en: "Cross-platform mobile development for diverse African markets", fr: "Développement mobile multiplateforme pour divers marchés africains" },
            { en: "Offline functionality for areas with limited connectivity", fr: "Fonctionnalité hors ligne pour les zones à connectivité limitée" },
            { en: "Multi-language support for summit participants", fr: "Support multilingue pour les participants du summit" }
        ],
        solutions: [
            { en: "Used React Native with Expo for efficient cross-platform development", fr: "Utilisation de React Native avec Expo pour un développement multiplateforme efficace" },
            { en: "Implemented offline-first architecture with local data caching", fr: "Mise en place d’une architecture hors ligne avec mise en cache locale des données" },
            { en: "Created flexible internationalization system", fr: "Création d’un système d’internationalisation flexible" }
        ],
        keyFeatures: [
            { en: "NGO directory with location-based search", fr: "Annuaire des ONG avec recherche basée sur la localisation" },
            { en: "Program enrollment and tracking", fr: "Inscription et suivi des programmes" },
            { en: "Offline content access", fr: "Accès au contenu hors ligne" },
            { en: "Push notifications for opportunities", fr: "Notifications push pour les opportunités" },
            { en: "Multi-language support", fr: "Support multilingue" },
            { en: "Community messaging features", fr: "Fonctionnalités de messagerie communautaire" }
        ],
        lessonsLearned: [
            { en: "Mobile-first development for emerging markets", fr: "Développement mobile-first pour les marchés émergents" },
            { en: "Offline-first application architecture", fr: "Architecture d’application hors ligne par défaut" },
            { en: "Cross-cultural mobile UX design", fr: "Conception UX mobile interculturelle" }
        ],
        futureImprovements: [
            { en: "Voice interface for accessibility", fr: "Interface vocale pour l’accessibilité" },
            { en: "Richer offline sync for program content", fr: "Sync hors ligne plus riche pour le contenu des programmes" }
        ],
        additionalImages: [yesmobile2, yesmobile3, yesmobile4, yesmobile5]
    },

    // ClickTee hidden for now
    /*
    {
    id: 7,
    name: 'ClickTee',
    website: 'https://clicktee.ma/',
    desc: {
        en: "ClickTee is an online store dedicated to unique, artist-designed T-shirts. Our goal was to create a smooth and engaging shopping experience where customers can easily explore collections, preview designs, and securely place orders.",
        fr: "ClickTee est une boutique en ligne dédiée aux T-shirts uniques conçus par des artistes. Notre objectif était de créer une expérience d’achat fluide et engageante, permettant aux clients d’explorer facilement les collections, d’apercevoir les designs et de passer des commandes en toute sécurité."
    },
    detailedDesc: {
        en: "ClickTee provides a platform for independent artists to showcase their creativity through T-shirt designs. We built a fast and responsive e-commerce system that highlights artwork while ensuring intuitive browsing and checkout. The platform supports promotions, customer accounts, and dynamic product filtering.",
        fr: "ClickTee offre une plateforme permettant aux artistes indépendants de mettre en valeur leur créativité à travers des designs de T-shirts. Nous avons développé un système e-commerce rapide et réactif qui met en avant les œuvres tout en assurant une navigation et un paiement intuitifs. La plateforme prend en charge les promotions, les comptes clients et le filtrage dynamique des produits."
    },
    techs: [
        { name: 'Laravel', color: 'bg-[#ff2d20]' },
        { name: 'Inertia', color: 'bg-[#3b4654]' },
        { name: 'Tailwind', color: 'bg-[#38bdf8]' },
    ],
    client: 'ClickTee',
    clientWebsite: 'https://clicktee.ma/',
    preview: clickteePreview,
    timeline: {
        en: "3 months (May 2024 - July 2024)",
        fr: "3 mois (Mai 2024 - Juillet 2024)"
    },
    challenges: [
        { en: "Showcasing unique T-shirt designs without overwhelming users", fr: "Mettre en valeur les designs uniques de T-shirts sans surcharger les utilisateurs" },
        { en: "Implementing secure and user-friendly checkout", fr: "Mise en place d’un processus de paiement sécurisé et convivial" },
        { en: "Ensuring responsive design across devices", fr: "Assurer un design réactif sur tous les appareils" }
    ],
    solutions: [
        { en: "Grid-based product display with filtering and search", fr: "Affichage des produits en grille avec filtrage et recherche" },
        { en: "Integrated payment gateway with Laravel cashier", fr: "Intégration d’une passerelle de paiement avec Laravel cashier" },
        { en: "Tailwind-based responsive UI optimized for mobile shopping", fr: "UI réactive basée sur Tailwind, optimisée pour les achats mobiles" }
    ],
    keyFeatures: [
        { en: "Artist-driven T-shirt collections", fr: "Collections de T-shirts conçus par des artistes" },
        { en: "Product previews with zoom & detail views", fr: "Aperçus des produits avec zoom et vues détaillées" },
        { en: "Shopping cart & secure checkout", fr: "Panier et paiement sécurisé" },
        { en: "Customer accounts with order history", fr: "Comptes clients avec historique des commandes" },
        { en: "Discount codes and promotions", fr: "Codes de réduction et promotions" }
    ],
    lessonsLearned: [
        { en: "Balancing aesthetics with performance in e-commerce", fr: "Équilibrer l’esthétique et les performances dans l’e-commerce" },
        { en: "Best practices for integrating payment systems", fr: "Meilleures pratiques pour intégrer des systèmes de paiement" },
        { en: "Designing for both desktop and mobile users", fr: "Concevoir pour les utilisateurs desktop et mobiles" }
    ],
    futureImprovements: [
        { en: "Artist dashboard for uploading designs", fr: "Tableau de bord artiste pour téléverser des designs" },
        { en: "AI-powered product recommendations", fr: "Recommandations de produits basées sur l’IA" },
        { en: "Integration with print-on-demand services", fr: "Intégration avec des services d’impression à la demande" }
    ],
    additionalImages: [clicktee1, clicktee2, clicktee3]
    },
    */

    {
    id: 8,
    name: 'SONOTIC',
    role: {
        en: "Frontend Developer — personal static site",
        fr: "Développeur Frontend — site statique personnel"
    },
    authorship: "sole",
    teamContext: {
        en: "Personal project: a static marketing website with no backend. Stack is React, Vite, and Tailwind CSS only.",
        fr: "Projet personnel : site marketing statique sans backend. Stack React, Vite et Tailwind CSS uniquement."
    },
    contributions: [
        {
            en: "Built the full SONOTIC static corporate website alone with React, Vite, and Tailwind CSS.",
            fr: "Construit seul l’ensemble du site corporate statique SONOTIC avec React, Vite et Tailwind CSS."
        },
        {
            en: "Implemented a responsive product catalog presentation for PVC, HDPE, steel, and concrete materials plus contact/inquiry forms — no backend/API layer.",
            fr: "Mis en place une présentation catalogue responsive pour PVC, HDPE, acier et béton, plus formulaires de contact/demande — sans couche backend/API."
        }
    ],
    website: 'https://sonotic.ma/',
    desc: {
        en: "Personal static corporate website for SONOTIC — Morocco’s industrial and food-grade pipe supplier. React + Vite + Tailwind only; no backend.",
        fr: "Site corporate statique personnel pour SONOTIC — fournisseur marocain de tuyaux industriels et alimentaires. React + Vite + Tailwind uniquement ; pas de backend."
    },
    detailedDesc: {
        en: "A static professional corporate website for SONOTIC highlighting company expertise and a diverse pipe product range. Built personally with React and Vite for performance, styled with Tailwind CSS. There is no Laravel or other backend on this project.",
        fr: "Un site web d'entreprise statique pour SONOTIC mettant en valeur l’expertise et une gamme diversifiée de tuyaux. Construit personnellement avec React et Vite pour les performances, stylé avec Tailwind CSS. Pas de Laravel ni d’autre backend sur ce projet."
    },
    techs: [
        { name: 'React', color: 'bg-[#00d8ff]' },
        { name: 'Vite', color: 'bg-[#646cff]' },
        { name: 'Tailwind CSS', color: 'bg-[#38bdf8]' },
    ],
    client: 'SONOTIC',
    clientWebsite: 'https://sonotic.ma/',
    preview: sonoticPreview,
    timeline: {
        en: "2 months (Personal static site)",
        fr: "2 mois (Site statique personnel)"
    },
    challenges: [
        { en: "Showcasing technical product specifications in an accessible way", fr: "Présenter les spécifications techniques des produits de manière accessible" },
        { en: "Creating a professional corporate image while maintaining usability", fr: "Créer une image d'entreprise professionnelle tout en maintenant la facilité d'utilisation" },
        { en: "Ensuring responsive design for various devices and screen sizes", fr: "Assurer un design réactif pour divers appareils et tailles d'écran" }
    ],
    solutions: [
        { en: "Designed intuitive product catalog with clear categorization", fr: "Conception d'un catalogue de produits intuitif avec catégorisation claire" },
        { en: "Implemented modern UI with Tailwind CSS for professional aesthetics", fr: "Mise en œuvre d'une interface moderne avec Tailwind CSS pour une esthétique professionnelle" },
        { en: "Built a fast static site with React and Vite — no backend required", fr: "Développement d’un site statique rapide avec React et Vite — sans backend" }
    ],
    keyFeatures: [
        { en: "Product catalog showcasing PVC, HDPE, steel, and concrete pipes", fr: "Catalogue de produits présentant des tuyaux en PVC, HDPE, acier et béton" },
        { en: "Company history and expertise presentation", fr: "Présentation de l'histoire et de l'expertise de l'entreprise" },
        { en: "Responsive design for all devices", fr: "Design réactif pour tous les appareils" },
        { en: "Contact and inquiry forms", fr: "Formulaires de contact et de demande" },
        { en: "Fast loading times and optimized static performance", fr: "Temps de chargement rapides et performances statiques optimisées" }
    ],
    lessonsLearned: [
        { en: "Best practices for static corporate website development", fr: "Meilleures pratiques pour le développement de sites corporate statiques" },
        { en: "Balancing technical content with user-friendly presentation", fr: "Équilibrer le contenu technique avec une présentation conviviale" },
        { en: "Optimizing React applications with Vite for production", fr: "Optimisation des applications React avec Vite pour la production" }
    ],
    futureImprovements: [
        { en: "Product configurator tool for custom pipe specifications", fr: "Outil de configuration de produits pour des spécifications de tuyaux personnalisées" },
        { en: "Multi-language support (Arabic, French, English)", fr: "Support multilingue (Arabe, Français, Anglais)" }
    ],
    additionalImages: [sonotic1, sonotic2, sonotic3]
    }

];

export const persoProjects: Project[] = [

    



];



