export default function StatusMessage({ type = "info", title, children }) {
  const styles = {
    info: "border-green-500/20 bg-white",
    error: "border-red bg-red-500/10",
    loading: "border-yellow bg-yellow-500/20",
  };
  return (
    <div role={type === "error" ? "alert" : "status"} className={`rounded-2xl border-2 p-6 ${styles[type]}`}>
      <p className="font-display text-xl font-bold">{title}</p>
      {children && <div className="mt-1">{children}</div>}
    </div>
  );
}