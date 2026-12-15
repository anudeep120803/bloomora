
import { useEffect } from 'react';

import {
  useLocation,
  useNavigationType,
} from 'react-router-dom';

function ScrollToTop() {
  const {
    pathname,
    search,
    state,
  } = useLocation();

  const navigationType = useNavigationType();

  const preserveScroll =
    state?.preserveScroll === true;

  useEffect(() => {
    if (
      preserveScroll &&
      navigationType !== 'POP'
    ) {
      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [
    pathname,
    search,
    preserveScroll,
    navigationType,
  ]);

  return null;
}

export default ScrollToTop;
