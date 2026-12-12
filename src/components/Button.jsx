export default function Button({
  title,
  variant = "normal",
  onClick,
  children,
}) {
  const selectVariant = {
    cancel: "bg-[#DF301C] shadow-lg rounded-full text-sky-50 px-8 py-3",
    approve: "bg-[#527553] shadow-lg rounded-full text-sky-50 px-8 py-3",
    normal: "bg-[#C5A059] shadow-lg rounded-full text-sky-50 px-10 py-3",
    basic:
      "bg-white shadow-md border border-zinc-300 rounded-full text-gray-950 px-5 py-2",
  };

  return (
    <button
      onClick={onClick}
      className={`font-medium transition active:scale-95 cursor-pointer ${selectVariant[variant]}`}
    >
      {children}
      {title}
    </button>
  );
}
