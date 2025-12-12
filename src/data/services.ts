// HDE Systems Services Data - Full content from original website
import { LucideIcon, Server, Headphones, Code, Wrench, Monitor, Cloud, Mail, Shield, Printer } from "lucide-react";
import { Language } from "@/lib/translations";

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    tags: string[];
    image: string;
}

// Service translations with full original content
const serviceTranslations = {
    fr: {
        integration: {
            title: "L'Intégration des solutions & la mise en œuvre",
            description: "Nous sommes spécialisés dans l'intégration et la mise en œuvre de solutions robustes pour répondre aux besoins variés de nos clients. Nous proposons des datacenters publics et privés adaptés à vos exigences spécifiques, des solutions de cloud mutualisé et hybride pour une flexibilité maximale, ainsi que des mesures de protection des données et une sauvegarde centralisée pour assurer la sécurité de vos informations sensibles.",
        },
        assistance: {
            title: "L'Assistance & Encadrement",
            description: "Nous offrons une assistance personnalisée et un encadrement sur mesure pour répondre aux besoins spécifiques de nos clients. Notre approche comprend des cursus métiers adaptés aux attentes et aux objectifs de chaque client, des programmes de formation sur mesure conçus pour renforcer les compétences de vos équipes, et un encadrement continu pour garantir une adoption réussie des nouvelles technologies et des meilleures pratiques.",
        },
        development: {
            title: "Le Développement d'applications sur mesure",
            description: "Nous vous proposons des solutions logicielles personnalisées pour répondre précisément à vos besoins. Notre équipe assure un développement complet d'applications sur mesure. Le front-end de votre application est conçu pour offrir une expérience utilisateur intuitive, esthétique et conviviale. Le back-end est la base solide sur laquelle repose votre application, avec des systèmes robustes, évolutifs et sécurisés.",
        },
        maintenance: {
            title: "La Maintenance post-garantie",
            description: "Nous nous engageons à maintenir la continuité de votre activité même après la période de garantie. Notre solution de maintenance post-garantie comprend la mise en place d'un plan de remplacement rapide en cas de défaillances matérielles. En cas de besoin, notre équipe réactive est prête à intervenir rapidement pour minimiser les interruptions et assurer le bon fonctionnement de vos systèmes.",
        },
        infogerance: {
            title: "L'Infogérance informatique",
            description: "L'infogérance informatique chez HD&ES Services signifie que nous prenons en charge la gestion complète de vos ressources informatiques selon un contrat clair et transparent. Avec notre service, vous pouvez vous concentrer sur votre activité principale en toute tranquillité sachant que vos systèmes informatiques sont entre de bonnes mains.",
        },
        "virtual-infra": {
            title: "Les Solutions d'infrastructure virtuelle",
            description: "Nous offrons des solutions d'infrastructure virtuelle, basées sur VMware, HyperV et Proxmox. Nous assurons ainsi la migration fluide de vos machines virtuelles vers différentes plateformes pour une flexibilité et une efficacité maximales.",
        },
        messaging: {
            title: "Les Solutions de messagerie collaborative",
            description: "Nos solutions de messagerie collaborative sont conçues pour optimiser la communication au sein de votre entreprise. Nous déployons des systèmes sécurisés et multiserveurs, garantissant ainsi la confidentialité et la disponibilité de vos échanges.",
        },
        "high-availability": {
            title: "Les Solutions de haute disponibilité",
            description: "Nous sommes spécialisés dans le déploiement et la configuration de clusters sur des environnements hétérogènes tels que Unix, Linux et Windows. Nous vous offrons de la sorte une infrastructure robuste et fiable, garantissant une disponibilité optimale de vos services essentiels.",
        },
        printing: {
            title: "Les Solutions d'impression",
            description: "Nous proposons des solutions d'impression centralisées en partenariat avec des éditeurs les plus renommés tels que PaperCut, PrinterLogic et MyQ. Grâce à ces partenariats, nous vous offrons des solutions fiables et efficaces pour répondre à vos besoins d'impression.",
        },
    },
    en: {
        integration: {
            title: "Solution Integration & Implementation",
            description: "We specialize in the integration and implementation of robust solutions to meet the varied needs of our clients. We offer public and private datacenters tailored to your specific requirements, shared and hybrid cloud solutions for maximum flexibility, as well as data protection measures and centralized backup to ensure the security of your sensitive information.",
        },
        assistance: {
            title: "Assistance & Supervision",
            description: "We offer personalized assistance and tailored supervision to meet the specific needs of our clients. Our approach includes career paths adapted to the expectations and objectives of each client, customized training programs designed to strengthen your teams' skills, and continuous supervision to ensure successful adoption of new technologies and best practices.",
        },
        development: {
            title: "Custom Application Development",
            description: "We offer customized software solutions to precisely meet your needs. Our team provides complete custom application development. The front-end of your application is designed to offer an intuitive, aesthetic, and user-friendly experience. The back-end is the solid foundation on which your application rests, with robust, scalable, and secure systems.",
        },
        maintenance: {
            title: "Post-Warranty Maintenance",
            description: "We are committed to maintaining the continuity of your business even after the warranty period. Our post-warranty maintenance solution includes the implementation of a rapid replacement plan in case of hardware failures. If needed, our reactive team is ready to intervene quickly to minimize interruptions and ensure the smooth operation of your systems.",
        },
        infogerance: {
            title: "IT Management",
            description: "IT management at HD&ES Services means we take complete charge of managing your IT resources according to a clear and transparent contract. With our service, you can focus on your core business with peace of mind knowing that your IT systems are in good hands.",
        },
        "virtual-infra": {
            title: "Virtual Infrastructure Solutions",
            description: "We offer virtual infrastructure solutions based on VMware, HyperV, and Proxmox. We ensure smooth migration of your virtual machines to different platforms for maximum flexibility and efficiency.",
        },
        messaging: {
            title: "Collaborative Messaging Solutions",
            description: "Our collaborative messaging solutions are designed to optimize communication within your company. We deploy secure, multi-server systems, thus ensuring the confidentiality and availability of your exchanges.",
        },
        "high-availability": {
            title: "High Availability Solutions",
            description: "We specialize in the deployment and configuration of clusters on heterogeneous environments such as Unix, Linux, and Windows. We thus offer you a robust and reliable infrastructure, guaranteeing optimal availability of your essential services.",
        },
        printing: {
            title: "Printing Solutions",
            description: "We offer centralized printing solutions in partnership with the most renowned publishers such as PaperCut, PrinterLogic, and MyQ. Thanks to these partnerships, we offer you reliable and efficient solutions to meet your printing needs.",
        },
    },
};

// Base services with icons and tags - in original order from HDE website
const baseServices: { id: string; icon: LucideIcon; tags: string[]; image: string }[] = [
    {
        id: "integration",
        icon: Server,
        tags: ["Datacenter", "Cloud", "Sauvegarde"],
        image: "/images/services/integration.png",
    },
    {
        id: "assistance",
        icon: Headphones,
        tags: ["Formation", "Encadrement", "Support"],
        image: "/images/services/assistance.png",
    },
    {
        id: "development",
        icon: Code,
        tags: ["Front-end", "Back-end", "Sur mesure"],
        image: "/images/services/development.png",
    },
    {
        id: "maintenance",
        icon: Wrench,
        tags: ["Post-garantie", "Remplacement", "Réactivité"],
        image: "/images/services/maintenance.png",
    },
    {
        id: "infogerance",
        icon: Monitor,
        tags: ["Gestion", "Contrat", "Tranquillité"],
        image: "/images/services/infogerance.png",
    },
    {
        id: "virtual-infra",
        icon: Cloud,
        tags: ["VMware", "HyperV", "Proxmox"],
        image: "/images/services/virtual-infra.png",
    },
    {
        id: "messaging",
        icon: Mail,
        tags: ["Sécurisé", "Multiserveur", "Collaboration"],
        image: "/images/services/messaging.png",
    },
    {
        id: "high-availability",
        icon: Shield,
        tags: ["Unix", "Linux", "Windows"],
        image: "/images/services/high-availability.png",
    },
    {
        id: "printing",
        icon: Printer,
        tags: ["PaperCut", "PrinterLogic", "MyQ"],
        image: "/images/services/printing.png",
    },
];

// Get translated services based on language
export function getTranslatedServices(language: Language): Service[] {
    const translations = serviceTranslations[language];
    return baseServices.map((service) => ({
        ...service,
        title: translations[service.id as keyof typeof translations].title,
        description: translations[service.id as keyof typeof translations].description,
    }));
}

// Legacy export - defaults to French for backward compatibility
export const services: Service[] = getTranslatedServices("fr");
