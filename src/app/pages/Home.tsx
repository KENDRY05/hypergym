import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Check, Dumbbell, Users, Clock, Zap, Star, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const plans = [
  {
    id: 'basic',
    name: 'Plan Básico',
    price: '29.99',
    priceAnnual: '299.99',
    description: 'Perfecto para principiantes',
    features: [
      'Acceso al gimnasio 24/7',
      'Uso de equipamiento básico',
      'Vestuarios y duchas',
      'App móvil de seguimiento',
      'Sistema de check-in con código QR',
    ],
    popular: false,
  },
  {
    id: 'premium',
    name: 'Plan Premium',
    price: '49.99',
    priceAnnual: '499.99',
    description: 'Para los más dedicados',
    features: [
      'Todo lo del Plan Básico',
      'Clases grupales ilimitadas',
      '2 sesiones de entrenamiento personal',
      'Acceso a zona premium',
      'Plan de nutrición personalizado',
      'Descuentos en productos',
    ],
    popular: true,
  },
  {
    id: 'family',
    name: 'Plan Familiar',
    price: '79.99',
    priceAnnual: '799.99',
    description: 'Fitness para toda la familia',
    features: [
      'Hasta 4 miembros de la familia',
      'Todo lo del Plan Premium',
      'Clases para niños incluidas',
      'Acceso a piscina y sauna',
      'Eventos familiares exclusivos',
      'Códigos QR individuales por miembro',
    ],
    popular: false,
  },
];

const testimonials = [
  {
    name: 'Carlos Rodríguez',
    rating: 5,
    comment: 'El sistema de check-in con código QR es súper rápido. Las instalaciones son de primera calidad.',
    plan: 'Premium',
  },
  {
    name: 'Ana Martínez',
    rating: 5,
    comment: 'Los entrenadores son excelentes y el sistema de seguimiento me ha ayudado a alcanzar mis metas.',
    plan: 'Básico',
  },
  {
    name: 'Familia López',
    rating: 5,
    comment: 'El plan familiar es perfecto. Nuestros hijos adoran las clases y nosotros disfrutamos del gimnasio.',
    plan: 'Familiar',
  },
];

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-blue-600 to-blue-800 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1765728617805-b9f22d64e5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjB3b3Jrb3V0JTIwZXF1aXBtZW50fGVufDF8fHx8MTc3MzUxNTI3NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Gimnasio moderno"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Transforma Tu Vida con FitGym Pro
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Gimnasio moderno con tecnología de vanguardia. Sistema de check-in con escáner láser
              y códigos QR para una experiencia sin fricciones.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => navigate('/register')}
                className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8"
              >
                Únete Ahora
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/login')}
                className="border-white text-white hover:bg-white/10 text-lg px-8"
              >
                Iniciar Sesión
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">¿Por Qué FitGym Pro?</h2>
            <p className="text-xl text-gray-600">Tecnología y bienestar en perfecta armonía</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Check-in Rápido</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  Escáner láser y códigos QR para entrada instantánea sin contacto
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">24/7 Disponible</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  Acceso completo al gimnasio cualquier día, a cualquier hora
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Entrenadores Pro</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  Personal certificado para guiarte en cada paso de tu transformación
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Equipo Premium</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-gray-600">
                  Maquinaria de última generación para todos los niveles
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Planes de Suscripción */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Planes de Suscripción</h2>
            <p className="text-xl text-gray-600">Elige el plan perfecto para tus objetivos</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative border-2 hover:shadow-xl transition-shadow ${
                  plan.popular ? 'border-blue-600 shadow-lg' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600">
                    Más Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">€{plan.price}</span>
                    <span className="text-gray-600">/mes</span>
                    <p className="text-sm text-gray-500 mt-2">
                      o €{plan.priceAnnual}/año (ahorra 2 meses)
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                    onClick={() => navigate('/register')}
                  >
                    Seleccionar Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Lo Que Dicen Nuestros Miembros</h2>
            <p className="text-xl text-gray-600">Testimonios reales de personas reales</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="border-none shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <Badge variant="outline" className="w-fit">{testimonial.plan}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">
            Comienza Tu Transformación Hoy
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Únete a miles de miembros que ya están alcanzando sus metas de fitness
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/register')}
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-12"
          >
            Registrarse Ahora
          </Button>
        </div>
      </section>
    </div>
  );
}
