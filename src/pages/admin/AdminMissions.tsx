import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash, Trophy, Calendar, Clock, Target } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Mission {
  id: string;
  title: string;
  description: string;
  brand: string;
  reward: number;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration_days: number;
  is_active: boolean;
  requirements: any[];
  created_at: string;
}

const AdminMissions = () => {
  const { toast } = useToast();
  const [missions, setMissions] = useState<Mission[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingMission, setEditingMission] = useState<Mission | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    brand: '',
    reward: '',
    category: '',
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Hard',
    duration_days: '',
    is_active: true,
  });

  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = () => {
    try {
      const storedMissions = localStorage.getItem('admin_missions');
      if (storedMissions) {
        setMissions(JSON.parse(storedMissions));
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMission = () => {
    try {
      const newMission: Mission = {
        id: 'mission_' + Math.random().toString(36).substring(2, 15),
        title: formData.title,
        description: formData.description,
        brand: formData.brand,
        reward: parseFloat(formData.reward),
        category: formData.category,
        difficulty: formData.difficulty,
        duration_days: parseInt(formData.duration_days),
        is_active: formData.is_active,
        requirements: [],
        created_at: new Date().toISOString(),
      };

      const updatedMissions = [...missions, newMission];
      localStorage.setItem('admin_missions', JSON.stringify(updatedMissions));
      setMissions(updatedMissions);

      toast({
        title: 'Success',
        description: 'Mission created successfully',
      });

      setIsCreateModalOpen(false);
      resetForm();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    }
  };

  const handleUpdateMission = () => {
    if (!editingMission) return;

    try {
      const updatedMissions = missions.map((m) =>
        m.id === editingMission.id
          ? {
              ...m,
              title: formData.title,
              description: formData.description,
              brand: formData.brand,
              reward: parseFloat(formData.reward),
              category: formData.category,
              difficulty: formData.difficulty,
              duration_days: parseInt(formData.duration_days),
              is_active: formData.is_active,
            }
          : m
      );

      localStorage.setItem('admin_missions', JSON.stringify(updatedMissions));
      setMissions(updatedMissions);

      toast({
        title: 'Success',
        description: 'Mission updated successfully',
      });

      setEditingMission(null);
      resetForm();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    }
  };

  const handleDeleteMission = (id: string) => {
    if (!confirm('Are you sure you want to delete this mission?')) return;

    try {
      const updatedMissions = missions.filter((m) => m.id !== id);
      localStorage.setItem('admin_missions', JSON.stringify(updatedMissions));
      setMissions(updatedMissions);

      toast({
        title: 'Success',
        description: 'Mission deleted successfully',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    }
  };

  const handleToggleActive = (mission: Mission) => {
    try {
      const updatedMissions = missions.map((m) =>
        m.id === mission.id ? { ...m, is_active: !m.is_active } : m
      );

      localStorage.setItem('admin_missions', JSON.stringify(updatedMissions));
      setMissions(updatedMissions);

      toast({
        title: 'Success',
        description: `Mission ${mission.is_active ? 'deactivated' : 'activated'}`,
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      brand: '',
      reward: '',
      category: '',
      difficulty: 'Easy',
      duration_days: '',
      is_active: true,
    });
  };

  const openEditModal = (mission: Mission) => {
    setEditingMission(mission);
    setFormData({
      title: mission.title,
      description: mission.description,
      brand: mission.brand,
      reward: mission.reward.toString(),
      category: mission.category,
      difficulty: mission.difficulty,
      duration_days: mission.duration_days.toString(),
      is_active: mission.is_active,
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mission Management</h1>
          <p className="text-muted-foreground">Create and manage brand missions for users</p>
        </div>
        
        <Dialog open={isCreateModalOpen || editingMission !== null} onOpenChange={(open) => {
          if (!open) {
            setIsCreateModalOpen(false);
            setEditingMission(null);
            resetForm();
          }
        }}>
          <DialogTrigger asChild>
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Mission
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingMission ? 'Edit Mission' : 'Create New Mission'}</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Mission Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Follow Brand X"
                  />
                </div>
                
                <div>
                  <Label htmlFor="brand">Brand</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="Brand name"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the mission requirements..."
                  rows={4}
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="reward">Reward (BRM)</Label>
                  <Input
                    id="reward"
                    type="number"
                    value={formData.reward}
                    onChange={(e) => setFormData({ ...formData, reward: e.target.value })}
                    placeholder="25"
                  />
                </div>
                
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Social Media"
                  />
                </div>
                
                <div>
                  <Label htmlFor="duration">Duration (days)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration_days}
                    onChange={(e) => setFormData({ ...formData, duration_days: e.target.value })}
                    placeholder="7"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select
                    value={formData.difficulty}
                    onValueChange={(value: 'Easy' | 'Medium' | 'Hard') =>
                      setFormData({ ...formData, difficulty: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Easy">Easy</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="active">Status</Label>
                  <Select
                    value={formData.is_active.toString()}
                    onValueChange={(value) =>
                      setFormData({ ...formData, is_active: value === 'true' })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Active</SelectItem>
                      <SelectItem value="false">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex justify-end gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsCreateModalOpen(false);
                    setEditingMission(null);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button onClick={editingMission ? handleUpdateMission : handleCreateMission}>
                  {editingMission ? 'Update Mission' : 'Create Mission'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {missions.map((mission) => (
            <Card key={mission.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{mission.title}</CardTitle>
                    <CardDescription>{mission.brand}</CardDescription>
                  </div>
                  <Badge variant={mission.is_active ? 'default' : 'secondary'}>
                    {mission.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">{mission.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="font-medium">{mission.reward} BRM</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-blue-500" />
                    <span>{mission.category}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    <span>{mission.duration_days} days</span>
                  </div>
                  
                  <div>
                    <Badge className={getDifficultyColor(mission.difficulty)}>
                      {mission.difficulty}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => openEditModal(mission)}
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleActive(mission)}
                  >
                    {mission.is_active ? 'Deactivate' : 'Activate'}
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteMission(mission.id)}
                  >
                    <Trash className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      
      {!loading && missions.length === 0 && (
        <Card className="p-12 text-center">
          <Trophy className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">No missions yet</h3>
          <p className="text-muted-foreground mb-4">Create your first mission to get started</p>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Mission
          </Button>
        </Card>
      )}
    </div>
  );
};

export default AdminMissions;
