// Français : Page d'inscription (Défi 3) pour créer un compte via l'API JWT.
// Derja : Page register bech na3mlou compte jdid; mba3d nsajjlouh direct fel Redux.

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setErreur('');
      setChargement(true);

      const res = await api.post('/users/register', { name, email, password });
      const { token, ...user } = res.data;

      dispatch(loginSuccess({ token, user }));
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || "Impossible de créer le compte.");
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Nouveau compte</p>
          <h1>Inscription</h1>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <label className="field">
          <span>Nom</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom"
            autoComplete="name"
            required
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@polytech.tn"
            autoComplete="email"
            required
          />
        </label>

        <label className="field">
          <span>Mot de passe</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 caractères"
            autoComplete="new-password"
            required
          />
        </label>

        {erreur && <p className="form-error">{erreur}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={chargement}>
            {chargement ? 'Création...' : "S'inscrire"}
          </button>
          <Link to="/login" className="card-link">
            Déjà un compte ? Se connecter
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Register;
