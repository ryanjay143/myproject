import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Palette, Bell, Lock, Sun, Moon, Monitor } from 'lucide-react';
import type { ReactNode } from 'react';

// --- Main Component ---

function AdminSettings() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground tracking-tight">Settings</h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Manage your account settings and application preferences.
            </p>
          </div>
          <Button size="lg" className="mt-4 sm:mt-0">
            Save Changes
          </Button>
        </div>

        {/* Tab Navigation and Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Tab Buttons (Vertical on Desktop) */}
          <div className="lg:col-span-1">
            <nav className="flex flex-row lg:flex-col gap-2 sticky top-24">
              <TabButton
                icon={<User />}
                label="Profile"
                isActive={activeTab === 'profile'}
                onClick={() => setActiveTab('profile')}
              />
              <TabButton
                icon={<Palette />}
                label="Appearance"
                isActive={activeTab === 'appearance'}
                onClick={() => setActiveTab('appearance')}
              />
              <TabButton
                icon={<Bell />}
                label="Notifications"
                isActive={activeTab === 'notifications'}
                onClick={() => setActiveTab('notifications')}
              />
              <TabButton
                icon={<Lock />}
                label="Security"
                isActive={activeTab === 'security'}
                onClick={() => setActiveTab('security')}
              />
            </nav>
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && <ProfileSettings />}
            {activeTab === 'appearance' && <AppearanceSettings />}
            {activeTab === 'notifications' && <NotificationSettings />}
            {activeTab === 'security' && <SecuritySettings />}
          </div>
        </div>
      </main>
    </div>
  );
}

// --- Helper Components for Tabs ---

interface TabButtonProps {
  icon: ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function TabButton({ icon, label, isActive, onClick }: TabButtonProps) {
  return (
    <Button
      variant={isActive ? 'default' : 'ghost'}
      onClick={onClick}
      className="w-full justify-start text-base px-4 py-6"
    >
      {icon}
      <span className="ml-3">{label}</span>
    </Button>
  );
}

// --- Content for each tab ---

function ProfileSettings() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Update your personal information and avatar.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-6">
          <Avatar className="h-20 w-20">
            <AvatarImage src="https://ui-avatars.com/api/?background=c7d2fe&color=3730a3&bold=true" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex gap-2">
            <Button>Change</Button>
            <Button variant="outline">Remove</Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" defaultValue="John Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue="johndoe@example.com" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea id="bio" placeholder="Tell us a little about yourself..." className="min-h-[100px]" />
        </div>
      </CardContent>
    </Card>
  );
}

function AppearanceSettings() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>Customize the look and feel of the application.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Theme</Label>
          <p className="text-sm text-muted-foreground">Select the theme for the dashboard.</p>
        </div>
        {/* This would be where you hook up your useTheme hook */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
            <Sun className="h-6 w-6 mb-2" /> Light
          </Button>
          <Button variant="default" className="h-24 flex flex-col items-center justify-center">
            <Moon className="h-6 w-6 mb-2" /> Dark
          </Button>
          <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
            <Monitor className="h-6 w-6 mb-2" /> System
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function NotificationSettings() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Manage how you receive notifications.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 rounded-lg border">
          <div>
            <Label htmlFor="email-notifications" className="font-semibold">Email Notifications</Label>
            <p className="text-sm text-muted-foreground">Receive updates and alerts via email.</p>
          </div>
          <Switch id="email-notifications" defaultChecked />
        </div>
        <div className="flex items-center justify-between p-4 rounded-lg border">
          <div>
            <Label htmlFor="push-notifications" className="font-semibold">Push Notifications</Label>
            <p className="text-sm text-muted-foreground">Get notifications directly on your device.</p>
          </div>
          <Switch id="push-notifications" />
        </div>
        <div className="flex items-center justify-between p-4 rounded-lg border">
          <div>
            <Label htmlFor="monthly-newsletter" className="font-semibold">Monthly Newsletter</Label>
            <p className="text-sm text-muted-foreground">Subscribe to our monthly newsletter.</p>
          </div>
          <Switch id="monthly-newsletter" defaultChecked />
        </div>
      </CardContent>
    </Card>
  );
}

function SecuritySettings() {
    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your password and security settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                {/* Change Password Section */}
                <div>
                    <h3 className="font-semibold mb-4">Change Password</h3>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="current-password">Current Password</Label>
                            <Input id="current-password" type="password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="new-password">New Password</Label>
                            <Input id="new-password" type="password" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirm-password">Confirm New Password</Label>
                            <Input id="confirm-password" type="password" />
                        </div>
                    </div>
                </div>
                {/* Two-Factor Authentication Section */}
                <div>
                    <h3 className="font-semibold mb-2">Two-Factor Authentication (2FA)</h3>
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Secure your account with an extra layer of protection.
                            </p>
                        </div>
                        <Button variant="outline">Enable 2FA</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default AdminSettings;