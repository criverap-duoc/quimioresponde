import { BookOpen, FlaskConical, ShieldAlert } from "lucide-react";

import { Modal } from "./Modal";

const BLOCKS = [
  {
    Icon: BookOpen,
    title: "Responde con citas verificables",
    text: "Cada afirmación cita el artículo exacto. Si el corpus no cubre la pregunta, lo dice.",
  },
  {
    Icon: FlaskConical,
    title: "Consulta tu inventario",
    text: "Se conecta en solo lectura al inventario de ChemLab para responder qué reactivos tienes, cuáles vencen pronto y cuáles son incompatibles.",
  },
  {
    Icon: ShieldAlert,
    title: "Es referencial, no un dictamen",
    text: "No certifica cumplimiento ni sustituye la evaluación de un profesional. Verifica siempre contra la fuente oficial.",
  },
];

type Props = { open: boolean; onClose: () => void };

export function WelcomeModal({ open, onClose }: Props) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Bienvenido a QuimioResponde"
      footer={
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-fg transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Entendido
          </button>
        </div>
      }
    >
      <p className="mt-1 text-sm text-muted">
        Un asistente referencial para consultar normativa chilena de seguridad química y el inventario de tu
        laboratorio.
      </p>
      <ul className="mt-4 space-y-3">
        {BLOCKS.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <div className="space-y-0.5">
              <h3 className="text-sm font-semibold text-fg">{title}</h3>
              <p className="text-sm text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
