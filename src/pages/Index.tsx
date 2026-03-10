import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard } from "lucide-react";
import { useQueueSystem, type Ticket } from '../hooks/useQueueSystem';
import QueueDisplay from '../components/QueueDisplay';
import ServiceSelector from '../components/ServiceSelector';
import WaitingList from '../components/WaitingList';
import AdminPanel from '../components/AdminPanel';
import StatsBar from '../components/StatsBar';
import TicketHistory from '../components/TicketHistory';

const Index = () => {
  const {
    waitingTickets, servingTickets, completedTickets, completedCount,
    createTicket, callNext, completeTicket, avgServiceTime, getEstimatedWait,
  } = useQueueSystem();
  const [lastTicket, setLastTicket] = useState<Ticket | null>(null);
  const [tab, setTab] = useState<"client" | "admin">("client");

  const handleCreateTicket = (service: Parameters<typeof createTicket>[0]) => {
    const ticket = createTicket(service);
    setLastTicket(ticket);
    return ticket;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card shadow-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="gradient-primary flex h-10 w-10 items-center justify-center rounded-lg">
              <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Turno Fácil</h1>
              <p className="text-xs text-muted-foreground">Sistema de gestión de turnos</p>
            </div>
          </div>

          <div className="flex rounded-lg border border-border bg-background p-1">
            {(["client", "admin"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
                  tab === t
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "client" ? "Cliente" : "Admin"}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          <StatsBar
            waiting={waitingTickets.length}
            serving={servingTickets.length}
            completed={completedCount}
          />

          {tab === "client" ? (
            <>
              <div className="grid gap-6 lg:grid-cols-3">
                <ServiceSelector onSelect={handleCreateTicket} lastTicket={lastTicket} />
                <QueueDisplay servingTickets={servingTickets} waitingCount={waitingTickets.length} />
                <WaitingList tickets={waitingTickets} getEstimatedWait={getEstimatedWait} />
              </div>
              <TicketHistory tickets={completedTickets} avgServiceTime={avgServiceTime} />
            </>
          ) : (
            <>
              <div className="grid gap-6 lg:grid-cols-3">
                <AdminPanel
                  servingTickets={servingTickets}
                  waitingCount={waitingTickets.length}
                  onCallNext={callNext}
                  onComplete={completeTicket}
                />
                <QueueDisplay servingTickets={servingTickets} waitingCount={waitingTickets.length} />
                <WaitingList tickets={waitingTickets} getEstimatedWait={getEstimatedWait} />
              </div>
              <TicketHistory tickets={completedTickets} avgServiceTime={avgServiceTime} />
            </>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Index;
