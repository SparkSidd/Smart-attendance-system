import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Hash, GraduationCap, Calendar, Edit, Save, X, Edit3, Briefcase, MapPin } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    // Simulate saving user data
    setIsEditing(false);
    console.log('Saved user data:', editedUser);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <Layout>
      <div className="p-6 space-y-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile & Settings</h1>
          <p className="text-gray-600">Manage your account information and preferences</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <Card className="shadow-lg text-center">
              <CardContent className="p-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative inline-block mb-4"
                >
                  <img 
                    src={user.avatar || 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'} 
                    alt={user.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-blue-200"
                  />
                  <Button
                    size="sm"
                    className="absolute bottom-0 right-0 rounded-full w-8 h-8 p-0 bg-blue-600 hover:bg-blue-700"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </motion.div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-1">{user.name}</h3>
                <p className="text-gray-600 mb-4">{user.email}</p>
                
                {user.role === 'student' && (
                  <>
                    <Badge className="mb-2 bg-blue-100 text-blue-800 border-blue-200">
                      {user.registrationNumber}
                    </Badge>
                    <p className="text-sm text-gray-600">
                      {user.department} • {user.year}
                    </p>
                  </>
                )}

                {user.role === 'teacher' && (
                  <>
                    <Badge className="mb-2 bg-green-100 text-green-800 border-green-200">
                      Faculty
                    </Badge>
                    <p className="text-sm text-gray-600">
                      Assistant Professor
                    </p>
                    <p className="text-sm text-gray-500">
                      Computer Science Department
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Account Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-bold text-gray-800">Account Information</CardTitle>
                  {!isEditing ? (
                    <Button 
                      variant="outline"
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit
                    </Button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Button 
                        size="sm"
                        onClick={handleSave}
                        className="flex items-center gap-1"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </Button>
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={handleCancel}
                        className="flex items-center gap-1"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      value={editedUser?.name || ''}
                      onChange={(e) => setEditedUser(prev => prev ? { ...prev, name: e.target.value } : null)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={editedUser?.email || ''}
                      onChange={(e) => setEditedUser(prev => prev ? { ...prev, email: e.target.value } : null)}
                      disabled={!isEditing}
                    />
                  </div>

                  {user.role === 'student' && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="regNo" className="flex items-center gap-2">
                          <Hash className="w-4 h-4" />
                          Registration Number
                        </Label>
                        <Input
                          id="regNo"
                          value={editedUser?.registrationNumber || ''}
                          disabled={true}
                          className="bg-gray-100"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="department" className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          Department
                        </Label>
                        <Input
                          id="department"
                          value={editedUser?.department || ''}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, department: e.target.value } : null)}
                          disabled={!isEditing}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="year" className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Academic Year
                        </Label>
                        <Input
                          id="year"
                          value={editedUser?.year || ''}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, year: e.target.value } : null)}
                          disabled={!isEditing}
                        />
                      </div>
                    </>
                  )}

                  {user.role === 'teacher' && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="employeeId" className="flex items-center gap-2">
                          <Hash className="w-4 h-4" />
                          Employee ID
                        </Label>
                        <Input
                          id="employeeId"
                          value={editedUser?.employeeId || 'EMP001'}
                          disabled={true}
                          className="bg-gray-100"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="designation" className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4" />
                          Designation
                        </Label>
                        <Input
                          id="designation"
                          value={editedUser?.designation || 'Assistant Professor'}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, designation: e.target.value } : null)}
                          disabled={!isEditing}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="department" className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          Department
                        </Label>
                        <Input
                          id="department"
                          value={editedUser?.department || 'Computer Science'}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, department: e.target.value } : null)}
                          disabled={!isEditing}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="office" className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Office Location
                        </Label>
                        <Input
                          id="office"
                          value={editedUser?.office || 'Room 201, CS Block'}
                          onChange={(e) => setEditedUser(prev => prev ? { ...prev, office: e.target.value } : null)}
                          disabled={!isEditing}
                        />
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Account Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-800">Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">Security</h4>
                  <Button variant="outline" className="w-full justify-start">
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Two-Factor Authentication
                  </Button>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">Preferences</h4>
                  <Button variant="outline" className="w-full justify-start">
                    Notification Settings
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Privacy Settings
                  </Button>
                </div>

                {user.role === 'teacher' && (
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Faculty Tools</h4>
                    <Button variant="outline" className="w-full justify-start">
                      Grading Preferences
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      Class Management
                    </Button>
                  </div>
                )}

                {user.role === 'student' && (
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Academic</h4>
                    <Button variant="outline" className="w-full justify-start">
                      Study Preferences
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      Achievement Goals
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Profile;