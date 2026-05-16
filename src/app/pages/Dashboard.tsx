import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Calendar, CreditCard, User, Activity, CheckCircle, XCircle, QrCode, Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const { user, checkIns, updateUser, renewSubscription } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  const userCheckIns = checkIns
    .filter(c => c.userId === user.id)
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  const isExpired = user.subscriptionStatus === 'inactive' || new Date(user.subscriptionEnd) < new Date();

  // Datos para gráfico de actividad (últimos 7 días)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toLocaleDateString('es-ES', { weekday: 'short' });
  });

  const activityData = last7Days.map((day, idx) => ({
    day,
    visitas: idx % 2 === 0 ? Math.floor(Math.random() * 2) + 1 : 0,
  }));

  const handleSaveProfile = () => {
    updateUser(user.id, editData);
    setIsEditing(false);
  };

  const handleRenewSubscription = () => {
    renewSubscription(user.id);
  };

  const downloadQR = () => {
    const canvas = document.getElementById('member-qr') as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL();
      const link = document.createElement('a');
      link.download = `fitgym-qr-${user.memberCode}.png`;
      link.href = url;
      link.click();
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mi Panel de Usuario</h1>
          <p className="text-gray-600">Bienvenido de nuevo, {user.name}</p>
        </div>

        {/* Alert si está vencido */}
        {isExpired && (
          <Alert variant="destructive" className="mb-6">
            <XCircle className="h-4 w-4" />
            <AlertDescription>
              Tu suscripción ha expirado. Por favor renueva para continuar accediendo al gimnasio.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna Izquierda */}
          <div className="lg:col-span-2 space-y-6">
            {/* Estado de Suscripción */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Estado de Suscripción
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Plan Actual</p>
                    <p className="font-bold text-lg capitalize">{user.plan}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Estado</p>
                    <Badge className={isExpired ? 'bg-red-600' : 'bg-green-600'}>
                      {isExpired ? 'Inactiva' : 'Activa'}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Fecha de Vencimiento</p>
                    <p className="font-semibold">
                      {new Date(user.subscriptionEnd).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Código de Miembro</p>
                    <p className="font-mono font-semibold">{user.memberCode}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        Renovar Suscripción
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Renovar Suscripción</DialogTitle>
                        <DialogDescription>
                          Extiende tu membresía por un año más
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <div className="flex justify-between mb-2">
                            <span>Plan {user.plan}</span>
                            <span className="font-bold">€49.99/mes</span>
                          </div>
                          <div className="flex justify-between text-sm text-gray-600">
                            <span>Válido hasta</span>
                            <span>
                              {new Date(new Date(user.subscriptionEnd).setFullYear(
                                new Date(user.subscriptionEnd).getFullYear() + 1
                              )).toLocaleDateString('es-ES')}
                            </span>
                          </div>
                        </div>
                        <Button
                          onClick={handleRenewSubscription}
                          className="w-full bg-green-600 hover:bg-green-700"
                        >
                          Confirmar Renovación
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>

            {/* Historial de Check-ins */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Historial de Check-ins
                </CardTitle>
                <CardDescription>
                  Tus últimas visitas al gimnasio
                </CardDescription>
              </CardHeader>
              <CardContent>
                {userCheckIns.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">
                    No tienes check-ins registrados aún
                  </p>
                ) : (
                  <div className="space-y-3">
                    {userCheckIns.slice(0, 10).map((checkIn) => (
                      <div
                        key={checkIn.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            checkIn.type === 'entry' ? 'bg-green-600' : 'bg-red-600'
                          }`} />
                          <div>
                            <p className="font-medium">
                              {checkIn.type === 'entry' ? 'Entrada' : 'Salida'}
                            </p>
                            <p className="text-sm text-gray-600">
                              {checkIn.timestamp.toLocaleDateString('es-ES')}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">
                          {checkIn.timestamp.toLocaleTimeString('es-ES', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Progreso de Fitness */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Actividad Semanal
                </CardTitle>
                <CardDescription>
                  Visitas en los últimos 7 días
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="visitas" fill="#2563eb" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Columna Derecha */}
          <div className="space-y-6">
            {/* Código QR */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="w-5 h-5" />
                  Tu Código QR
                </CardTitle>
                <CardDescription>
                  Úsalo para hacer check-in
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4">
                <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                  <QRCodeSVG
                    id="member-qr"
                    value={user.memberCode}
                    size={180}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Código de Barras</p>
                  <p className="text-xl font-mono font-bold">{user.memberCode}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={downloadQR}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Descargar QR
                </Button>
                <Alert>
                  <AlertDescription className="text-xs">
                    Presenta este código en el escáner del gimnasio para registrar tu entrada/salida
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Perfil */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Mi Perfil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="edit-name">Nombre</Label>
                      <Input
                        id="edit-name"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-email">Email</Label>
                      <Input
                        id="edit-email"
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSaveProfile} className="flex-1">
                        Guardar
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsEditing(false);
                          setEditData({ name: user.name, email: user.email });
                        }}
                        className="flex-1"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600">Nombre</p>
                        <p className="font-medium">{user.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-medium">{user.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Edad</p>
                        <p className="font-medium">{user.age} años</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Género</p>
                        <p className="font-medium">{user.gender}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(true)}
                      className="w-full"
                    >
                      Editar Perfil
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
