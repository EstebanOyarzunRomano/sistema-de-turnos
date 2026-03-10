import { motion, AnimatePresence } from "framer-motion";
import { Monitor } from "lucide-react";
import type { Ticket } from '../hooks/useQueueSystem';

interface QueueDisplayProps {
  servingTickets: Ticket[];
  waitingCount: number;
}

export default function QueueDisplay({ servingTickets, waitingCount }: QueueDisplayProps) {
  return (
    <div className="shadow-card rounded-xl bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <Monitor className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Turnos en Atención</h2>
      </div>

      {servingTickets.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">No hay turnos en atención</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <AnimatePresence>
            {servingTickets.map((ticket) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="gradient-primary rounded-lg p-4 text-primary-foreground shadow-ticket"
              >
                <div className="ticket-number text-3xl font-bold">
                  {ticket.prefix}-{String(ticket.number).padStart(3, "0")}
                </div>
                <div className="mt-1 text-sm opacity-80">
                  Ventanilla {ticket.window}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between rounded-lg bg-secondary px-4 py-2">
        <span className="text-sm text-muted-foreground">En espera</span>
        <span className="ticket-number text-lg font-bold text-foreground">{waitingCount}</span>
      </div>
    </div>
  );
}
