import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

export function RegisterPage() {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form
      className="p-4 brutalism-border-accent flex flex-col gap-4 w-full max-w-lg mx-auto"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="name">Nama</label>
        <input
          autoFocus
          type="text"
          required
          name="name"
          placeholder="Masukkan nama Anda . . ."
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          required
          name="email"
          placeholder="Masukkan email Anda . . ."
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="password">Kata Sandi</label>
        <input
          type="password"
          required
          name="password"
          placeholder="Masukkan kata sandi Anda . . ."
        />
      </div>
      <Button type="submit">Daftar</Button>
      <p>
        Sudah punya akun? <Link to="/login">Masuk di sini.</Link>
      </p>
    </form>
  );
}
