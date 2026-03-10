import { motion } from "framer-motion";
import { Ticket, CreditCard, MessageCircle, FileText } from "lucide-react";
import { type ServiceType, getServiceConfig } from '../hooks/useQueueSystem';
import type { Ticket as TicketType } from '../hooks/useQueueSystem';

const SERVICE_ICONS: Record<ServiceType, React.ReactNode> = {
  general: <Ticket className="h-6 w-6" />,
  pagos: <CreditCard className="h-6 w-6" />,
  consultas: <MessageCircle className="h-6 w-6" />,
  tramites: <FileText className="h-6 w-6" />,
};

interface ServiceSelectorProps {
  onSelect: (service: ServiceType) => TicketType;
  lastTicket: TicketType | null;
}

export default function ServiceSelector({ onSelect, lastTicket }: ServiceSelectorProps) {
  const config = getServiceConfig();

  return (
    <div className="shadow-card rounded-xl bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold text-foreground">Solicitar Turno</h2>
      <div className="grid grid-cols-2 gap-3">
        {(Object.entries(config) as [ServiceType, { label: string }][]).map(
          ([key, { label }], i) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onSelect(key)}
              className="flex flex-col items-center gap-2 rounded-lg border border-border bg-background p-4 text-foreground transition-colors hover:border-primary hover:bg-primary/5"
            >
              <span className="text-primary">{SERVICE_ICONS[key]}</span>
              <span className="text-sm font-medium">{label}</span>
            </motion.button>
          )
        )}
      </div>

      {lastTicket && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-lg gradient-success p-4 text-accent-foreground"
        >
          <p className="text-sm opacity-80">Tu turno es</p>
          <p className="ticket-number text-2xl font-bold">
            {lastTicket.prefix}-{String(lastTicket.number).padStart(3, "0")}
          </p>
        </motion.div>
      )}
    </div>
  );
}
