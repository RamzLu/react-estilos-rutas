export const CharacterInfo = ({ data }) => {
  if (!data) return null;
  const image = `https://cdn.thesimpsonsapi.com/200/character/${data.id}.webp`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-300 to-yellow-100 p-6">
      <div className="relative max-w-sm w-full rounded-3xl shadow-2xl bg-yellow-50 border-4 border-yellow-400 overflow-hidden transform hover:scale-105 transition-transform duration-300">
        {/* Nube decorativa */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/60 rounded-full blur-2xl opacity-70" />
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/40 rounded-full blur-2xl opacity-60" />

        {/* Imagen del personaje */}
        <div className="flex justify-center mt-6">
          <img
            id="imagenCharacter"
            src={image}
            alt={data?.name}
            className="w-40 h-40 object-contain drop-shadow-md"
          />
        </div>

        {/* Datos del personaje */}
        <div className="p-6 text-center">
          <h1 className="text-3xl font-bold text-yellow-600 drop-shadow-md mb-1">
            {data?.name}
          </h1>
          <h2 className="text-lg text-blue-700 font-semibold mb-2">
            Edad: {data?.age}
          </h2>
          <h6 className="text-sm text-gray-700 italic mb-3">Id: {data?.id}</h6>
          <p className="text-gray-800 font-medium">{data?.description}</p>
        </div>

        {/* Borde inferior decorativo */}
        <div className="h-3 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400" />
      </div>
    </div>
  );
};
