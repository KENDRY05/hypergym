import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { Dumbbell, Check, User, Mail, Lock, Calendar, Users as UsersIcon } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const plans = [
  {
    id: 'basic',
    name: 'Básico',
    price: '29.99',
    features: ['Acceso 24/7', 'Equipamiento básico', 'Check-in QR'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '49.99',
    features: ['Todo en Básico', 'Clases grupales', 'Entrenador personal'],
    popular: true,
  },
  {
    id: 'family',
    name: 'Familiar',
    price: '79.99',
    features: ['Hasta 4 miembros', 'Todo en Premium', 'Piscina y sauna'],
  },
];

export function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    gender: '',
    plan: 'premium' as 'basic' | 'premium' | 'family',
    billingCycle: 'monthly' as 'monthly' | 'annual',
  });
  const [error, setError] = useState('');
  const [registeredUser, setRegisteredUser] = useState<any>(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.age || !formData.gender) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (parseInt(formData.age) < 16) {
      setError('Debes tener al menos 16 años para registrarte');
      return;
    }

    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleFinalSubmit = () => {
    const newUser = register({
      name: formData.name,
      email: formData.email,
      age: parseInt(formData.age),
      gender: formData.gender,
      plan: formData.plan,
    });
    setRegisteredUser(newUser);
    setStep(4);
  };

  if (step === 4 && registeredUser) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-2xl shadow-xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                <Check className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl text-green-600">¡Registro Exitoso!</CardTitle>
            <CardDescription>
              Bienvenido a FitGym Pro, {registeredUser.name}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4 text-center">Tu Código de Miembro</h3>
              <div className="flex flex-col items-center gap-4">
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <QRCodeSVG
                    value={registeredUser.memberCode}
                    size={200}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Código de Barras</p>
                  <p className="text-2xl font-mono font-bold tracking-wider">{registeredUser.memberCode}</p>
                </div>
                <Alert>
                  <AlertDescription className="text-sm">
                    Guarda este código QR. Lo necesitarás para hacer check-in en el gimnasio con nuestro
                    sistema de escáner láser. También lo encontrarás en tu panel de usuario.
                  </AlertDescription>
                </Alert>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="text-gray-600">Plan Seleccionado</p>
                <p className="font-semibold capitalize">{registeredUser.plan}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-600">Estado de Suscripción</p>
                <Badge className="bg-green-600">Activa</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-gray-600">Email</p>
                <p className="font-semibold">{registeredUser.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-600">Válido Hasta</p>
                <p className="font-semibold">
                  {new Date(registeredUser.subscriptionEnd).toLocaleDateString('es-ES')}
                </p>
              </div>
            </div>

            <Button
              onClick={() => navigate('/dashboard')}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Ir a Mi Panel
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-blue-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= s ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && <div className={`w-20 h-1 ${step > s ? 'bg-blue-600' : 'bg-gray-300'}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-16 mt-2 text-sm text-gray-600">
            <span className={step >= 1 ? 'font-semibold text-blue-600' : ''}>Datos</span>
            <span className={step >= 2 ? 'font-semibold text-blue-600' : ''}>Plan</span>
            <span className={step >= 3 ? 'font-semibold text-blue-600' : ''}>Pago</span>
          </div>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl">
              {step === 1 && 'Crea Tu Cuenta'}
              {step === 2 && 'Selecciona Tu Plan'}
              {step === 3 && 'Completa el Pago'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Ingresa tus datos personales'}
              {step === 2 && 'Elige el plan que mejor se adapte a ti'}
              {step === 3 && 'Finaliza tu suscripción'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Step 1: Datos Personales */}
            {step === 1 && (
              <form onSubmit={handleStep1Submit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre Completo</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="name"
                      placeholder="Juan Pérez"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Edad</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        id="age"
                        type="number"
                        placeholder="25"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Género</Label>
                    <Select value={formData.gender} onValueChange={(v) => handleInputChange('gender', v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Masculino">Masculino</SelectItem>
                        <SelectItem value="Femenino">Femenino</SelectItem>
                        <SelectItem value="Otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Continuar
                </Button>

                <div className="text-center text-sm text-gray-600">
                  ¿Ya tienes cuenta?{' '}
                  <Link to="/login" className="text-blue-600 hover:underline font-medium">
                    Inicia sesión
                  </Link>
                </div>
              </form>
            )}

            {/* Step 2: Selección de Plan */}
            {step === 2 && (
              <form onSubmit={handleStep2Submit} className="space-y-6">
                <div className="flex justify-center gap-4 mb-6">
                  <Button
                    type="button"
                    variant={formData.billingCycle === 'monthly' ? 'default' : 'outline'}
                    onClick={() => handleInputChange('billingCycle', 'monthly')}
                  >
                    Mensual
                  </Button>
                  <Button
                    type="button"
                    variant={formData.billingCycle === 'annual' ? 'default' : 'outline'}
                    onClick={() => handleInputChange('billingCycle', 'annual')}
                  >
                    Anual (Ahorra 2 meses)
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      onClick={() => handleInputChange('plan', plan.id)}
                      className={`relative cursor-pointer border-2 rounded-lg p-6 transition-all ${
                        formData.plan === plan.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {plan.popular && (
                        <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-blue-600">
                          Popular
                        </Badge>
                      )}
                      <div className="text-center mb-4">
                        <h3 className="font-bold text-xl mb-2">{plan.name}</h3>
                        <p className="text-3xl font-bold text-gray-900">€{plan.price}</p>
                        <p className="text-sm text-gray-600">/mes</p>
                      </div>
                      <ul className="space-y-2">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      {formData.plan === plan.id && (
                        <div className="absolute top-4 right-4">
                          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                    Atrás
                  </Button>
                  <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                    Continuar
                  </Button>
                </div>
              </form>
            )}

            {/* Step 3: Pago */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Resumen de Compra</h3>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Plan {plans.find(p => p.id === formData.plan)?.name}</span>
                    <span>€{plans.find(p => p.id === formData.plan)?.price}/mes</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-blue-200">
                    <span>Total</span>
                    <span>€{plans.find(p => p.id === formData.plan)?.price}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                    <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Fecha de Expiración</Label>
                      <Input id="expiry" placeholder="MM/AA" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardName">Nombre en la Tarjeta</Label>
                    <Input id="cardName" placeholder="Juan Pérez" />
                  </div>
                </div>

                <Alert>
                  <AlertDescription className="text-sm">
                    🔒 Pago seguro simulado. En producción, esto se integraría con Stripe o similar.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1">
                    Atrás
                  </Button>
                  <Button onClick={handleFinalSubmit} className="flex-1 bg-green-600 hover:bg-green-700">
                    Completar Pago
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
