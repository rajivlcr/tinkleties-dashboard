interface Props {
  title: string;
  value: string | number;
}

export default function DashboardCard({ title, value }: Props) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow hover:shadow-xl transition-all">
      <p className="text-gray-500 text-sm">{title}</p>

      <h2 className="text-4xl font-bold text-pink-600 mt-2">{value}</h2>
    </div>
  );
}
