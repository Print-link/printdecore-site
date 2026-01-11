import React, { useEffect, useMemo, useState } from 'react';

type UserRole = 'customer' | 'business' | 'vendor';

// A lightweight gateway to route users to the appropriate Printdecore apps
// based on their role. It progressively redirects and stores preference in localStorage.
export function UserGateway({ children }: { children: React.ReactNode }) {
  // const [remember, setRemember] = useState(true);
  const [redirecting, setRedirecting] = useState(false);

  // Read persisted role if available
  const persistedRole = useMemo(() => {
    try {
      const v = localStorage.getItem('pd_user_role') as UserRole | null;
      return v ?? null;
    } catch {
      return null;
    }
  }, []);

  // If a role was previously chosen, auto-hide gateway
  useEffect(() => {
    if (persistedRole) {
      // setVisible(false);
      // Trigger redirect automatically on first mount if a role is persisted
      redirectTo(persistedRole);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [persistedRole]);

  // Build redirect URL by role
  const getTargetUrl = (role: UserRole) => {
    switch (role) {
      case 'customer':
        // Customer app
        return 'https://app.printdecore.com';
      case 'business':
      case 'vendor':
        // Agent/Vendor portal
        return 'https://agents.printdecore.com';
      default:
        return 'https://app.printdecore.com';
    }
  };

  // Attempt to fetch geolocation and append to URL if possible
  const redirectWithGeo = (baseUrl: string, onGeo?: (query: string) => void) => {
    if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const params = new URLSearchParams();
          if (pos.coords?.latitude != null) params.set('lat', String(pos.coords.latitude));
          if (pos.coords?.longitude != null) params.set('lon', String(pos.coords.longitude));
          onGeo?.(baseUrl + '?' + params.toString());
        },
        () => {
          onGeo?.(baseUrl);
        },
        { timeout: 1000, maximumAge: 60000, enableHighAccuracy: false }
      );
    } else {
      onGeo?.(baseUrl);
    }
  };

  const redirectTo = (role: UserRole) => {
    if (redirecting) return;
    setRedirecting(true);
    const base = getTargetUrl(role);
    redirectWithGeo(base, (urlWithGeo) => {
      window.location.assign(urlWithGeo);
    });
  };


  return (
    <div
     
    >
     {children}
    </div>
  );

}
