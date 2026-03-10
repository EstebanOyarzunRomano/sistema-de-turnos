import { Users, Clock, CheckCircle2, Activity } from "lucide-react";

interface StatsBarProps {
  waiting: number;
  serving: number;
  completed: number;
}

export default function StatsBar({ waiting, serving, completed }: StatsBarProps) {
  const stats = [
    { icon: Clock, label: "En espera", value: waiting, color: "text-primary" },
    { icon: Activity, label: "Atendiendo", value: serving, color: "text-accent" },
    { icon: CheckCircle2, label: "Completados", value: completed, color: "text-muted-foreground" },
    { icon: Users, label: "Total", value: waiting + serving + completed, color: "text-foreground" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="shadow-card rounded-xl bg-card p-4 text-center">
          <s.icon className={`mx-auto h-5 w-5 ${s.color}`} />
          <p className="ticket-number mt-1 text-2xl font-bold text-foreground">{s.value}</p>
          <p className="text-xs text-muted-foreground">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
