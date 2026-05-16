import { Link } from 'react-router';
import { Dumbbell, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="w-8 h-8 text-blue-500" />
              <span className="font-bold text-xl text-white">FitGym Pro</span>
            </div>
            <p className="text-sm text-gray-400">
              Tu gimnasio moderno con tecnología avanzada para una experiencia fitness completa.
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h3 className="font-semibold text-white mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Planes de Membresía</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Entrenamiento Personal</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Clases Grupales</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Nutrición</Link></li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="font-semibold text-white mb-4">Empresa</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Políticas de Privacidad</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <span>info@fitgympro.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-500" />
                <span>+34 900 123 456</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500" />
                <span>Madrid, España</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2026 FitGym Pro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
