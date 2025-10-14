import { PaymentTask, Roomate, Task } from "../../types/types";
import {
  CalendarDaysIcon,
  ArrowPathIcon,
  ClockIcon,
  CalendarIcon,
  BoltIcon,
  ShoppingCartIcon,
  HomeIcon,
  CreditCardIcon,
} from "react-native-heroicons/outline";

export const APP_NAME = "RoomSliceMobile";

export const API_ROUTE_LOCAL = "http://localhost:8005";
export const API_ROUTE_LAN = "http://192.168.1.77:8005";

export const TASK_FIELD_TITLE_MAX_LENGTH = 50;
export const TASK_FIELD_DESCRIPTION_MAX_LENGTH = 200;

export const PAYMENT_CATEGORIES = {
  UTILITIES: "Utilities",
  GROCERIES: "Groceries",
  RENT: "Rent",
  OTHER: "Other",
};

export const COLORS = {
  primary: "#007AFF",
  secondary: "#5856D6",
  background: "#FFFFFF",
  text: "#000000",
  error: "#FF3B30",
  success: "#34C759",
  // Add more colors as needed
};

export const TASK_PRIORITY = {
  HIGH: "High",
  MEDIUM: "Medium",
  NORMAL: "Normal",
  LOW: "Low",
};

export const TASK_FREQUENCIES = {
  DAILY: "Daily",
  WEEKLY: "Weekly",
  MONTHLY: "Monthly",
  YEARLY: "Yearly",
};

export const TASK_STATUS = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export const TASK_FREQUENCY_DROPDOWN_ITEMS = [
  {
    label: "Daily",
    value: TASK_FREQUENCIES.DAILY,
    icon: () => <CalendarDaysIcon size={20} color="#6B7280" />,
  },

  {
    label: "Weekly",
    value: TASK_FREQUENCIES.WEEKLY,
    icon: () => <ArrowPathIcon size={20} color="#6B7280" />,
  },
  {
    label: "Monthly",
    value: TASK_FREQUENCIES.MONTHLY,
    icon: () => <ClockIcon size={20} color="#6B7280" />,
  },
  {
    label: "Yearly",
    value: TASK_FREQUENCIES.YEARLY,
    icon: () => <CalendarIcon size={20} color="#6B7280" />,
  },
];

export const PAYMENT_CATEGORY_DROPDOWN_ITEMS = [
  {
    label: "Utilities",
    value: PAYMENT_CATEGORIES.UTILITIES,
    icon: () => <BoltIcon size={20} color="#6B7280" />,
  },
  {
    label: "Groceries",
    value: PAYMENT_CATEGORIES.GROCERIES,
    icon: () => <ShoppingCartIcon size={20} color="#6B7280" />,
  },
  {
    label: "Rent",
    value: PAYMENT_CATEGORIES.RENT,
    icon: () => <HomeIcon size={20} color="#6B7280" />,
  },
  {
    label: "Other",
    value: PAYMENT_CATEGORIES.OTHER,
    icon: () => <CreditCardIcon size={20} color="#6B7280" />,
  },
];

export const ROOMATE_MOCK: Roomate[] = [
  {
    id: "1",
    name: "John Doe",
    image: "https://randomuser.me/api/portraits/men/40.jpg",
    online: true,
  },
  {
    id: "2",
    name: "Jane Doe",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
    online: false,
  },
  {
    id: "3",
    name: "John Deer",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    online: true,
  },
  {
    id: "4",
    name: "Jane Deer",
    image: "https://randomuser.me/api/portraits/men/53.jpg",
    online: false,
  },
  {
    id: "5",
    name: "Alex Deer",
    image: "https://randomuser.me/api/portraits/men/43.jpg",
    online: true,
  },
  {
    id: "6",
    name: "Emily Deer",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    online: false,
  },
];

export const TASKS_MOCK: Task[] = [
  {
    id: "1",
    title: "Take out trash",
    description: "Take out the trash from the living room",
    status: "COMPLETED" as keyof typeof TASK_STATUS,
    assignees: [
      {
        assignee: ROOMATE_MOCK[0].id,
        assignedAt: "Today",
        completed: true,
      },
    ],
    dueAt: "Today",
    priority: "HIGH" as keyof typeof TASK_PRIORITY,
    category: "Other",
    createdBy: "1",
    createdAt: "Today",
    updatedAt: "Today",
    completed: true,
  },
  {
    id: "2",
    title: "Clean bathroom",
    description: "Clean the bathroom",
    status: "COMPLETED" as keyof typeof TASK_STATUS,
    assignees: [
      {
        assignee: ROOMATE_MOCK[3].id,
        assignedAt: "Today",
        completed: true,
      },
    ],
    dueAt: "Today",
    priority: "LOW" as keyof typeof TASK_PRIORITY,
    category: "Other",
    createdBy: "1",
    createdAt: "Today",
    updatedAt: "Today",
    completed: true,
  },
  {
    id: "3",
    title: "Vacuum living room",
    description: "Vacuum the living room",
    status: "OPEN" as keyof typeof TASK_STATUS,
    assignees: [
      {
        assignee: ROOMATE_MOCK[2].id,
        assignedAt: "Today",
        completed: false,
      },
    ],
    dueAt: "Friday",
    priority: "NORMAL" as keyof typeof TASK_PRIORITY,
    category: "Other",
    createdBy: "1",
    createdAt: "Today",
    updatedAt: "Today",
    completed: false,
  },
];
