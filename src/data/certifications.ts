// HDE Systems Certifications & Partners Data
export interface Certification {
    id: string;
    name: string;
    issuer: string;
    description?: string;
    logo?: string;
}

export interface Partner {
    id: string;
    name: string;
    type: "Technology" | "Strategic" | "Reseller";
    logo?: string;
}

export const certifications: Certification[] = [
    {
        id: "microsoft-partner",
        name: "Microsoft Partner",
        issuer: "Microsoft",
        description: "Partenaire certifié Microsoft",
    },
    {
        id: "vmware-partner",
        name: "VMware Partner",
        issuer: "VMware",
        description: "Partenaire certifié VMware",
    },
    {
        id: "cisco-partner",
        name: "Cisco Partner",
        issuer: "Cisco",
        description: "Partenaire certifié Cisco",
    },
];

export const partners: Partner[] = [
    {
        id: "edf",
        name: "EDF",
        type: "Strategic",
    },
    {
        id: "ib-cegos",
        name: "IB CEGOS",
        type: "Strategic",
    },
    {
        id: "ansm",
        name: "ANSM",
        type: "Strategic",
    },
    {
        id: "ma-compta-data",
        name: "MA COMPTA DATA",
        type: "Strategic",
    },
    {
        id: "vinci",
        name: "VINCI",
        type: "Strategic",
    },
    {
        id: "axway",
        name: "AXWAY",
        type: "Technology",
    },
    {
        id: "inetum",
        name: "INETUM",
        type: "Technology",
    },
    {
        id: "picxie",
        name: "PICXIE",
        type: "Technology",
    },
];
