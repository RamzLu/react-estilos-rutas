import { useNavigate } from "react-router";
import { useForm } from "../hooks/useForm";

export const Login = ({ onLogin }) => {
  const navegate = useNavigate();
  // el onLogin es un forma corta de escribir props.onLogin
  // por convencion de react cualquier prop que comience con on como onClick, onChange etc es una funcion "callback" que maneja eventos
  // el onLogi seria un prop que el componente Login espera recibir de su componente padre, este prop es una funcion,
  // el onLogin desarma el objeto de props
  //  desestructuramos el hook que hicimos
  //   console.log(onLogin);
  const { form, handleChange, handleReset } = useForm({
    username: "",
    password: "",
  });
  const { username, password } = form;
  const handleSubmit = (evento, onLogin) => {
    evento.preventDefault();
    // onLogin(username); // le pasamos el username al onLogin
    handleReset(); // reseteamos el formulario
    console.log(form);
    localStorage.setItem("isLogged", true);
    return navegate("/home");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-400/30 via-blue-700/40 to-purple-800/30 backdrop-blur-xl">
      <div className="relative w-full max-w-md p-8 rounded-2xl shadow-2xl border border-white/20 bg-white/10 backdrop-blur-lg">
        {/* Efecto decorativo */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 rounded-2xl blur-xl opacity-70" />

        <h2 className="text-3xl font-bold text-center text-white drop-shadow-md mb-6">
          Login
        </h2>

        <form
          onSubmit={(evento) => handleSubmit(evento, onLogin)}
          className="flex flex-col space-y-5 relative z-10"
        >
          <div className="flex flex-col">
            <label className="text-white/90 mb-1 font-medium">Username:</label>
            <input
              type="text"
              name="username"
              placeholder="username aqui"
              value={username}
              onChange={handleChange}
              required
              className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-sky-300 backdrop-blur-md"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white/90 mb-1 font-medium">Password:</label>
            <input
              type="password"
              name="password"
              placeholder="password aqui"
              value={password}
              onChange={handleChange}
              required
              className="px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-300 backdrop-blur-md"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600 hover:scale-[1.03] transition-transform duration-300 shadow-lg"
          >
            Login
          </button>
          <a href="/Register" className="href">
            ¿Aún no eres miembro?
          </a>
        </form>
      </div>
    </div>
  );
};
