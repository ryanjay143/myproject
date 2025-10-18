import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Calendar as CalendarIcon, ArrowUp, ArrowDown } from 'lucide-react';

// --- Sample Data for Charts and Table ---

const kpiData = [
  { title: 'Total Sales', value: '$124,580', change: '+12.5%', changeType: 'increase' },
  { title: 'New Customers', value: '1,284', change: '+8.2%', changeType: 'increase' },
  { title: 'Conversion Rate', value: '3.45%', change: '-0.5%', changeType: 'decrease' },
  { title: 'Average Order Value', value: '$97.80', change: '+2.1%', changeType: 'increase' },
];

const salesByProductData = [
  { name: 'Product A', sales: 4000 },
  { name: 'Product B', sales: 3000 },
  { name: 'Product C', sales: 2000 },
  { name: 'Product D', sales: 2780 },
  { name: 'Product E', sales: 1890 },
  { name: 'Product F', sales: 2390 },
];

const trafficSourceData = [
  { name: 'Organic Search', value: 400 },
  { name: 'Direct', value: 300 },
  { name: 'Referral', value: 300 },
  { name: 'Social Media', value: 200 },
];

const recentTransactions = [
  { id: 'TXN001', customer: 'John Doe', date: '2025-11-10', amount: '$150.00', status: 'Completed' },
  { id: 'TXN002', customer: 'Jane Smith', date: '2025-11-10', amount: '$75.50', status: 'Completed' },
  { id: 'TXN003', customer: 'Mike Johnson', date: '2025-11-09', amount: '$250.00', status: 'Pending' },
  { id: 'TXN004', customer: 'Emily White', date: '2025-11-09', amount: '$45.00', status: 'Completed' },
  { id: 'TXN005', customer: 'Chris Green', date: '2025-11-08', amount: '$199.99', status: 'Failed' },
];

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

// --- Main Component ---

function AdminReporting() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header with Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground tracking-tight">Reporting</h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Explore your data with detailed reports and visualizations.
            </p>
          </div>
          <div className="flex items-center gap-2 mt-4 sm:mt-0">
            <Button variant="outline" size="lg" className="group">
              <CalendarIcon className="h-5 w-5 mr-2" />
              Date Range
            </Button>
            <Button size="lg" className="group">
              <Download className="h-5 w-5 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => (
            <Card key={index} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <p className={`text-xs ${kpi.changeType === 'increase' ? 'text-green-600' : 'text-red-600'} flex items-center`}>
                  {kpi.changeType === 'increase' ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
                  {kpi.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Sales Bar Chart */}
          <Card className="lg:col-span-2 shadow-lg">
            <CardHeader>
              <CardTitle>Sales by Product</CardTitle>
              <CardDescription>A breakdown of sales revenue per product this month.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesByProductData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--foreground))" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                    <Legend />
                    <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Traffic Source Pie Chart */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Traffic Sources</CardTitle>
              <CardDescription>Where your website visitors are coming from.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={trafficSourceData} cx="50%" cy="50%" labelLine={false} outerRadius={120} dataKey="value" nameKey="name">
                      {trafficSourceData.map((index:any) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>A list of the most recent transactions.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((txn) => (
                  <TableRow key={txn.id}>
                    <TableCell className="font-medium">{txn.id}</TableCell>
                    <TableCell>{txn.customer}</TableCell>
                    <TableCell>{txn.date}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          txn.status === 'Completed' ? 'default' : txn.status === 'Pending' ? 'secondary' : 'destructive'
                        }
                        className={txn.status === 'Completed' ? 'bg-green-600/80' : ''}
                      >
                        {txn.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{txn.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default AdminReporting;