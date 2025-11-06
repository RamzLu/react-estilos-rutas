import { useForm } from "../hooks/useForm";

export const Register = () => {
  const { form, handleChange, handleReset } = useForm({
    username: "",
    email: "",
    password: "",
    firstname: "",
    lastname: "",
  });
  const handleSubmit = (evento) => {
    evento.preventDefault();
    console.log(form);
    handleReset();
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-400/30 via-blue-700/40 to-purple-800/30 backdrop-blur-xl">
      <div className="relative w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-white/20 bg-white/10 backdrop-blur-lg">
        {/* Capa de brillo sutil */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 rounded-2xl blur-xl opacity-70" />

        <h2 className="text-3xl font-bold text-center text-white drop-shadow-md mb-6">
          Registro
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-5 relative z-10"
        >
          <div className="flex flex-col">
            <label className="text-white/90 mb-1 font-medium">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-sky-300 backdrop-blur-md"
              placeholder="Tu usuario"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white/90 mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-300 backdrop-blur-md"
              placeholder="tuemail@ejemplo.com"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white/90 mb-1 font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-300 backdrop-blur-md"
              placeholder="Contraseña segura"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white/90 mb-1 font-medium">First name</label>
            <input
              type="text"
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-sky-200 backdrop-blur-md"
              placeholder="Tu nombre"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white/90 mb-1 font-medium">Last name</label>
            <input
              type="text"
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
              className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-sky-200 backdrop-blur-md"
              placeholder="Tu apellido"
            />
          </div>

          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full mt-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600 hover:scale-[1.03] transition-transform duration-300 shadow-lg"
          >
            Registrarse
          </button>
          <a href="/Login" className="href">
            ¿Ya tienes una cuenta?
          </a>
        </form>
      </div>
    </div>
  );
};
