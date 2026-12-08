import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <CheckCircle2 size={18} color="#34d399" />
      <span>{toast.message}</span>
    </div>
  );
}
