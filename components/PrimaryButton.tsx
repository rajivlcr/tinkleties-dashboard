export default function PrimaryButton({ children, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-xl shadow"
    >
      {children}
    </button>
  );
}
