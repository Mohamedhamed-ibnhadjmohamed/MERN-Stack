// Français : Page de connexion qui appelle l'API JWT puis met à jour Redux.
// Derja : Page login tconnecti m3a el backend, w ken tnjah tsajjel token/user fel Redux.

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

function Login() {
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

      // Français : Le backend renvoie { _id, name, email, role, token }.
      // Derja : El backend yrajja3 el user w token; n7ottouhom fel Redux b loginSuccess.
      const res = await api.post('/users/login', { email, password });
      const { token, ...user } = res.data;

      dispatch(loginSuccess({ token, user }));
      navigate('/articles');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Identifiants invalides.');
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Espace membre</p>
          <h1>Connexion</h1>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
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
            placeholder="Votre mot de passe"
            autoComplete="current-password"
            required
          />
        </label>

        {erreur && <p className="form-error">{erreur}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={chargement}>
            {chargement ? 'Connexion...' : 'Se connecter'}
          </button>
          <Link to="/register" className="card-link">
            Créer un compte
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
