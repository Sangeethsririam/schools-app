export default function SchoolCard({ school }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-3 flex flex-col">
      <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden mb-3">
        {school.imageUrl ? (
          <img src={school.imageUrl} alt={school.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full grid place-items-center text-gray-400 text-sm">No Image</div>
        )}
      </div>
      <h3 className="font-semibold text-lg line-clamp-1">{school.name}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">{school.address}</p>
      <p className="text-sm text-gray-500 mt-auto">{school.city}</p>
    </div>
  );
}
