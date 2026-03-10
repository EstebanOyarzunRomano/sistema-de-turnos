import { motion } from "framer-motion";
import { History } from "lucide-react";
import type { Ticket } from '../hooks/useQueueSystem';
import { getServiceConfig } from '../hooks/useQueueSystem';

interface TicketHistoryProps {
  tickets: Ticket[];
  avgServiceTime: number | null;
}

function formatDuration(ms: number) {
  const secs = Math.round(ms / 1000);
  if (secs < 60) return `${secs}s`;
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  return `${mins}m ${rem}s`;
}

export default function TicketHistory({ tickets, avgServiceTime }: TicketHistoryProps) {
  const config = getServiceConfig();
  const sorted = [...tickets].reverse();

  return (
    <div className="shadow-card rounded-xl bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-lg font-semibold text-foreground">Historial</h2>
        </div>
        {avgServiceTime !== null && (
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            Promedio: {formatDuration(avgServiceTime)}
          </span>
        )}
      </div>

      {sorted.length === 0 ? (
        <p className="py-6 text-center text-muted-foreground">Sin turnos completados aún</p>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {sorted.map((ticket, i) => {
            const duration =
              ticket.servedAt && ticket.completedAt
                ? ticket.completedAt.getTime() - ticket.servedAt.getTime()
                : null;
            return (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="ticket-number font-bold text-foreground">
                    {ticket.prefix}-{String(ticket.number).padStart(3, "0")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {config[ticket.service].label}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  {duration !== null && (
                    <span className="font-medium">{formatDuration(duration)}</span>
                  )}
                  <span>V{ticket.window}</span>
                  <span>
                    {ticket.completedAt?.toLocaleTimeString("es", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
