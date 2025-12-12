import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    tags: string[];
}

export function ServiceCard({ title, description, icon: Icon, tags }: ServiceCardProps) {
    return (
        <Card className="group relative overflow-hidden bg-white/10 backdrop-blur-sm border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-white/10">
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <CardHeader className="space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl text-white font-medium tracking-tight">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10 space-y-4">
                <p className="text-sm text-white/70 leading-relaxed">
                    {description}
                </p>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                    {tags.map((tag) => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-white/10 text-white/80 border border-white/20">
                            {tag}
                        </span>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}