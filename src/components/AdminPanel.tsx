import { motion } from "framer-motion";
import { PhoneForwarded, CheckCircle } from "lucide-react";
import type { Ticket } from '../hooks/useQueueSystem';

interface AdminPanelProps {
  servingTickets: Ticket[];
  waitingCount: number;
  onCallNext: (window: number) => void;
  onComplete: (ticketId: string) => void;
}

const WINDOWS = [1, 2, 3, 4];

export default function AdminPanel({ servingTickets, waitingCount, onCallNext, onComplete }: AdminPanelProps) {
  const occupiedWindows = new Set(servingTickets.map((t) => t.window));
  const availableWindows = WINDOWS.filter((w) => !occupiedWindows.has(w));

  return (
    <div className="shadow-card rounded-xl bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold text-foreground">Panel de Atención</h2>

      <div className="mb-4">
        <p className="mb-2 text-sm text-muted-foreground">Llamar siguiente turno a:</p>
        {availableWindows.length === 0 ? (
          <p className="rounded-lg bg-muted px-4 py-3 text-center text-sm text-muted-foreground">
            Todas las ventanillas están ocupadas
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {availableWindows.map((w) => (
              <motion.button
                key={w}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={waitingCount === 0}
                onClick={() => onCallNext(w)}
                className="flex items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <PhoneForwarded className="h-3.5 w-3.5" />
                V{w}
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {servingTickets.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-muted-foreground">Completar atención:</p>
          <div className="space-y-2">
            {servingTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between rounded-lg border border-border px-4 py-2"
              >
                <div>
                  <span className="ticket-number font-bold text-foreground">
                    {ticket.prefix}-{String(ticket.number).padStart(3, "0")}
                  </span>
                  <span className="ml-2 text-xs text-muted-foreground">V{ticket.window}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onComplete(ticket.id)}
                  className="rounded-full p-1.5 text-accent transition-colors hover:bg-accent/10"
                >
                  <CheckCircle className="h-5 w-5" />
                </motion.button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
