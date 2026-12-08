// Cómo llegan los datos de la API (NestJS + PostgreSQL)

export type Plan = {
  id: number; // PostgreSQL genera los id como números
  name: string;
  monthlyPrice: number;
};

export type GymClass = {
  id: number;
  activity: string;
  room: string;
  startsAt: string; // fecha en texto ISO: "2026-11-02T09:00:00.000Z"
  spots: number;
  trainerName: string; // la API lo saca de la tabla trainers
};

// Lo que se envía para crear una clase (sin id: lo pone la base de datos).
// Sin trainerName: la API lo busca con el trainerId
export type NewGymClass = {
  activity: string;
  room: string;
  startsAt: string;
  spots: number;
  trainerId: number;
};

export type User = {
  id: number;
  email: string;
  role: "member" | "staff";
};
