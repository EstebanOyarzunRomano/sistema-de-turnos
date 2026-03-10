import { useState, useCallback, useMemo } from "react";

export type ServiceType = "general" | "pagos" | "consultas" | "tramites";

export interface Ticket {
  id: string;
  number: number;
  service: ServiceType;
  prefix: string;
  status: "waiting" | "serving" | "completed";
  createdAt: Date;
  servedAt?: Date;
  completedAt?: Date;
  window?: number;
}

const SERVICE_CONFIG: Record<ServiceType, { label: string; prefix: string }> = {
  general: { label: "General", prefix: "G" },
  pagos: { label: "Pagos", prefix: "P" },
  consultas: { label: "Consultas", prefix: "C" },
  tramites: { label: "Trámites", prefix: "T" },
};

export const getServiceConfig = () => SERVICE_CONFIG;

export function useQueueSystem() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [counters, setCounters] = useState<Record<ServiceType, number>>({
    general: 0, pagos: 0, consultas: 0, tramites: 0,
  });

  const createTicket = useCallback((service: ServiceType) => {
    const config = SERVICE_CONFIG[service];
    const newNumber = counters[service] + 1;
    const ticket: Ticket = {
      id: `${config.prefix}-${newNumber}-${Date.now()}`,
      number: newNumber,
      service,
      prefix: config.prefix,
      status: "waiting",
      createdAt: new Date(),
    };
    setCounters((prev) => ({ ...prev, [service]: newNumber }));
    setTickets((prev) => [...prev, ticket]);
    return ticket;
  }, [counters]);

  const callNext = useCallback((window: number) => {
    setTickets((prev) => {
      const waiting = prev.filter((t) => t.status === "waiting");
      if (waiting.length === 0) return prev;
      const next = waiting[0];
      return prev.map((t) =>
        t.id === next.id
          ? { ...t, status: "serving" as const, window, servedAt: new Date() }
          : t
      );
    });
  }, []);

  const completeTicket = useCallback((ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? { ...t, status: "completed" as const, completedAt: new Date() }
          : t
      )
    );
  }, []);

  const waitingTickets = tickets.filter((t) => t.status === "waiting");
  const servingTickets = tickets.filter((t) => t.status === "serving");
  const completedTickets = tickets.filter((t) => t.status === "completed");

  const avgServiceTime = useMemo(() => {
    const completed = completedTickets.filter((t) => t.servedAt && t.completedAt);
    if (completed.length === 0) return null;
    const total = completed.reduce((sum, t) => {
      return sum + (t.completedAt!.getTime() - t.servedAt!.getTime());
    }, 0);
    return total / completed.length;
  }, [completedTickets]);

  const getEstimatedWait = useCallback(
    (position: number) => {
      if (avgServiceTime === null) return null;
      const activeWindows = Math.max(servingTickets.length, 1);
      return Math.ceil((position / activeWindows) * (avgServiceTime / 60000));
    },
    [avgServiceTime, servingTickets.length]
  );

  return {
    tickets, waitingTickets, servingTickets,
    completedTickets, completedCount: completedTickets.length,
    createTicket, callNext, completeTicket,
    avgServiceTime, getEstimatedWait,
  };
}
