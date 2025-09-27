import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Coins, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  TrendingUp, 
  Users,
  DollarSign,
  Calendar,
  Activity,
  CheckCircle,
  XCircle,
  Clock,
  Zap
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface StakingPool {
  id: string;
  name: string;
  tokenType: string;
  apyRate: number;
  minStakeAmount: number;
  maxStakeAmount?: number;
  lockPeriodDays: number;
  isFlexible: boolean;
  totalStaked: number;
  maxCapacity?: number;
  isActive: boolean;
  stakersCount: number;
  totalRewardsPaid: number;
  createdAt: string;
}

interface UserStake {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  poolId: string;
  poolName: string;
  amount: number;
  stakedAt: string;
  lockUntil?: string;
  isActive: boolean;
  totalRewardsEarned: number;
  lastRewardCalculated: string;
}

const AdminStaking: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPool, setSelectedPool] = useState<StakingPool | null>(null);
  const [isEditPoolDialogOpen, setIsEditPoolDialogOpen] = useState(false);
  const [isCreatePoolDialogOpen, setIsCreatePoolDialogOpen] = useState(false);

  // Mock data - replace with real API calls
  const [stakingPools] = useState<StakingPool[]>([
    {
      id: '1',
      name: 'High Yield Pool',
      tokenType: 'IGL',
      apyRate: 12.5,
      minStakeAmount: 1000,
      maxStakeAmount: 100000,
      lockPeriodDays: 365,
      isFlexible: false,
      totalStaked: 2500000,
      maxCapacity: 5000000,
      isActive: true,
      stakersCount: 456,
      totalRewardsPaid: 125000,
      createdAt: '2024-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'Flexible Pool',
      tokenType: 'IGL',
      apyRate: 8.0,
      minStakeAmount: 100,
      lockPeriodDays: 0,
      isFlexible: true,
      totalStaked: 1800000,
      isActive: true,
      stakersCount: 1203,
      totalRewardsPaid: 87000,
      createdAt: '2024-01-15T00:00:00Z'
    },
    {
      id: '3',
      name: 'Premium Pool',
      tokenType: 'IGL',
      apyRate: 15.0,
      minStakeAmount: 10000,
      maxStakeAmount: 500000,
      lockPeriodDays: 730,
      isFlexible: false,
      totalStaked: 3200000,
      maxCapacity: 10000000,
      isActive: true,
      stakersCount: 89,
      totalRewardsPaid: 185000,
      createdAt: '2023-12-01T00:00:00Z'
    }
  ]);

  const [userStakes] = useState<UserStake[]>([
    {
      id: '1',
      userId: 'user1',
      userName: 'John Doe',
      userEmail: 'john.doe@example.com',
      poolId: '1',
      poolName: 'High Yield Pool',
      amount: 15000,
      stakedAt: '2024-02-01T10:00:00Z',
      lockUntil: '2025-02-01T10:00:00Z',
      isActive: true,
      totalRewardsEarned: 850,
      lastRewardCalculated: '2024-03-21T00:00:00Z'
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Jane Smith',
      userEmail: 'jane.smith@example.com',
      poolId: '2',
      poolName: 'Flexible Pool',
      amount: 5000,
      stakedAt: '2024-03-01T14:30:00Z',
      isActive: true,
      totalRewardsEarned: 120,
      lastRewardCalculated: '2024-03-21T00:00:00Z'
    }
  ]);

  const totalStats = useMemo(() => {
    return stakingPools.reduce((acc, pool) => ({
      totalStaked: acc.totalStaked + pool.totalStaked,
      totalStakers: acc.totalStakers + pool.stakersCount,
      totalRewardsPaid: acc.totalRewardsPaid + pool.totalRewardsPaid,
      activePools: acc.activePools + (pool.isActive ? 1 : 0)
    }), { totalStaked: 0, totalStakers: 0, totalRewardsPaid: 0, activePools: 0 });
  }, [stakingPools]);

  const filteredPools = useMemo(() => {
    return stakingPools.filter(pool => 
      searchQuery === '' || 
      pool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pool.tokenType.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [stakingPools, searchQuery]);

  const handleEditPool = (pool: StakingPool) => {
    setSelectedPool(pool);
    setIsEditPoolDialogOpen(true);
  };

  const handleCreatePool = () => {
    setSelectedPool({
      id: '',
      name: '',
      tokenType: 'IGL',
      apyRate: 0,
      minStakeAmount: 0,
      lockPeriodDays: 0,
      isFlexible: true,
      totalStaked: 0,
      isActive: true,
      stakersCount: 0,
      totalRewardsPaid: 0,
      createdAt: new Date().toISOString()
    });
    setIsCreatePoolDialogOpen(true);
  };

  const handleSavePool = () => {
    if (selectedPool) {
      toast({
        title: "Pool Saved",
        description: `Successfully saved ${selectedPool.name}`,
      });
      setIsEditPoolDialogOpen(false);
      setIsCreatePoolDialogOpen(false);
      setSelectedPool(null);
    }
  };

  const handleDeletePool = (pool: StakingPool) => {
    if (confirm(`Are you sure you want to delete ${pool.name}? This action cannot be undone.`)) {
      toast({
        title: "Pool Deleted",
        description: `Successfully deleted ${pool.name}`,
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPoolStatusColor = (pool: StakingPool) => {
    if (!pool.isActive) return 'destructive';
    if (pool.maxCapacity && pool.totalStaked >= pool.maxCapacity * 0.9) return 'secondary';
    return 'default';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Staking Management</h1>
          <p className="text-lg text-gray-600">Manage staking pools, rewards, and user stakes</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Staked</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalStats.totalStaked.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Stakers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStats.totalStakers.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rewards Paid</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalStats.totalRewardsPaid.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Pools</CardTitle>
              <Activity className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStats.activePools}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="pools" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pools">Staking Pools</TabsTrigger>
            <TabsTrigger value="stakes">User Stakes</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="pools" className="space-y-6">
            {/* Pool Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Staking Pools</CardTitle>
                    <CardDescription>Manage staking pool configurations</CardDescription>
                  </div>
                  <Button onClick={handleCreatePool}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Pool
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search pools..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Pool Name</TableHead>
                        <TableHead>Token</TableHead>
                        <TableHead>APY</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Total Staked</TableHead>
                        <TableHead>Stakers</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPools.map((pool) => (
                        <TableRow key={pool.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{pool.name}</p>
                              <p className="text-sm text-muted-foreground">
                                Min: ${pool.minStakeAmount.toLocaleString()}
                                {pool.maxStakeAmount && ` | Max: $${pool.maxStakeAmount.toLocaleString()}`}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{pool.tokenType}</Badge>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-green-600">{pool.apyRate}%</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {pool.isFlexible ? (
                                <Badge variant="secondary" className="flex items-center gap-1">
                                  <Zap className="w-3 h-3" />
                                  Flexible
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {pool.lockPeriodDays} days
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">${pool.totalStaked.toLocaleString()}</p>
                              {pool.maxCapacity && (
                                <p className="text-sm text-muted-foreground">
                                  {Math.round((pool.totalStaked / pool.maxCapacity) * 100)}% capacity
                                </p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{pool.stakersCount}</TableCell>
                          <TableCell>
                            <Badge variant={getPoolStatusColor(pool)} className="flex items-center gap-1 w-fit">
                              {pool.isActive ? (
                                <CheckCircle className="w-3 h-3" />
                              ) : (
                                <XCircle className="w-3 h-3" />
                              )}
                              {pool.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditPool(pool)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeletePool(pool)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stakes" className="space-y-6">
            {/* User Stakes */}
            <Card>
              <CardHeader>
                <CardTitle>User Stakes</CardTitle>
                <CardDescription>Monitor individual user staking positions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Pool</TableHead>
                        <TableHead>Amount Staked</TableHead>
                        <TableHead>Staked Date</TableHead>
                        <TableHead>Lock Until</TableHead>
                        <TableHead>Rewards Earned</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userStakes.map((stake) => (
                        <TableRow key={stake.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{stake.userName}</p>
                              <p className="text-sm text-muted-foreground">{stake.userEmail}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{stake.poolName}</span>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium">${stake.amount.toLocaleString()}</span>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{formatDate(stake.stakedAt)}</span>
                          </TableCell>
                          <TableCell>
                            {stake.lockUntil ? (
                              <span className="text-sm">{formatDate(stake.lockUntil)}</span>
                            ) : (
                              <span className="text-sm text-muted-foreground">Flexible</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-green-600">
                              ${stake.totalRewardsEarned.toLocaleString()}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge variant={stake.isActive ? 'default' : 'secondary'}>
                              {stake.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            {/* Rewards Management */}
            <Card>
              <CardHeader>
                <CardTitle>Rewards Management</CardTitle>
                <CardDescription>Monitor and manage staking rewards distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold">Daily Rewards</h3>
                        <p className="text-2xl font-bold text-green-600">$12,450</p>
                        <p className="text-sm text-muted-foreground">Distributed today</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold">Pending Claims</h3>
                        <p className="text-2xl font-bold text-orange-600">$8,920</p>
                        <p className="text-sm text-muted-foreground">Awaiting claim</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold">Next Distribution</h3>
                        <p className="text-2xl font-bold text-blue-600">16:45</p>
                        <p className="text-sm text-muted-foreground">Hours remaining</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex gap-4">
                  <Button>
                    <Activity className="w-4 h-4 mr-2" />
                    Run Manual Distribution
                  </Button>
                  <Button variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    View Distribution History
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Edit/Create Pool Dialog */}
        <Dialog open={isEditPoolDialogOpen || isCreatePoolDialogOpen} onOpenChange={(open) => {
          if (!open) {
            setIsEditPoolDialogOpen(false);
            setIsCreatePoolDialogOpen(false);
            setSelectedPool(null);
          }
        }}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {isCreatePoolDialogOpen ? 'Create Staking Pool' : 'Edit Staking Pool'}
              </DialogTitle>
              <DialogDescription>
                Configure staking pool parameters and settings
              </DialogDescription>
            </DialogHeader>
            
            {selectedPool && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="poolName">Pool Name</Label>
                    <Input
                      id="poolName"
                      value={selectedPool.name}
                      onChange={(e) => setSelectedPool({
                        ...selectedPool,
                        name: e.target.value
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="tokenType">Token Type</Label>
                    <Input
                      id="tokenType"
                      value={selectedPool.tokenType}
                      onChange={(e) => setSelectedPool({
                        ...selectedPool,
                        tokenType: e.target.value
                      })}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="apyRate">APY Rate (%)</Label>
                    <Input
                      id="apyRate"
                      type="number"
                      step="0.1"
                      value={selectedPool.apyRate}
                      onChange={(e) => setSelectedPool({
                        ...selectedPool,
                        apyRate: parseFloat(e.target.value) || 0
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="lockPeriod">Lock Period (Days)</Label>
                    <Input
                      id="lockPeriod"
                      type="number"
                      value={selectedPool.lockPeriodDays}
                      onChange={(e) => setSelectedPool({
                        ...selectedPool,
                        lockPeriodDays: parseInt(e.target.value) || 0
                      })}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="minStake">Min Stake Amount</Label>
                    <Input
                      id="minStake"
                      type="number"
                      value={selectedPool.minStakeAmount}
                      onChange={(e) => setSelectedPool({
                        ...selectedPool,
                        minStakeAmount: parseFloat(e.target.value) || 0
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="maxStake">Max Stake Amount</Label>
                    <Input
                      id="maxStake"
                      type="number"
                      value={selectedPool.maxStakeAmount || ''}
                      onChange={(e) => setSelectedPool({
                        ...selectedPool,
                        maxStakeAmount: parseFloat(e.target.value) || undefined
                      })}
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="maxCapacity">Max Pool Capacity</Label>
                  <Input
                    id="maxCapacity"
                    type="number"
                    value={selectedPool.maxCapacity || ''}
                    onChange={(e) => setSelectedPool({
                      ...selectedPool,
                      maxCapacity: parseFloat(e.target.value) || undefined
                    })}
                  />
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="isFlexible" 
                      checked={selectedPool.isFlexible}
                      onCheckedChange={(checked) => setSelectedPool({
                        ...selectedPool,
                        isFlexible: checked
                      })}
                    />
                    <Label htmlFor="isFlexible">Flexible Pool</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="isActive" 
                      checked={selectedPool.isActive}
                      onCheckedChange={(checked) => setSelectedPool({
                        ...selectedPool,
                        isActive: checked
                      })}
                    />
                    <Label htmlFor="isActive">Active</Label>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => {
                    setIsEditPoolDialogOpen(false);
                    setIsCreatePoolDialogOpen(false);
                    setSelectedPool(null);
                  }}>
                    Cancel
                  </Button>
                  <Button onClick={handleSavePool}>
                    {isCreatePoolDialogOpen ? 'Create Pool' : 'Save Changes'}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminStaking;