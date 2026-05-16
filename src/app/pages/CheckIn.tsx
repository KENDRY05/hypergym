import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { ScanLine, UserCheck, AlertCircle, CheckCircle2, XCircle, Camera } from 'lucide-react';
import { motion } from 'motion/react';

export function CheckIn() {
  const { user, users, addCheckIn } = useAuth();
  const navigate = useNavigate();
  const [scanCode, setScanCode] = useState('');
  const [scannedUser, setScannedUser] = useState<any>(null);
  const [scanResult, setScanResult] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);

  if (!user || user.role !== 'admin') {
    navigate('/dashboard');
    return null;
  }

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!scanCode.trim()) {
      setScanResult({ type: 'error', message: 'Por favor ingresa un código' });
      return;
    }

    setIsScanning(true);
    
    // Simular delay del escáner
    setTimeout(() => {
      const foundUser = users.find(u => u.memberCode === scanCode);
      
      if (!foundUser) {
        setScanResult({
          type: 'error',
          message: 'Código no válido. Usuario no encontrado.',
        });
        setScannedUser(null);
        setIsScanning(false);
        return;
      }

      // Verificar estado de suscripción
      const isExpired = foundUser.subscriptionStatus === 'inactive' || 
                       new Date(foundUser.subscriptionEnd) < new Date();

      if (isExpired) {
        setScanResult({
          type: 'warning',
          message: `⚠️ Suscripción vencida - ${foundUser.name}`,
          details: 'La suscripción ha expirado. Por favor contactar administración.',
        });
        setScannedUser(foundUser);
        setIsScanning(false);
        return;
      }

      // Registrar check-in
      const checkIn = addCheckIn(scanCode);
      
      if (checkIn) {
        setScanResult({
          type: 'success',
          message: `✅ ${checkIn.type === 'entry' ? 'Entrada' : 'Salida'} registrada - ${foundUser.name}`,
          details: `${checkIn.type === 'entry' ? 'Bienvenido' : 'Hasta pronto'}, ${foundUser.name}!`,
          checkInType: checkIn.type,
        });
        setScannedUser(foundUser);
      }
      
      setIsScanning(false);
    }, 1000);
  };

  const handleClear = () => {
    setScanCode('');
    setScannedUser(null);
    setScanResult(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-blue-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <ScanLine className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sistema de Check-in</h1>
          <p className="text-gray-600">Escanea el código QR o ingresa el código de barras del miembro</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Panel de Escaneo */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Escáner Láser/QR
              </CardTitle>
              <CardDescription>
                Ingresa el código manualmente o simula el escaneo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleScan} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="scanCode">Código de Miembro</Label>
                  <div className="relative">
                    <Input
                      id="scanCode"
                      placeholder="GYM001234"
                      value={scanCode}
                      onChange={(e) => setScanCode(e.target.value.toUpperCase())}
                      className="font-mono text-lg"
                      disabled={isScanning}
                      autoComplete="off"
                    />
                    {isScanning && (
                      <div className="absolute right-3 top-3">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <ScanLine className="w-5 h-5 text-blue-600" />
                        </motion.div>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    Códigos de prueba: GYM001234, GYM001235
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                    disabled={isScanning}
                  >
                    {isScanning ? 'Escaneando...' : 'Escanear'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClear}
                    disabled={isScanning}
                  >
                    Limpiar
                  </Button>
                </div>
              </form>

              {/* Resultado del Escaneo */}
              {scanResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6"
                >
                  <Alert
                    className={
                      scanResult.type === 'success'
                        ? 'bg-green-50 border-green-600'
                        : scanResult.type === 'warning'
                        ? 'bg-yellow-50 border-yellow-600'
                        : 'bg-red-50 border-red-600'
                    }
                  >
                    <div className="flex items-start gap-3">
                      {scanResult.type === 'success' && (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      )}
                      {scanResult.type === 'warning' && (
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      )}
                      {scanResult.type === 'error' && (
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <AlertDescription className="font-semibold">
                          {scanResult.message}
                        </AlertDescription>
                        {scanResult.details && (
                          <AlertDescription className="text-sm mt-1">
                            {scanResult.details}
                          </AlertDescription>
                        )}
                      </div>
                    </div>
                  </Alert>
                </motion.div>
              )}

              {/* Simulación de API */}
              <div className="mt-6 p-4 bg-gray-900 rounded-lg text-white font-mono text-xs">
                <div className="text-green-400 mb-2">// Simulación de API Mockup</div>
                <div className="text-gray-400">
                  POST /api/checkin<br />
                  {`{`}<br />
                  &nbsp;&nbsp;"memberCode": "{scanCode || 'GYM001234'}",<br />
                  &nbsp;&nbsp;"timestamp": "{new Date().toISOString()}"<br />
                  {`}`}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Panel de Información del Usuario */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="w-5 h-5" />
                Información del Miembro
              </CardTitle>
              <CardDescription>
                Datos del usuario escaneado
              </CardDescription>
            </CardHeader>
            <CardContent>
              {scannedUser ? (
                <div className="space-y-6">
                  {/* Foto de perfil placeholder */}
                  <div className="flex justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                      {scannedUser.name.charAt(0)}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-gray-900">{scannedUser.name}</h3>
                      <p className="text-gray-600">{scannedUser.email}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div>
                        <p className="text-sm text-gray-600">Plan</p>
                        <p className="font-semibold capitalize">{scannedUser.plan}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Estado</p>
                        <Badge
                          className={
                            scannedUser.subscriptionStatus === 'active' &&
                            new Date(scannedUser.subscriptionEnd) >= new Date()
                              ? 'bg-green-600'
                              : 'bg-red-600'
                          }
                        >
                          {scannedUser.subscriptionStatus === 'active' &&
                          new Date(scannedUser.subscriptionEnd) >= new Date()
                            ? 'Activa'
                            : 'Vencida'}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Código</p>
                        <p className="font-mono font-semibold">{scannedUser.memberCode}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Vencimiento</p>
                        <p className="font-semibold">
                          {new Date(scannedUser.subscriptionEnd).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Edad</p>
                        <p className="font-semibold">{scannedUser.age} años</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Género</p>
                        <p className="font-semibold">{scannedUser.gender}</p>
                      </div>
                    </div>

                    {scanResult?.checkInType && (
                      <div className="pt-4 border-t">
                        <div className="bg-blue-50 rounded-lg p-4 text-center">
                          <p className="text-sm text-gray-600 mb-1">Última Acción</p>
                          <p className="text-xl font-bold text-blue-600">
                            {scanResult.checkInType === 'entry' ? '🚪 Entrada' : '👋 Salida'}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <UserCheck className="w-12 h-12 text-gray-400" />
                  </div>
                  <p className="text-gray-500">
                    Escanea un código para ver la información del miembro
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Instrucciones */}
        <Card className="mt-6 shadow-lg border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg">Instrucciones de Uso</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">1.</span>
                <span>
                  <strong>Posiciona el código QR</strong> del miembro frente al escáner láser del gimnasio.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">2.</span>
                <span>
                  El sistema <strong>automáticamente detectará</strong> el código y registrará la entrada/salida.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">3.</span>
                <span>
                  Si la suscripción está <strong>vencida</strong>, aparecerá una alerta amarilla.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">4.</span>
                <span>
                  El sistema alterna automáticamente entre <strong>entrada y salida</strong> para cada miembro.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
