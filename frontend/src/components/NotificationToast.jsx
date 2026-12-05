// Français : Toast global affiché 3 secondes après une action, avec cleanup du timer.
// Derja : Toast global yban 3 secondes; cleanup yna7i timer bech ma yebqach yekhdem.

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

function NotificationToast() {
  const { message, visible, toastId } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!visible) return undefined;

    // Français : Chaque nouveau toast redémarre son propre délai de 3 secondes.
    // Derja : Kol toast jdid yebda 3 secondes mta3ou, w cleanup yna7i el timer.
    const timerId = setTimeout(() => {
      dispatch(hideToast());
    }, 3000);

    return () => clearTimeout(timerId);
  }, [visible, toastId, dispatch]);

  if (!visible) return null;

  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}

export default NotificationToast;
