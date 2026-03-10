import { motion, AnimatePresence } from "framer-motion";
import { Clock, Timer } from "lucide-react";
import type { Ticket } from '../hooks/useQueueSystem';
import { getServiceConfig } from '../hooks/useQueueSystem';

interface WaitingListProps {
  tickets: Ticket[];
  getEstimatedWait: (position: number) => number | null;
}

export default function WaitingList({ tickets, getEstimatedWait }: WaitingListProps) {
  const config = getServiceConfig();

  return (
    <div className="shadow-card rounded-xl bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <Clock className="h-5 w-5 text-muted-foreground" />
        <h2 className="text-lg font-semibold text-foreground">Cola de Espera</h2>
      </div>

      {tickets.length === 0 ? (
        <p className="py-6 text-center text-muted-foreground">No hay turnos en espera</p>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          <AnimatePresence>
            {tickets.map((ticket, i) => {
              const est = getEstimatedWait(i + 1);
              return (
                <motion.div
                  key={ticket.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ delay: i * 0.03 }}
                  className="flex items-center justify-between rounded-lg border border-border px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="ticket-number text-lg font-bold text-foreground">
                      {ticket.prefix}-{String(ticket.number).padStart(3, "0")}
                    </span>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                      {config[ticket.service].label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {est !== null && (
                      <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        <Timer className="h-3 w-3" />
                        ~{est} min
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {ticket.createdAt.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
