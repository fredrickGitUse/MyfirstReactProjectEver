import {
  Bell,
  CalendarCheck2,
  CalendarDays,
  LayoutDashboard,
  Palette,
  UserCog,
  Users,
  Wrench,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'Aisha Patel',
    email: 'aisha@company.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'LeaveFlow',
      logo: CalendarCheck2,
      plan: 'HR Portal',
    },
    {
      name: 'Operations',
      logo: CalendarDays,
      plan: 'Team View',
    },
  ],
  navGroups: [
    {
      title: 'Leave Management',
      items: [
        {
          title: 'Overview',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'Leave Requests',
          url: '/tasks',
          icon: CalendarDays,
        },
        {
          title: 'Employees',
          url: '/users',
          icon: Users,
        },
        {
          title: 'Team Leave',
          url: '/users',
          icon: CalendarCheck2,
        },
      ],
    },
    {
      title: 'Settings',
      items: [
        {
          title: 'Profile',
          url: '/settings',
          icon: UserCog,
        },
        {
          title: 'Account',
          url: '/settings/account',
          icon: Wrench,
        },
        {
          title: 'Appearance',
          url: '/settings/appearance',
          icon: Palette,
        },
        {
          title: 'Notifications',
          url: '/settings/notifications',
          icon: Bell,
        },
      ],
    },
  ],
}
