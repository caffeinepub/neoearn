import { Outlet } from '@tanstack/react-router';
import NeoHeader from './NeoHeader';
import Footer from '../landing/Footer';
import StarfieldBackground from '../effects/StarfieldBackground';

export default function NeoLayout() {
  return (
    <div className="relative min-h-screen bg-space-gradient overflow-x-hidden">
      <StarfieldBackground />
      <div className="relative z-10">
        <NeoHeader />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
