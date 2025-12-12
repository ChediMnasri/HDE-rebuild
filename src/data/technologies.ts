// HDE Systems Technologies Data
export interface Technology {
    id: string;
    name: string;
    category: string;
    logo?: string;
}

export const technologyCategories = [
    "Infrastructure",
    "Virtualisation",
    "Messagerie",
    "Sécurité",
    "Cloud",
    "Développement",
    "Base de données",
    "Monitoring",
] as const;

export const technologies: Technology[] = [
    // Infrastructure
    {
        id: "windows-server",
        name: "Windows Server",
        category: "Infrastructure",
    },
    {
        id: "linux",
        name: "Linux",
        category: "Infrastructure",
    },
    {
        id: "active-directory",
        name: "Active Directory",
        category: "Infrastructure",
    },

    // Virtualisation
    {
        id: "vmware",
        name: "VMware",
        category: "Virtualisation",
    },
    {
        id: "hyper-v",
        name: "Hyper-V",
        category: "Virtualisation",
    },
    {
        id: "citrix",
        name: "Citrix",
        category: "Virtualisation",
    },

    // Messagerie
    {
        id: "exchange",
        name: "Microsoft Exchange",
        category: "Messagerie",
    },
    {
        id: "office365",
        name: "Office 365",
        category: "Messagerie",
    },
    {
        id: "teams",
        name: "Microsoft Teams",
        category: "Messagerie",
    },

    // Sécurité
    {
        id: "firewall",
        name: "Firewall",
        category: "Sécurité",
    },
    {
        id: "antivirus",
        name: "Antivirus",
        category: "Sécurité",
    },
    {
        id: "vpn",
        name: "VPN",
        category: "Sécurité",
    },

    // Cloud
    {
        id: "azure",
        name: "Microsoft Azure",
        category: "Cloud",
    },
    {
        id: "aws",
        name: "AWS",
        category: "Cloud",
    },

    // Développement
    {
        id: "dotnet",
        name: ".NET",
        category: "Développement",
    },
    {
        id: "nodejs",
        name: "Node.js",
        category: "Développement",
    },
    {
        id: "react",
        name: "React",
        category: "Développement",
    },

    // Base de données
    {
        id: "sql-server",
        name: "SQL Server",
        category: "Base de données",
    },
    {
        id: "mysql",
        name: "MySQL",
        category: "Base de données",
    },
    {
        id: "postgresql",
        name: "PostgreSQL",
        category: "Base de données",
    },

    // Monitoring
    {
        id: "nagios",
        name: "Nagios",
        category: "Monitoring",
    },
    {
        id: "zabbix",
        name: "Zabbix",
        category: "Monitoring",
    },
];

export function getTechnologiesByCategory(category: string): Technology[] {
    return technologies.filter((tech) => tech.category === category);
}
