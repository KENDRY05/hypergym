import { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Users, TrendingUp, Activity, DollarSign, Search, Filter, Trash2, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#2563eb', '#16a34a', '#ea580c'];

export function AdminDashboard() {
  const { user, users, checkIns, deleteUser } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  if (!user || user.role !== 'admin') {
    navigate('/dashboard');
    return null;
  }

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      if (u.role === 'admin') return false;
      
      const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           u.memberCode.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesPlan = filterPlan === 'all' || u.plan === filterPlan;
      const matchesStatus = filterStatus === 'all' || u.subscriptionStatus === filterStatus;
      
      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [users, searchTerm, filterPlan, filterStatus]);

  // Estadísticas
  const stats = {
    totalMembers: users.filter(u => u.role !== 'admin').length,
    activeMembers: users.filter(u => u.role !== 'admin' && u.subscriptionStatus === 'active').length,
    todayCheckIns: checkIns.filter(c => {
      const today = new Date();
      const checkInDate = new Date(c.timestamp);
      return checkInDate.toDateString() === today.toDateString();
    }).length,
    monthlyRevenue: users
      .filter(u => u.role !== 'admin' && u.subscriptionStatus === 'active')
      .reduce((acc, u) => {
        const prices: Record<string, number> = { basic: 29.99, premium: 49.99, family: 79.99 };
        return acc + prices[u.plan];
      }, 0),
  };

  // Datos para gráficos
  const planDistribution = [
    { name: 'Básico', value: users.filter(u => u.plan === 'basic').length },
    { name: 'Premium', value: users.filter(u => u.plan === 'premium').length },
    { name: 'Familiar', value: users.filter(u => u.plan === 'family').length },
  ];

  const last7DaysActivity = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dayCheckIns = checkIns.filter(c => {
      const checkInDate = new Date(c.timestamp);
      return checkInDate.toDateString() === date.toDateString();
    });
    return {
      day: date.toLocaleDateString('es-ES', { weekday: 'short' }),
      entradas: dayCheckIns.filter(c => c.type === 'entry').length,
      salidas: dayCheckIns.filter(c => c.type === 'exit').length,
    };
  });

  const revenueData = [
    { month: 'Ene', ingresos: 2400 },
    { month: 'Feb', ingresos: 2800 },
    { month: 'Mar', ingresos: stats.monthlyRevenue },
  ];

  const exportToCSV = () => {
    const headers = ['Nombre', 'Email', 'Plan', 'Estado', 'Código', 'Vencimiento'];
    const rows = filteredUsers.map(u => [
      u.name,
      u.email,
      u.plan,
      u.subscriptionStatus,
      u.memberCode,
      new Date(u.subscriptionEnd).toLocaleDateString('es-ES'),
    ]);
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `miembros-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const recentCheckIns = checkIns
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Panel de Administrador</h1>
          <p className="text-gray-600">Gestión completa del gimnasio</p>
        </div>

        {/* Estadísticas Clave */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Miembros
              </CardTitle>
              <Users className="w-4 h-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalMembers}</div>
              <p className="text-xs text-gray-600 mt-1">
                {stats.activeMembers} activos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Check-ins Hoy
              </CardTitle>
              <Activity className="w-4 h-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.todayCheckIns}</div>
              <p className="text-xs text-gray-600 mt-1">
                Visitas registradas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Ingresos Mensuales
              </CardTitle>
              <DollarSign className="w-4 h-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">€{stats.monthlyRevenue.toFixed(2)}</div>
              <p className="text-xs text-gray-600 mt-1">
                Suscripciones activas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Tasa de Retención
              </CardTitle>
              <TrendingUp className="w-4 h-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {((stats.activeMembers / stats.totalMembers) * 100).toFixed(0)}%
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Miembros activos
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Actividad Semanal */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Actividad de Check-ins (7 días)</CardTitle>
              <CardDescription>Entradas y salidas diarias</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={last7DaysActivity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="entradas" fill="#2563eb" name="Entradas" />
                  <Bar dataKey="salidas" fill="#16a34a" name="Salidas" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Distribución de Planes */}
          <Card>
            <CardHeader>
              <CardTitle>Distribución de Planes</CardTitle>
              <CardDescription>Por tipo de suscripción</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => entry.name}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Check-ins Recientes en Tiempo Real */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Check-ins en Tiempo Real
            </CardTitle>
            <CardDescription>Últimas entradas y salidas registradas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentCheckIns.map((checkIn) => (
                <Alert key={checkIn.id} className="bg-blue-50 border-blue-200">
                  <AlertDescription className="flex items-center justify-between">
                    <span>
                      <strong>{checkIn.userName}</strong> - {checkIn.type === 'entry' ? '✅ Entrada' : '❌ Salida'} registrada
                    </span>
                    <span className="text-sm text-gray-600">
                      {checkIn.timestamp.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Gestión de Usuarios */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Gestión de Miembros</CardTitle>
                <CardDescription>Lista completa de usuarios registrados</CardDescription>
              </div>
              <Button onClick={exportToCSV} variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Exportar CSV
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filtros */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar por nombre, email o código..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterPlan} onValueChange={setFilterPlan}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los Planes</SelectItem>
                  <SelectItem value="basic">Básico</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="family">Familiar</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="active">Activos</SelectItem>
                  <SelectItem value="inactive">Inactivos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tabla */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Código</TableHead>
                    <TableHead>Vencimiento</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                        No se encontraron miembros
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell className="font-medium">{member.name}</TableCell>
                        <TableCell>{member.email}</TableCell>
                        <TableCell className="capitalize">{member.plan}</TableCell>
                        <TableCell>
                          <Badge className={member.subscriptionStatus === 'active' ? 'bg-green-600' : 'bg-red-600'}>
                            {member.subscriptionStatus === 'active' ? 'Activa' : 'Inactiva'}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{member.memberCode}</TableCell>
                        <TableCell>
                          {new Date(member.subscriptionEnd).toLocaleDateString('es-ES')}
                        </TableCell>
                        <TableCell className="text-right">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Eliminar Miembro</DialogTitle>
                                <DialogDescription>
                                  ¿Estás seguro de que deseas eliminar a {member.name}? Esta acción no se puede deshacer.
                                </DialogDescription>
                              </DialogHeader>
                              <div className="flex gap-4">
                                <Button
                                  variant="outline"
                                  className="flex-1"
                                  onClick={() => {}}
                                >
                                  Cancelar
                                </Button>
                                <Button
                                  variant="destructive"
                                  className="flex-1"
                                  onClick={() => deleteUser(member.id)}
                                >
                                  Eliminar
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
